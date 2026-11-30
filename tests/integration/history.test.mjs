// 1.4.0: match history and player stats, the demo recording buttons, the watchlist and the
// Community Ban List. No real request leaves the machine: the panel's fetch is replaced.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { after, test } from 'node:test';

import { Integrations } from '../../src/squadjs/admin-panel/integrations.js';
import { Tracker } from '../../src/squadjs/admin-panel/state.js';
import { Store } from '../../src/squadjs/admin-panel/store.js';
import { openVault } from '../../src/squadjs/admin-panel/vault.js';
import { fakeServer } from '../mock_data/fake-server.mjs';
import { install } from './install.mjs';

const PW = 'Mavi-Kedi-42-Pencere';
const MIN = 60000;
const running = [];
let nextPort = 22100 + Math.floor(Math.random() * 300);
after(async () => {
  for (const p of running) await p.unmount();
});
const tmp = () => fs.mkdtempSync(path.join(os.tmpdir(), 'sa-history-'));

async function panel() {
  const installed = await install();
  const dataDir = path.join(installed.root, 'admin-panel-data');
  await installed.addUsers(dataDir, [['root', 'owner'], ['ada', 'admin'], ['sam', 'senior'], ['jim', 'junior']].map(([name, rank]) => ({ name, rank, password: PW })));
  const server = fakeServer({ perTeam: 6 });
  const port = nextPort++;
  const plugin = new installed.AdminPanel(server, { port, dataDir, configFile: path.join(installed.root, 'config.json') });
  await plugin.mount();
  running.push(plugin);
  const base = `http://127.0.0.1:${port}`;
  const session = async (name) => {
    const res = await fetch(`${base}/api/login`, { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-SA': '1' }, body: JSON.stringify({ name, password: PW }) });
    const cookie = res.headers.get('set-cookie').split(';')[0];
    const read = async (r) => ({ status: r.status, data: await r.json() });
    return {
      get: async (url) => read(await fetch(base + url, { headers: { Cookie: cookie } })),
      post: async (url, body) => read(await fetch(base + url, { method: 'POST', body: JSON.stringify(body), headers: { 'Content-Type': 'application/json', 'X-SA': '1', Cookie: cookie } }))
    };
  };
  return { plugin, server, session };
}

// a tracker on a clock the test moves
function tracked() {
  let time = Date.parse('2026-11-30T12:00:00Z');
  const server = fakeServer({ perTeam: 4 });
  const store = new Store(openVault(tmp()), { retentionDays: 0, now: () => time });
  const rules = { onPlayers() {}, onChat() {}, onTeamkill() {} };
  const tracker = new Tracker({ server, store, rules, now: () => time });
  return { server, store, tracker, step: (ms) => { time += ms; }, now: () => time };
}

test('a finished round is saved once, with the winner, the tickets and each player', () => {
  const { server, store, tracker, step } = tracked();
  tracker.onNewGame();
  const [a, b] = [server.players[0], server.players[5]];
  for (let i = 0; i < 20; i++) { tracker.onPlayers(); step(MIN); }
  tracker.onDied({ attacker: { eosID: a.eosID, name: a.name }, victim: { eosID: b.eosID, name: b.name }, weapon: 'BP_AK74' });
  tracker.onRevived({ reviver: { eosID: b.eosID } });
  tracker.onRoundEnded({ winner: { team: '2', tickets: '120' }, loser: { team: '1', tickets: '0' } });
  tracker.onNewGame();
  assert.equal(store.matches.length, 1, 'the new game does not save the same match again');
  const [m] = store.matches;
  assert.equal(m.winner, 2);
  assert.deepEqual(m.tickets, [0, 120]);
  assert.equal(m.ended, 'round');
  assert.equal(m.layer.id, 'Narva_AAS_v1');
  const pa = m.players.find((p) => p.id === a.eosID);
  assert.equal(pa.kills, 1);
  assert.equal(pa.team, 1);
  assert.ok(pa.minutes >= 19 && pa.minutes <= 20, String(pa.minutes));
  assert.equal(m.players.find((p) => p.id === b.eosID).revives, 1);
  const totals = store.totals(a.eosID);
  assert.equal(totals.matches, 1);
  assert.equal(totals.kills, 1);
});

test('a map change before the end has no winner; a match of seconds is not saved', () => {
  const { store, tracker, step } = tracked();
  tracker.onNewGame();
  tracker.onPlayers();
  step(30000);
  tracker.onPlayers();
  tracker.onNewGame();
  assert.equal(store.matches.length, 0);
  for (let i = 0; i < 5; i++) { tracker.onPlayers(); step(MIN); }
  tracker.onNewGame();
  assert.equal(store.matches.length, 1);
  assert.equal(store.matches[0].winner, null);
  assert.equal(store.matches[0].ended, 'changed');
});

test('matches and the watchlist can be listed, searched and deleted like any record', () => {
  const { server, store, tracker, step, now } = tracked();
  for (let n = 0; n < 3; n++) {
    tracker.onNewGame();
    for (let i = 0; i < 4; i++) { tracker.onPlayers(); step(MIN); }
    tracker.onRoundEnded({ winner: { team: '1', tickets: '50' }, loser: { team: '2', tickets: '0' } });
    step(86400000);
  }
  assert.equal(store.matchList().total, 3);
  assert.equal(store.matchList({ query: 'narva' }).total, 3);
  assert.equal(store.matchList({ query: 'nobody-here' }).total, 0);
  assert.equal(store.matchList({ from: now() - 1.5 * 86400000 }).total, 1);
  assert.equal(store.matchList().matches[0].players, undefined, 'the list leaves the players out');
  const id = server.players[1].eosID;
  store.setFlag(id, { by: 'ada', reason: 'Suspected cheating', name: 'x' });
  assert.equal(store.watchlist().length, 1);
  assert.equal(store.search('').find((p) => p.id === id).flag, true);
  const preview = store.purge({ kinds: ['matches', 'flags'], dryRun: true });
  assert.deepEqual(preview, { matches: 3, flags: 1 });
  assert.equal(store.matches.length, 3, 'a preview deletes nothing');
  store.purge({ kinds: ['matches', 'flags'] });
  assert.equal(store.matches.length, 0);
  assert.equal(store.watchlist().length, 0);
  assert.equal(store.totals(id).matches, 0, 'stats come from the stored matches');
  const again = new Store(openVault(store.dataDir), { retentionDays: 0 });
  assert.equal(again.matches.length, 0);
});

test('Bans & flags: whether a ban still runs, the counts and the latest three reasons', () => {
  const { server, store, step } = tracked();
  const [a, b] = [server.players[0].eosID, server.players[1].eosID];
  for (const reason of ['first', 'second', 'third', 'fourth']) store.record(a, 'warn', { by: 'ada', reason, name: 'A' });
  store.record(a, 'ban', { by: 'ada', reason: 'Cheating', detail: '1d · clip', name: 'A' });
  store.record(b, 'ban', { by: 'sam', reason: 'Toxic', detail: 'permanent', name: 'B' });
  let rows = store.moderation();
  const ra = rows.find((r) => r.id === a);
  assert.deepEqual([ra.warns, ra.bans], [4, 1]);
  assert.deepEqual(ra.recent.map((e) => e.reason), ['Cheating', 'fourth', 'third']);
  assert.deepEqual(ra.recent.map((e) => e.n), [1, 4, 3], 'the 1st ban, the 4th and 3rd warning');
  assert.equal(ra.ban.length, '1d');
  assert.equal(ra.ban.active, true);
  step(2 * 86400000);
  rows = store.moderation();
  assert.equal(rows.find((r) => r.id === a).ban.active, false, 'a one day ban has ended two days later');
  assert.equal(rows.find((r) => r.id === b).ban.active, true, 'a permanent ban does not end');
  assert.equal(rows.find((r) => r.id === b).ban.until, null);
});

test('recording: the right command, one at a time, only with the permission, gone with the match', async () => {
  const { plugin, server, session } = await panel();
  const [ada, sam] = [await session('ada'), await session('sam')];
  assert.equal((await sam.post('/api/action/demoStart', {})).status, 403);
  const started = await ada.post('/api/action/demoStart', {});
  assert.equal(started.status, 200);
  assert.match(server.sent.at(-1), /^AdminDemoRec Panel_\d{8}_\d{4}$/);
  assert.equal((await ada.get('/api/state')).data.server.recording.by, 'ada');
  assert.equal((await ada.post('/api/action/demoStart', {})).status, 409);
  assert.equal((await ada.post('/api/action/demoStop', {})).status, 200);
  assert.equal(server.sent.at(-1), 'AdminDemoStop');
  assert.equal((await ada.get('/api/state')).data.server.recording, null);
  await ada.post('/api/action/demoStart', {});
  await plugin.tracker.onNewGame();
  assert.equal(plugin.tracker.snapshot().server.recording, null);
  const log = plugin.store.logs.admin.map((e) => e.action);
  assert.ok(log.includes('Recording started') && log.includes('Recording stopped'));
});

test('watchlist: who may add, who may read, the mark on the live list', async () => {
  const { plugin, server, session } = await panel();
  const [ada, jim] = [await session('ada'), await session('jim')];
  const id = server.players[2].eosID;
  assert.equal((await jim.post('/api/action/flag', { id, reason: 'x' })).status, 403, 'junior has no flags.manage by default');
  assert.equal((await ada.post('/api/action/flag', { id, reason: '' })).status, 400);
  assert.equal((await ada.post('/api/action/flag', { id: 'not-an-id', reason: 'x' })).status, 400);
  assert.equal((await ada.post('/api/action/flag', { id, reason: 'Suspected cheating' })).status, 200);
  const list = await jim.get('/api/moderation');
  assert.equal(list.status, 200);
  assert.equal(list.data[0].id, id);
  assert.equal(list.data[0].online, true);
  assert.equal(list.data[0].flag.reason, 'Suspected cheating');
  assert.equal(list.data[0].ban, null);
  assert.equal((await jim.get('/api/state')).data.players.find((p) => p.id === id).flag, true);
  // without notes.view nothing about the watchlist is sent
  const root = await session('root');
  await root.post('/api/staff', { op: 'ticks', name: 'jim', changes: { 'notes.view': false }, confirmPassword: PW });
  const jim2 = await session('jim');
  assert.equal((await jim2.get('/api/moderation')).status, 403);
  assert.equal((await jim2.get('/api/state')).data.players.find((p) => p.id === id).flag, false);
  assert.equal((await jim2.get(`/api/player?id=${id}`)).data.flag, null);
  assert.equal((await ada.post('/api/action/unflag', { id })).status, 200);
  assert.equal((await ada.post('/api/action/unflag', { id })).status, 404);
});

test('match history pages: permission, list, one match with its teamkills', async () => {
  const { plugin, server, session } = await panel();
  const t = plugin.tracker;
  t.matchStart = Date.now() - 30 * MIN;
  t.onPlayers();
  t.lastTick = Date.now() - 10 * MIN;
  t.onPlayers();
  const [a, b] = [server.players[0], server.players[1]];
  t.onTeamkill({ attacker: { eosID: a.eosID, name: a.name, teamID: 1, squadID: 1 }, victim: { eosID: b.eosID, name: b.name, teamID: 1, squadID: 1 }, weapon: 'BP_M4' });
  t.onRoundEnded({ winner: { team: '1', tickets: '200' }, loser: { team: '2', tickets: '0' } });
  const ada = await session('ada');
  const list = await ada.get('/api/records/matches');
  assert.equal(list.status, 200);
  assert.equal(list.data.total, 1);
  const one = await ada.get(`/api/records/match?id=${encodeURIComponent(list.data.matches[0].id)}`);
  assert.equal(one.data.winner, 1);
  assert.equal(one.data.teamkills.length, 1);
  assert.equal(one.data.players.length, server.players.length);
  assert.equal((await ada.get('/api/records/match?id=nope')).status, 404);
  const card = await ada.get(`/api/player?id=${a.eosID}`);
  assert.equal(card.data.totals.matches, 1);
  assert.equal(card.data.totals.teamkills, 1);
  const root = await session('root');
  await root.post('/api/staff', { op: 'ticks', name: 'ada', changes: { 'matches.view': false }, confirmPassword: PW });
  const ada2 = await session('ada');
  assert.equal((await ada2.get('/api/records/matches')).status, 403);
  assert.equal((await ada2.get(`/api/player?id=${a.eosID}`)).data.totals, null);
});

test('Community Ban List: off by default, owner only, sends only an ID, forgets when switched off', async () => {
  const { plugin, server, session } = await panel();
  const sent = [];
  plugin.integrations.fetchFn = async (url, options) => {
    sent.push({ url, body: JSON.parse(options.body) });
    const listed = JSON.parse(options.body).variables?.id === server.players[0].steamID;
    return { ok: true, status: 200, json: async () => ({ data: { steamUser: listed ? { reputationPoints: 9, riskRating: 7, reputationRank: 12,
      activeBans: { edges: [{}, {}, {}] }, expiredBans: { edges: [] } } : null } }) };
  };
  plugin.integrations.wait = (fn) => { setImmediate(fn); return null; };
  plugin.tracker.onPlayers();
  assert.equal(sent.length, 0, 'nothing is sent while it is off');
  const [root, ada] = [await session('root'), await session('ada')];
  assert.equal((await ada.get('/api/integrations')).status, 403);
  assert.equal((await ada.post('/api/integrations', { op: 'cbl', change: { enabled: true }, confirmPassword: PW })).status, 403);
  assert.equal((await root.post('/api/integrations', { op: 'cbl', change: { enabled: true }, confirmPassword: 'wrong-password-1' })).status, 403);
  assert.equal((await root.post('/api/integrations', { op: 'cbl', change: { enabled: true, threshold: 0 }, confirmPassword: PW })).status, 400);
  const on = await root.post('/api/integrations', { op: 'cbl', change: { enabled: true, threshold: 6 }, confirmPassword: PW });
  assert.equal(on.status, 200);
  assert.equal(on.data.cbl.enabled, true);
  for (let i = 0; i < 50 && sent.length < server.players.length; i++) await new Promise((r) => setTimeout(r, 10));
  assert.equal(sent.length, server.players.length);
  assert.ok(sent.every((s) => s.url === 'https://communitybanlist.com/graphql'));
  assert.deepEqual(Object.keys(sent[0].body.variables), ['id'], 'only the ID leaves the server');
  assert.equal(sent[0].body.variables.id, server.players[0].steamID);
  const first = server.players[0].eosID;
  const state = (await root.get('/api/state')).data;
  assert.equal(state.players.find((p) => p.id === first).cbl, 9);
  assert.equal(state.players.find((p) => p.id === server.players[1].eosID).cbl, null);
  const card = (await root.get(`/api/player?id=${first}`)).data.cbl;
  assert.equal(card.active, 3);
  assert.equal(card.warn, true);
  plugin.tracker.onPlayers();
  assert.equal(sent.length, server.players.length, 'a known answer is not asked again');
  await root.post('/api/integrations', { op: 'cbl', change: { enabled: false }, confirmPassword: PW });
  assert.equal((await root.get(`/api/player?id=${first}`)).data.cbl, null);
  assert.equal(plugin.integrations.answers.size, 0);
  assert.ok(plugin.store.logs.admin.some((e) => e.action === 'Community Ban List'));
});

test('integrations keep their settings and never ask with a bad ID', () => {
  const vault = openVault(tmp());
  const asked = [];
  const one = new Integrations({ vault, fetchFn: async (url, o) => { asked.push(o); return { ok: true, json: async () => ({ data: { steamUser: null } }) }; }, wait: () => null });
  one.save({ cbl: { enabled: true, threshold: 9 } });
  one.check({ eosID: 'x'.repeat(32), steamID: 'not-a-steam-id' });
  one.check({ eosID: 'not an id' });
  assert.equal(asked.length, 0);
  assert.equal(new Integrations({ vault }).config.cbl.threshold, 9);
});
