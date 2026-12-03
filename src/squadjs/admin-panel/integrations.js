// Outside services the panel itself talks to. Each one is off until the server owner switches it on,
// and each says what leaves the server. Discord lives in notify.js; this file holds the others.
//
// Steam (api.steampowered.com): whether a Steam account has a VAC or game ban. Needs the owner's own
// Steam Web API key, kept encrypted and never shown again; Steam IDs of joining players are sent.
//
// Community Ban List (communitybanlist.com): a public list of bans from many Squad servers. When on,
// the Steam ID (or the Epic ID of a player without one) of each player who joins is sent there, and
// the answer is kept in memory only. No key is needed. Nothing is ever written back to the list.
import { fail } from './errors.js';

const CBL_URL = 'https://communitybanlist.com/graphql';
const CBL_QUERY = `query Search($id: String!) {
  steamUser(id: $id) {
    id
    reputationPoints
    riskRating
    reputationRank
    activeBans: bans(orderBy: "created", orderDirection: DESC, expired: false) { edges { node { id } } }
    expiredBans: bans(orderBy: "created", orderDirection: DESC, expired: true) { edges { node { id } } }
  }
}`;
const STEAM_URL = 'https://api.steampowered.com/ISteamUser/GetPlayerBans/v1/';
const STEAM_KEY = /^[0-9A-F]{32}$/i;
const DEFAULTS = { cbl: { enabled: false, threshold: 6 }, steam: { enabled: false, key: '' } };
const KEEP = 6 * 3600000; // an answer is asked again after six hours
const PACE = 1500; // between two requests
const MAX_QUEUE = 200;
const ID = /^([0-9a-f]{32}|\d{17})$/i;

// made by miabeyefendi
export class Integrations {
  constructor({ vault, fetchFn = fetch, now = Date.now, wait = setTimeout }) {
    Object.assign(this, { vault, fetchFn, now, wait });
    const saved = vault.readJson('integrations.enc', 'integrations', {});
    this.config = { cbl: { ...DEFAULTS.cbl, ...saved.cbl }, steam: { ...DEFAULTS.steam, ...saved.steam } };
    this.steamAnswers = new Map();
    this.steamQueue = new Map(); // eos id -> steam id
    this.steamBusy = false;
    this.steamTimer = null;
    this.steamProblem = '';
    this.steamAsked = 0;
    this.answers = new Map(); // id -> { at, listed, points, risk, rank, active, expired }
    this.queue = [];
    this.busy = false;
    this.timer = null;
    this.problem = '';
    this.asked = 0;
    this.listeners = new Set();
  }

  describe() {
    const { key, ...steam } = this.config.steam;
    return { cbl: { ...this.config.cbl, problem: this.problem, asked: this.asked, known: this.answers.size },
      steam: { ...steam, set: !!key, tail: key ? key.slice(-4) : '', problem: this.steamProblem, asked: this.steamAsked } };
  }

  save(change = {}) {
    const next = structuredClone(this.config);
    const cbl = change.cbl || {};
    if (cbl.enabled !== undefined) next.cbl.enabled = cbl.enabled === true;
    if (cbl.threshold !== undefined) {
      if (!Number.isInteger(cbl.threshold) || cbl.threshold < 1 || cbl.threshold > 100) fail('The warning level must be a whole number from 1 to 100.');
      next.cbl.threshold = cbl.threshold;
    }
    const steam = change.steam || {};
    // a key left out keeps the old one, an empty key removes it
    if (steam.key !== undefined) {
      const key = String(steam.key).trim();
      if (key && !STEAM_KEY.test(key)) fail('A Steam Web API key is 32 letters and digits.');
      next.steam.key = key;
      if (!key) next.steam.enabled = false;
    }
    if (steam.enabled !== undefined) next.steam.enabled = steam.enabled === true;
    if (next.steam.enabled && !next.steam.key) fail('Add the Steam Web API key first.');
    this.vault.writeJson('integrations.enc', 'integrations', next);
    this.config = next;
    this.problem = '';
    this.steamProblem = '';
    if (!next.steam.enabled) {
      this.steamQueue.clear();
      this.steamAnswers.clear();
      for (const fn of this.listeners) fn();
    }
    if (!next.cbl.enabled) {
      // switched off: nothing more leaves the server, and what came back is forgotten
      this.queue = [];
      this.answers.clear();
      for (const fn of this.listeners) fn();
    }
    return this.describe();
  }

  // What the list says about one player, or null when it was not asked (or is switched off).
  cbl(id) {
    if (!this.config.cbl.enabled) return null;
    const answer = this.answers.get(id);
    return answer ? { ...answer, warn: answer.listed && answer.points >= this.config.cbl.threshold } : null;
  }

  // What Steam says about one player, or null when it was not asked (or is switched off).
  steam(id) {
    if (!this.config.steam.enabled) return null;
    const a = this.steamAnswers.get(id);
    return a ? { ...a, warn: a.vac > 0 || a.game > 0 } : null;
  }

