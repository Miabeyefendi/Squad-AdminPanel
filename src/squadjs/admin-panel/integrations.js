// Outside services the panel itself talks to. Each one is off until the server owner switches it on,
// and each says what leaves the server. Discord lives in notify.js; this file holds the others.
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
const DEFAULTS = { cbl: { enabled: false, threshold: 6 } };
const KEEP = 6 * 3600000; // an answer is asked again after six hours
const PACE = 1500; // between two requests
const MAX_QUEUE = 200;
const ID = /^([0-9a-f]{32}|\d{17})$/i;

// made by miabeyefendi
export class Integrations {
  constructor({ vault, fetchFn = fetch, now = Date.now, wait = setTimeout }) {
    Object.assign(this, { vault, fetchFn, now, wait });
    const saved = vault.readJson('integrations.enc', 'integrations', {});
    this.config = { cbl: { ...DEFAULTS.cbl, ...saved.cbl } };
    this.answers = new Map(); // id -> { at, listed, points, risk, rank, active, expired }
    this.queue = [];
    this.busy = false;
    this.timer = null;
    this.problem = '';
    this.asked = 0;
    this.listeners = new Set();
  }

  describe() {
    return { cbl: { ...this.config.cbl, problem: this.problem, asked: this.asked, known: this.answers.size } };
  }

  save(change = {}) {
    const next = structuredClone(this.config);
    const cbl = change.cbl || {};
    if (cbl.enabled !== undefined) next.cbl.enabled = cbl.enabled === true;
    if (cbl.threshold !== undefined) {
      if (!Number.isInteger(cbl.threshold) || cbl.threshold < 1 || cbl.threshold > 100) fail('The warning level must be a whole number from 1 to 100.');
      next.cbl.threshold = cbl.threshold;
    }
    this.vault.writeJson('integrations.enc', 'integrations', next);
    this.config = next;
    this.problem = '';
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

  // A player joined or is on the server: ask about them, unless it was asked lately.
  check(player) {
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
    this.queue = [];
    this.listeners.clear();
  }
}
// Author: Miabeyefendi
