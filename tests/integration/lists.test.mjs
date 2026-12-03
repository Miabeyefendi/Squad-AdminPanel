// 1.5.0: the bans in Bans.cfg, shared ban lists and published addresses, the whitelist, the Steam
// ban check, the admin camera log and notes from the game's admin chat. The ServerConfig folder is a
// made up one and no request leaves the machine.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { after, test } from 'node:test';

import { parseBans } from '../../src/squadjs/admin-panel/lists.js';
import { eos, fakeServer } from '../mock_data/fake-server.mjs';
import { writeServerConfig } from '../mock_data/server-config.mjs';
import { install } from './install.mjs';

const PW = 'Mavi-Kedi-42-Pencere';
const running = [];
let nextPort = 22500 + Math.floor(Math.random() * 300);
after(async () => {
  for (const p of running) await p.unmount();
});

const LATER = Math.floor(Date.now() / 1000) + 86400;
const BANS = ['// kept comment', `Ada [SteamID 76561198000000001] Banned:76561198000000042:0 //Cheating`,
  `${eos(7)}:${LATER} //Toxic`, '76561198000000043:1000 //old one', 'something the panel does not know', ''].join('\r\n');

async function panel() {
  const installed = await install();
  const dataDir = path.join(installed.root, 'admin-panel-data');
  await installed.addUsers(dataDir, [['root', 'owner'], ['ada', 'admin'], ['sam', 'senior'], ['jim', 'junior']].map(([name, rank]) => ({ name, rank, password: PW })));
  const serverConfigDir = writeServerConfig(installed.root);
  fs.writeFileSync(path.join(serverConfigDir, 'Bans.cfg'), BANS);
  fs.writeFileSync(path.join(serverConfigDir, 'RemoteBanListHosts.cfg'), '// urls\r\n');
  const server = fakeServer({ perTeam: 6 });
  const port = nextPort++;
  const plugin = new installed.AdminPanel(server, { port, dataDir, serverConfigDir, configFile: path.join(installed.root, 'config.json') });
  await plugin.mount();
  running.push(plugin);
  const base = `http://127.0.0.1:${port}`;
  const session = async (name) => {
    const res = await fetch(`${base}/api/login`, { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-SA': '1' }, body: JSON.stringify({ name, password: PW }) });
    const cookie = res.headers.get('set-cookie').split(';')[0];
    const read = async (r) => ({ status: r.status, text: await r.clone().text(), data: await r.json() });
    return {
      get: async (url) => read(await fetch(base + url, { headers: { Cookie: cookie } })),
      post: async (url, body) => read(await fetch(base + url, { method: 'POST', body: JSON.stringify(body), headers: { 'Content-Type': 'application/json', 'X-SA': '1', Cookie: cookie } }))
    };
  };
  const open = async (url) => { const r = await fetch(base + url); return { status: r.status, text: await r.text() }; };
  const file = (name) => fs.readFileSync(path.join(serverConfigDir, name), 'utf8');
  return { plugin, server, dataDir, serverConfigDir, session, open, file };
}
const everyLog = (plugin) => plugin.store.logFiles().flatMap((f) => plugin.store.readFile(f).entries.map((x) => JSON.stringify(x.entry))).join('\n');

test('Bans.cfg lines are read; comments and unknown lines are not bans', () => {
  const { bans, other } = parseBans(BANS);
  assert.deepEqual(bans.map((b) => [b.id, b.until ? 'timed' : 'ever', b.reason]),
    [['76561198000000042', 'ever', 'Cheating'], [eos(7), 'timed', 'Toxic'], ['76561198000000043', 'timed', 'old one']]);
  assert.equal(other, 1);
});

test('server bans: who may read and remove, one line goes, a copy stays', async () => {
  const { plugin, dataDir, session, file } = await panel();
  const [root, ada, sam] = [await session('root'), await session('ada'), await session('sam')];
  const page = await sam.get('/api/serverbans');
  assert.equal(page.status, 200);
  assert.deepEqual(page.data.bans.map((b) => b.active), [false, true, true]);
  const target = page.data.bans.find((b) => b.id === '76561198000000042');
  assert.equal((await sam.post('/api/serverbans', { op: 'lift', key: target.key, confirmPassword: PW })).status, 403);
  assert.equal((await ada.post('/api/serverbans', { op: 'lift', key: target.key, confirmPassword: 'wrong-password-1' })).status, 403);
  assert.equal(file('Bans.cfg'), BANS);
  assert.equal((await ada.post('/api/serverbans', { op: 'lift', key: target.key, confirmPassword: PW })).status, 200);
  assert.equal(file('Bans.cfg'), BANS.split('\r\n').filter((l) => !l.includes('000000042')).join('\r\n'));
  const [copy] = fs.readdirSync(path.join(dataDir, 'server-backup'));
  assert.equal(fs.readFileSync(path.join(dataDir, 'server-backup', copy), 'utf8'), BANS);
  assert.equal((await root.post('/api/serverbans', { op: 'lift', key: target.key, confirmPassword: PW })).status, 404);
  assert.ok(plugin.store.logs.admin.some((e) => e.action === 'Ban removed'));
});

test('ban lists from elsewhere: owner only, https only, comments stay', async () => {
  const { session, file } = await panel();
  const [root, ada] = [await session('root'), await session('ada')];
  assert.equal((await ada.get('/api/lists')).status, 403);
  const add = (url) => root.post('/api/lists', { op: 'subscribe', url, confirmPassword: PW });
  for (const url of ['http://example.org/bans.txt', 'https://example.org/a\nAdmin=1:x', 'file:///c:/x', 'https://exa mple.org/x', '']) {
    assert.equal((await add(url)).status, 400, url);
  }
  assert.equal((await add('https://example.org/bans.txt')).status, 200);
  assert.equal((await add('https://example.org/bans.txt')).status, 409);
  assert.equal(file('RemoteBanListHosts.cfg'), '// urls\r\nhttps://example.org/bans.txt\r\n');
  const removed = await root.post('/api/lists', { op: 'unsubscribe', url: 'https://example.org/bans.txt', confirmPassword: PW });
  assert.deepEqual(removed.data.subscriptions, []);
  assert.equal(file('RemoteBanListHosts.cfg'), '// urls\r\n');
});

test('published ban list: off by default, secret address, only IDs and times', async () => {
  const { plugin, session, open } = await panel();
  const root = await session('root');
  assert.equal((await open(`/list/bans/${'a'.repeat(48)}.cfg`)).status, 404);
  const on = await root.post('/api/lists', { op: 'publish', kind: 'bans', on: true, confirmPassword: PW });
  const address = on.data.paths.bans;
  assert.match(address, /^\/list\/bans\/[a-f0-9]{48}\.cfg$/);
  const list = await open(address);
  assert.equal(list.status, 200);
  assert.equal(list.text, `${eos(7)}:${LATER}\n76561198000000042:0\n`, 'ended bans, names and reasons stay home');
  assert.equal((await open(address.replace(/.\.cfg$/, '0.cfg').replace(/\/[a-f0-9]{48}/, `/${'b'.repeat(48)}`))).status, 404);
  assert.equal((await open(address.replace('/bans/', '/whitelist/'))).status, 404, 'one secret opens one list');
  const secret = address.split('/')[3].slice(0, 48);
  assert.ok(!everyLog(plugin).includes(secret), 'the address is not written to the log');
  const renewed = await root.post('/api/lists', { op: 'publish', kind: 'bans', on: true, renew: true, confirmPassword: PW });
  assert.notEqual(renewed.data.paths.bans, address);
  assert.equal((await open(address)).status, 404);
  await root.post('/api/lists', { op: 'publish', kind: 'bans', on: false, confirmPassword: PW });
  assert.equal((await open(renewed.data.paths.bans)).status, 404);
});

test('whitelist: gives a reserved slot and nothing else', async () => {
  const { server, session, open } = await panel();
  const [root, ada, sam] = [await session('root'), await session('ada'), await session('sam')];
  const player = server.players[1];
  assert.equal((await sam.post('/api/server', { op: 'whitelistAdd', id: player.eosID, days: 0 })).status, 403);
  for (const bad of [{ id: 'x:ban', days: 0 }, { id: `${player.eosID}\nAdmin=1:x`, days: 0 }, { id: player.eosID, days: -1 }, { id: player.eosID, days: 1.5 }]) {
    assert.equal((await ada.post('/api/server', { op: 'whitelistAdd', ...bad })).status, 400, JSON.stringify(bad));
  }
  const added = await ada.post('/api/server', { op: 'whitelistAdd', id: player.eosID, note: 'Group=Evil:ban\nAdmin=9:Evil', days: 30 });
  assert.equal(added.status, 200);
  assert.equal(added.data.whitelist.entries[0].name, player.name);
  assert.equal(added.data.whitelist.published, false);
  const on = await root.post('/api/lists', { op: 'publish', kind: 'whitelist', on: true, confirmPassword: PW });
  const text = (await open(on.data.paths.whitelist)).text;
  assert.equal(text, `Group=PanelReserve:reserve\nAdmin=${player.steamID}:PanelReserve\n`);
  assert.equal((await ada.post('/api/server', { op: 'whitelistRemove', id: player.eosID })).status, 200);
  assert.equal((await open(on.data.paths.whitelist)).text, 'Group=PanelReserve:reserve\n');
});

test('Steam: needs a key, the key never comes back, only Steam IDs leave', async () => {
  const { plugin, server, dataDir, session } = await panel();
  const KEY = 'ABCDEF0123456789ABCDEF0123456789';
  const sent = [];
  plugin.integrations.fetchFn = async (url) => {
    sent.push(url);
    const ids = new URL(url).searchParams.get('steamids').split(',');
    return { ok: true, status: 200, json: async () => ({ players: ids.map((SteamId, i) => ({ SteamId, VACBanned: i === 0, NumberOfVACBans: i === 0 ? 2 : 0, NumberOfGameBans: 0, DaysSinceLastBan: 40 })) }) };
  };
  plugin.integrations.wait = (fn) => { setImmediate(fn); return null; };
  const [root, ada] = [await session('root'), await session('ada')];
  const save = (who, change) => who.post('/api/integrations', { op: 'steam', change, confirmPassword: PW });
  assert.equal((await save(ada, { key: KEY, enabled: true })).status, 403);
  assert.equal((await save(root, { enabled: true })).status, 400, 'no key yet');
  assert.equal((await save(root, { key: 'short' })).status, 400);
  const saved = await save(root, { key: KEY, enabled: true });
  assert.equal(saved.status, 200);
  assert.equal(saved.data.steam.tail, '6789');
  for (let i = 0; i < 50 && !plugin.integrations.steamAsked; i++) await new Promise((r) => setTimeout(r, 10));
  assert.equal(sent.length, 1, 'one question for the whole server');
  assert.ok(sent[0].startsWith('https://api.steampowered.com/ISteamUser/GetPlayerBans/v1/?key='));
  const page = await root.get('/api/integrations');
  for (const text of [saved.text, page.text, everyLog(plugin)]) assert.ok(!text.includes(KEY));
  assert.ok(!fs.readFileSync(path.join(dataDir, 'integrations.enc'), 'utf8').includes(KEY));
  const first = server.players[0];
  const state = (await root.get('/api/state')).data;
  assert.equal(state.players.find((p) => p.id === first.eosID).vac, true);
  assert.equal(state.players.find((p) => p.id === server.players[1].eosID).vac, false);
  assert.equal((await root.get(`/api/player?id=${first.eosID}`)).data.steam.vac, 2);
  plugin.integrations.fetchFn = async (url) => { throw new Error(`failed ${url}`); };
  const bad = await root.post('/api/integrations', { op: 'steamTest' });
  assert.equal(bad.status, 502);
  assert.ok(!bad.text.includes(KEY), 'an error never carries the key');
  await save(root, { key: '' });
  assert.equal((await root.get(`/api/player?id=${first.eosID}`)).data.steam, null);
});

test('admin camera goes to the admin log with its length', async () => {
  const { plugin, server } = await panel();
  const admin = server.players[0];
  server.emit('POSSESSED_ADMIN_CAMERA', { player: admin });
  server.emit('UNPOSSESSED_ADMIN_CAMERA', { player: admin, duration: 125000 });
  const rows = plugin.store.logs.admin.filter((e) => e.action.startsWith('Admin camera'));
  assert.deepEqual(rows.map((e) => [e.action, e.by, e.reason]), [['Admin camera on', admin.name, ''], ['Admin camera off', admin.name, '2:05']]);
});

test('!note: only when switched on, only server admins in admin chat, one clear match', async () => {
  const { plugin, server } = await panel();
  const [admin, other, target] = [server.players[0], server.players[1], server.players[11]];
  target.name = 'Zebra';
  server.admins.add(admin.eosID);
  const say = (player, message, chat = 'ChatAdmin') => plugin.rules.onNote({ chat, player, message });
  await say(admin, '!note zeb watch the mortar');
  assert.equal(plugin.store.player(target.eosID).notes.length, 0, 'off by default');
  plugin.rules.update({ gameNotes: { enabled: true } });
  await say(other, '!note zeb not an admin');
  await say(admin, '!note zeb all chat', 'ChatAll');
  assert.equal(plugin.store.player(target.eosID).notes.length, 0);
  await say(admin, '!note Player many match');
  assert.match(server.sent.at(-1), /players match/);
  await say(admin, '!note zeb watch the mortar');
  const [note] = plugin.store.player(target.eosID).notes;
  assert.equal(note.text, 'watch the mortar');
  assert.equal(note.by, `${admin.name} (in game)`);
  assert.equal(server.sent.at(-1), `AdminWarn "${admin.eosID}" Note saved for Zebra.`);
});

test('a ban the game refuses can be written into Bans.cfg, by those who may ban that long', async () => {
  const { plugin, server, session, file } = await panel();
  const [ada, sam, jim] = [await session('ada'), await session('sam'), await session('jim')];
  const id = '76561198000000999';
  const add = (who, more) => who.post('/api/serverbans', { op: 'add', id, length: '1d', reason: 'Ban evasion', confirmPassword: PW, ...more });
  assert.equal((await add(jim, { length: '0' })).status, 403);
  assert.equal((await add(sam, { length: '0' })).status, 403);
  assert.equal((await add(ada, { confirmPassword: 'wrong-password-1' })).status, 403);
  assert.equal((await add(ada, { reason: ' ' })).status, 400);
  assert.equal((await add(ada, { id: '76561198000000999:0\n76561198000000998' })).status, 400);
  assert.equal((await add(ada, { id: server.players[0].eosID })).status, 409);
  assert.equal(file('Bans.cfg'), BANS);
  const before = Math.floor(Date.now() / 1000);
  assert.equal((await add(ada, { reason: 'Ban evasion\n76561198000000998:0' })).status, 200);
  const added = file('Bans.cfg').slice(BANS.length);
  const [, until] = /^76561198000000999:(\d+) \/\/Ban evasion 76561198000000998:0\r\n$/.exec(added);
  assert.ok(Number(until) >= before + 86400 && Number(until) <= before + 86460);
  // the text of the reason never becomes a second ban
  assert.equal(parseBans(file('Bans.cfg')).bans.length, parseBans(BANS).bans.length + 1);
  assert.equal((await add(ada)).status, 409);
  assert.equal((await add(ada, { id: eos(900), length: '0' })).status, 403, 'permanent is not an admin default');
  assert.equal((await add(await session('root'), { id: eos(900), length: '0' })).status, 200);
  assert.ok(file('Bans.cfg').endsWith(`${eos(900)}:0 //Ban evasion\r\n`));
  assert.equal(plugin.store.player(id).bans, 1);
  assert.ok(plugin.store.logs.admin.some((e) => e.action === 'Ban 1d, written into Bans.cfg'));
});