  checkSteam(player) {
    if (!this.config.steam.enabled || !player.eosID || !/^\d{17}$/.test(String(player.steamID))) return;
    const known = this.steamAnswers.get(player.eosID);
    if ((known && this.now() - known.at < KEEP) || this.steamQueue.size >= MAX_QUEUE) return;
    this.steamQueue.set(player.eosID, player.steamID);
    // a whole server joins the queue before the first question goes out
    if (!this.steamBusy && !this.steamTimer) {
      this.steamTimer = this.wait(() => { this.steamTimer = null; this.pumpSteam(); }, PACE);
      this.steamTimer?.unref?.();
    }
  }

  async askSteam(ids) {
    const url = `${STEAM_URL}?key=${this.config.steam.key}&steamids=${ids.join(',')}`;
    let res = null;
    try {
      res = await this.fetchFn(url, { redirect: 'error', signal: AbortSignal.timeout(8000) });
    } catch {
      // the error text could hold the address with the key in it, so it is not kept
    }
    if (!res) throw new Error('Steam could not be reached.');
    if (res.status === 401 || res.status === 403) throw new Error('Steam refused the key.');
    if (!res.ok) throw new Error(`Steam answered ${res.status}.`);
    const body = await res.json().catch(() => null);
    if (!Array.isArray(body?.players)) throw new Error('Steam sent an answer the panel does not understand.');
    return body.players;
  }

  // up to 100 players in one question
  async pumpSteam() {
    if (this.steamBusy || !this.steamQueue.size) return;
    this.steamBusy = true;
    const batch = [...this.steamQueue].slice(0, 100);
    for (const [key] of batch) this.steamQueue.delete(key);
    try {
      const found = await this.askSteam(batch.map(([, steamID]) => steamID));
      for (const [key, steamID] of batch) {
        const p = found.find((x) => x.SteamId === steamID);
        if (!p) continue;
        this.steamAnswers.set(key, { at: this.now(), vac: Number(p.NumberOfVACBans) || 0, game: Number(p.NumberOfGameBans) || 0,
          days: Number(p.DaysSinceLastBan) || 0, community: p.CommunityBanned === true });
        this.steamAsked += 1;
      }
      this.steamProblem = '';
      for (const fn of this.listeners) fn();
    } catch (err) {
      this.steamProblem = err.message;
    }
    this.steamTimer = this.wait(() => {
      this.steamTimer = null;
      this.steamBusy = false;
      this.pumpSteam();
    }, PACE);
    this.steamTimer?.unref?.();
  }

  async testSteam() {
    if (!this.config.steam.key) fail('Add the Steam Web API key first.');
    try {
      await this.askSteam(['76561197960265728']);
    } catch (err) {
      fail(err.message, 502);
    }
    this.steamProblem = '';
  }

  // A player joined or is on the server: ask about them, unless it was asked lately.
  check(player) {
    this.checkSteam(player);
    if (!this.config.cbl.enabled) return;
    const id = player.steamID && ID.test(player.steamID) ? player.steamID : player.eosID;
    if (!player.eosID || !id || !ID.test(id)) return;
    const known = this.answers.get(player.eosID);
    if (known && this.now() - known.at < KEEP) return;
    if (this.queue.some((q) => q.key === player.eosID)) return;
    if (this.queue.length >= MAX_QUEUE) return;
    this.queue.push({ key: player.eosID, id });
    this.pump();
  }

  async ask(id) {
    const res = await this.fetchFn(CBL_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query: CBL_QUERY, variables: { id } }), redirect: 'error', signal: AbortSignal.timeout(8000) });
    if (!res.ok) throw new Error(`Community Ban List answered ${res.status}.`);
    const body = await res.json();
    if (body.errors?.length) throw new Error('Community Ban List did not understand the question.');
    const user = body.data?.steamUser;
    if (!user) return { listed: false, points: 0, risk: 0, rank: null, active: 0, expired: 0 };
    return { listed: true, points: Number(user.reputationPoints) || 0, risk: Number(user.riskRating) || 0, rank: user.reputationRank ?? null,
      active: user.activeBans?.edges?.length || 0, expired: user.expiredBans?.edges?.length || 0 };
  }

  // one request at a time, in the background
  async pump() {
    if (this.busy || !this.queue.length) return;
    this.busy = true;
    const { key, id } = this.queue.shift();
    try {
      this.answers.set(key, { ...(await this.ask(id)), at: this.now() });
      this.asked += 1;
      this.problem = '';
      for (const fn of this.listeners) fn(key);
    } catch (err) {
      this.problem = err.name === 'TimeoutError' || err.name === 'TypeError' ? 'Community Ban List could not be reached.' : err.message;
    }
    this.timer = this.wait(() => {
      this.busy = false;
      this.pump();
    }, PACE);
    this.timer?.unref?.();
  }

  // a question with no player in it: does the service answer at all
  async test() {
    const res = await this.fetchFn(CBL_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query: '{ __typename }' }), redirect: 'error', signal: AbortSignal.timeout(8000) }).catch(() => null);
    if (!res?.ok) fail(res ? `Community Ban List answered ${res.status}.` : 'Community Ban List could not be reached.', 502);
    this.problem = '';
  }

  close() {
    clearTimeout(this.timer);
    clearTimeout(this.steamTimer);
    this.steamQueue.clear();
    this.queue = [];
    this.listeners.clear();
  }
}
// Author: Miabeyefendi
