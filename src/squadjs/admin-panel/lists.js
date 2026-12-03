// The game server's own lists: the bans in Bans.cfg, the ban lists it reads from elsewhere
// (RemoteBanListHosts.cfg), and two lists the panel can offer at a secret address: those bans, and
// the whitelist (reserved slots). Whatever is changed in a server file is copied first, and only the
// one line asked for is added or removed.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

import { PanelError, fail, has } from './errors.js';

export const BANS = 'Bans.cfg';
export const REMOTE_BANS = 'RemoteBanListHosts.cfg';
export const KINDS = ['bans', 'whitelist'];
const ID = /^([0-9a-f]{32}|\d{17})$/i;
// "<id>:<time of unban in seconds, 0 for ever>", whatever the game wrote before it
const BAN_LINE = /(?<![0-9a-f])([0-9a-f]{32}|\d{17}):(\d{1,12})(?!\d)/i;
const URL_OK = /^https:\/\/[A-Za-z0-9.-]{1,200}(:\d{1,5})?(\/[A-Za-z0-9._~%!$&'()*+,;=:@/?-]{0,400})?$/;
const MAX_WHITELIST = 1000;

const keyOf = (line) => crypto.createHash('sha256').update(line.trim()).digest('hex').slice(0, 24);
const eolOf = (text) => (text.includes('\r\n') ? '\r\n' : '\n');

// One entry per ban line; comments and lines the panel does not understand are left out of the list
// and left alone in the file.
export function parseBans(text) {
  const out = [];
  let other = 0;
  for (const line of String(text || '').split(/\r?\n/)) {
    const t = line.trim();
    if (!t || t.startsWith('//')) continue;
    const at = t.indexOf('//');
    const head = at < 0 ? t : t.slice(0, at);
    const m = BAN_LINE.exec(head);
    if (!m) { other += 1; continue; }
    out.push({ key: keyOf(line), id: m[1].toLowerCase(), until: Number(m[2]) * 1000, reason: at < 0 ? '' : t.slice(at + 2).trim() });
  }
  return { bans: out, other };
}

// made by miabeyefendi
export class ServerLists {
  constructor({ vault, dir = null, now = Date.now }) {
    Object.assign(this, { vault, dir, now });
    const saved = vault.readJson('lists.enc', 'lists', {});
    this.state = { publish: { bans: null, whitelist: null, ...saved.publish }, whitelist: saved.whitelist || [] };
  }

  save() {
    this.vault.writeJson('lists.enc', 'lists', this.state);
  }

  status() {
    return this.dir ? 'ready' : 'nofolder';
  }

  read(name) {
    if (!this.dir) throw new PanelError('The ServerConfig folder of the game server was not found.', 409);
    try {
      return fs.readFileSync(path.join(this.dir, name), 'utf8');
    } catch (err) {
      if (err.code === 'ENOENT') return '';
      throw new PanelError(`${name} could not be read.`, 500);
    }
  }

  // the file as it was goes to the data folder first, then the new text replaces it in one step
  change(name, before, after) {
    const folder = path.join(this.vault.dataDir, 'server-backup');
    fs.mkdirSync(folder, { recursive: true });
    const stamp = new Date(this.now()).toISOString().replace(/[:.]/g, '-');
    fs.writeFileSync(path.join(folder, `${name}.${stamp}`), before);
    const file = path.join(this.dir, name);
    try {
      fs.writeFileSync(`${file}.panel-tmp`, after);
      fs.renameSync(`${file}.panel-tmp`, file);
    } catch {
      throw new PanelError(`${name} could not be written. Check that SquadJS may write to the ServerConfig folder.`, 500);
    }
  }

  // ---------- Bans.cfg ----------
  bans() {
    const { bans, other } = parseBans(this.read(BANS));
    const now = this.now();
    return { other, bans: bans.map((b) => ({ ...b, active: b.until === 0 || b.until > now })).reverse() };
  }

  lift(key) {
    const before = this.read(BANS);
    const lines = before.split(/\r?\n/);
    const gone = lines.filter((l) => l.trim() && !l.trim().startsWith('//') && keyOf(l) === key);
    if (!gone.length) fail('That ban is no longer in Bans.cfg. Open the page again.', 404);
    this.change(BANS, before, lines.filter((l) => !gone.includes(l)).join(eolOf(before)));
    return parseBans(gone[0]).bans[0];
  }

  // For a player the game refuses to ban because it does not know them: one line at the end of the file.
  add({ id, seconds, reason }) {
    if (typeof id !== 'string' || !ID.test(id)) fail('Invalid player ID.');
    const key = id.toLowerCase();
    if (this.bans().bans.some((b) => b.id === key && b.active)) fail('That player already has a running ban in Bans.cfg.', 409);
    const before = this.read(BANS);
    const eol = eolOf(before);
    const until = seconds ? Math.floor(this.now() / 1000) + seconds : 0;
    this.change(BANS, before, `${before}${before && !before.endsWith('\n') ? eol : ''}${key}:${until} //${reason}${eol}`);
  }

  // ---------- ban lists from elsewhere ----------
  subscriptions() {
    return this.read(REMOTE_BANS).split(/\r?\n/).map((l) => l.trim()).filter((l) => l && !l.startsWith('//'));
  }

  subscribe(url) {
    const text = String(url || '').trim();
    if (!URL_OK.test(text)) fail('Give the full https address of a ban list.');
    if (this.subscriptions().includes(text)) fail('That list is already there.', 409);
    const before = this.read(REMOTE_BANS);
    const eol = eolOf(before);
    this.change(REMOTE_BANS, before, `${before}${before && !before.endsWith('\n') ? eol : ''}${text}${eol}`);
  }

  unsubscribe(url) {
    const before = this.read(REMOTE_BANS);
    const lines = before.split(/\r?\n/);
    const kept = lines.filter((l) => l.trim() !== String(url || '').trim() || l.trim().startsWith('//'));
    if (kept.length === lines.length) fail('That list is not in the file.', 404);
    this.change(REMOTE_BANS, before, kept.join(eolOf(before)));
  }

  // ---------- lists the panel offers ----------
  publish(kind, on, renew = false) {
    if (!KINDS.includes(kind)) fail('Unknown list.');
    if (kind === 'bans' && on && !this.dir) fail('The ServerConfig folder of the game server was not found.', 409);
    const current = this.state.publish[kind];
    this.state.publish[kind] = on ? (current && !renew ? current : crypto.randomBytes(24).toString('hex')) : null;
    this.save();
  }

  paths() {
    return Object.fromEntries(KINDS.map((k) => [k, this.state.publish[k] ? `/list/${k}/${this.state.publish[k]}.cfg` : null]));
  }

  // The text behind one of the addresses, or null. Only IDs and times leave: no names, no reasons.
  serve(kind, secret) {
    if (!KINDS.includes(kind) || !has(this.state.publish, kind)) return null;
    const key = this.state.publish[kind];
    const given = Buffer.from(String(secret));
    if (!key || given.length !== key.length || !crypto.timingSafeEqual(given, Buffer.from(key))) return null;
    if (kind === 'bans') {
      if (!this.dir) return null;
      return this.bans().bans.filter((b) => b.active).map((b) => `${b.id}:${b.until / 1000}`).join('\n');
    }
    // the group holds "reserve" and nothing else: this list can never make anyone an admin
    const rows = this.whitelist().filter((w) => w.active).map((w) => `Admin=${w.steamID || w.id}:PanelReserve`);
    return ['Group=PanelReserve:reserve', ...rows].join('\n');
  }

  // ---------- whitelist ----------
  whitelist() {
    const now = this.now();
    return this.state.whitelist.map((w) => ({ ...w, active: !w.until || w.until > now })).sort((a, b) => b.at - a.at);
  }

  addWhitelist({ id, steamID = null, name, note, days, by }) {
    if (typeof id !== 'string' || !ID.test(id)) fail('Invalid player ID.');
    if (!Number.isInteger(days) || days < 0 || days > 3650) fail('Days must be a whole number, 0 keeps for ever.');
    const key = id.toLowerCase();
    const rest = this.state.whitelist.filter((w) => w.id !== key);
    if (rest.length >= MAX_WHITELIST) fail('The whitelist is full.', 409);
    this.state.whitelist = [...rest, { id: key, steamID: /^\d{17}$/.test(String(steamID)) ? steamID : null, name, note, by,
      at: this.now(), until: days ? this.now() + days * 86400000 : 0 }];
    this.save();
  }

  removeWhitelist(id) {
    const found = this.state.whitelist.find((w) => w.id === String(id).toLowerCase());
    if (!found) fail('That player is not on the whitelist.', 404);
    this.state.whitelist = this.state.whitelist.filter((w) => w !== found);
    this.save();
    return found;
  }
}
// Author: Miabeyefendi
