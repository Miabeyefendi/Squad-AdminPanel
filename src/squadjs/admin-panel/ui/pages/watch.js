// Bans & flags: where each player stands now. Every player with a warning, kick, ban or a place on
// the watchlist, with the latest reasons in the row. Next to it the bans in the game server's
// Bans.cfg, and the shared ban lists. The day by day history is on the Records page.
import { $, S, api, ask, confirmField, draw, guard, html, icon, may, playerAction, post, stamp, t, textField, toast } from '../core.js';
import { kindTag } from './players.js';

let rows = null;
let show = 'all';
let tab = 'status';
let server = null; // the bans in Bans.cfg
let shared = null; // the lists read and offered

const LENGTH = { '1h': t('1 hour'), '1d': t('1 day'), '7d': t('7 days'), '30d': t('30 days'), permanent: t('Permanent') };
const FILTERS = [['all', t('Everyone'), () => true], ['banned', t('Banned now'), (r) => r.ban?.active], ['watch', t('Watchlist'), (r) => r.flag],
  ['warned', t('Warned'), (r) => r.warns > 0], ['kicked', t('Kicked'), (r) => r.kicks > 0]];
const shownBy = (id) => FILTERS.find(([v]) => v === id)[2];

// what the player is now: banned, on the watchlist, or only warned before
function status(r) {
  const parts = [];
  if (r.ban?.active) {
    parts.push(html`<span class="stbox st-ban"><b>${t('Banned')}</b><span>${LENGTH[r.ban.length] || r.ban.length}${r.ban.until ? ` · ${t('until {time}', { time: stamp(r.ban.until) })}` : ''}</span></span>`);
  } else if (r.ban) parts.push(html`<span class="stbox st-old"><b>${t('Ban ended')}</b><span>${LENGTH[r.ban.length] || r.ban.length} · ${stamp(r.ban.at)}</span></span>`);
  if (r.flag) parts.push(html`<span class="stbox st-watch"><b>${icon('eye', 13)}${t('Watched')}</b><span class="wrapany">${r.flag.reason}</span></span>`);
  if (!parts.length) parts.push(html`<span class="stbox st-calm"><b>${r.warns ? t('Warned') : t('Kicked')}</b><span>${t('No ban')}</span></span>`);
  return parts;
}
const count = (n) => html`<td class="n"><span class="${n ? 'cnt' : 'sub'}">${n}</span></td>`;
// the latest three entries, newest first; each says which one of its kind it is (the 2nd warning)
const recent = (r) => html`<ol class="lastlist">${r.recent.map((e) => html`<li><span class="ordnum mono" title="${t('Number {n} of this kind', { n: e.n })}">${e.n}.</span>${kindTag(e.type)}<span class="wrapany">${e.reason}</span><span class="sub xs nowrap">${stamp(e.at)} · ${e.by}</span></li>`)}</ol>
  ${r.warns + r.kicks + r.bans > r.recent.length ? html`<button class="linkbtn xs" data-player="${r.id}">${t('All {n} entries on the card', { n: r.warns + r.kicks + r.bans })}</button>` : ''}`;

function list() {
  if (!rows) return html`<span class="empty">${t('Loading…')}</span>`;
  const q = $('#wl-q').value.trim().toLowerCase();
  const found = rows.filter(shownBy(show)).filter((r) => !q || r.name.toLowerCase().includes(q) || r.id.includes(q) ||
    r.recent.some((e) => e.reason.toLowerCase().includes(q)) || (r.flag?.reason || '').toLowerCase().includes(q));
  if (!found.length) return html`<span class="empty">${q || show !== 'all' ? t('No player found.') : t('No player has anything on record yet.')}</span>`;
  return html`<div class="tbox"><table class="wide-table modtable"><thead><tr><th>${t('Player')}</th><th>${t('Status')}</th><th class="n">${t('Warns')}</th><th class="n">${t('Kicks')}</th><th class="n">${t('Bans')}</th><th>${t('Latest entries')}</th><th></th></tr></thead>
    <tbody>${found.map((r) => html`<tr><td><span class="line nowrap">${r.online ? html`<span class="live" title="${t('On the server now')}" aria-label="${t('On the server now')}"></span>` : ''}<button class="linkbtn" data-player="${r.id}">${r.name}</button>${r.cbl?.warn ? html`<span class="cblmark" title="${t('Community Ban List: {n} points', { n: r.cbl.points })}">CBL</span>` : ''}</span>
        <span class="sub xs block">${r.online ? t('On the server now') : r.lastSeen ? t('Last seen {time}', { time: stamp(r.lastSeen) }) : ''}</span></td>
      <td><div class="stcol">${status(r)}</div></td>${count(r.warns)}${count(r.kicks)}${count(r.bans)}
      <td>${recent(r)}</td>
      <td class="r">${r.flag && may('flags.manage') ? html`<button class="btn ghost small" data-unflag="${r.id}" data-name="${r.name}">${t('Stop watching')}</button>` : ''}</td></tr>`)}</tbody></table></div>`;
}
function chips() {
  return FILTERS.map(([v, n, test]) => html`<button class="countbox" data-show="${v}" data-key="s${v}" aria-pressed="${show === v}"><span class="kpiv">${rows ? rows.filter(test).length : '-'}</span><span class="cap">${n}</span></button>`);
}
const noFolder = () => html`<span class="empty">${t('The ServerConfig folder of the game server was not found. Set serverConfigDir on the AdminPanel line, or run SquadJS on the game server machine.')}</span>`;
function banTable() {
  if (!server) return html`<span class="empty">${t('Loading…')}</span>`;
  if (server.status !== 'ready') return noFolder();
  const q = $('#wl-q').value.trim().toLowerCase();
  const found = server.bans.filter((b) => !q || (b.name || '').toLowerCase().includes(q) || b.id.includes(q) || b.reason.toLowerCase().includes(q));
  if (!found.length) return html`<span class="empty">${q ? t('No player found.') : t('Bans.cfg holds no ban.')}</span>`;
  return html`<div class="tbox"><table class="wide-table modtable"><thead><tr><th>${t('Player')}</th><th>${t('Status')}</th><th>${t('Line in Bans.cfg')}</th><th></th></tr></thead>
    <tbody>${found.map((b) => html`<tr><td><button class="linkbtn" data-player="${b.id}">${b.name || t('Unknown')}</button><span class="sub xs block mono">${b.id}</span></td>
      <td><div class="stcol"><span class="stbox ${b.active ? 'st-ban' : 'st-old'}"><b>${b.active ? t('Banned') : t('Ban ended')}</b><span>${b.until ? t('until {time}', { time: stamp(b.until) }) : t('Permanent')}</span></span></div></td>
      <td class="wrapany sub">${b.reason || '-'}</td>
      <td class="r">${may('bans.lift') ? html`<button class="btn small" data-lift="${b.key}" data-name="${b.name || b.id}">${t('Remove ban')}</button>` : ''}</td></tr>`)}</tbody></table></div>
    ${server.other ? html`<p class="foot">${t('{n} lines of the file are not understood and are left as they are.', { n: server.other })}</p>` : ''}`;
}
const address = (path) => `${location.origin}${path}`;
function publishCard(kind, name, what, file) {
  const path = shared.paths[kind];
  return html`<div class="tile"><div class="stack2"><div class="line"><h2>${name}</h2><span class="tag mini ${path ? 'solid' : ''}">${path ? t('On') : t('Off')}</span></div><span class="sub xs">${what}</span></div>
    ${path ? html`<span class="poolline mono wrapany">${address(path)}</span><span class="sub xs">${t('Put this address on its own line in {file} of the game server that should read it. Anyone who has the address can read the list.', { file })}</span>` : ''}
    <div class="line">${path ? html`<button class="btn pri" data-copyurl="${address(path)}">${t('Copy address')}</button><button class="btn" data-publish="${kind}" data-renew="1">${t('New address')}</button><button class="btn ghost" data-publish="${kind}" data-off="1">${t('Switch off')}</button>`
    : html`<button class="btn pri" data-publish="${kind}">${t('Switch on')}</button>`}</div></div>`;
}
function sharedView() {
  if (!shared) return html`<span class="empty">${t('Loading…')}</span>`;
  const reads = shared.status !== 'ready' ? html`<div class="tile">${noFolder()}</div>`
    : html`<div class="tile"><div class="stack2"><h2>${t('Ban lists this server reads')}</h2><span class="sub xs">${t('Lines of RemoteBanListHosts.cfg. The game reads these addresses and refuses the players on them. Add only lists you trust.')}</span></div>
      <ul class="plainlist">${shared.subscriptions.length ? shared.subscriptions.map((u) => html`<li class="line"><span class="grow wrapany mono">${u}</span><button class="btn small" data-unsub="${u}">${t('Remove')}</button></li>`) : html`<li class="empty">${t('No list yet.')}</li>`}</ul>
      <form class="noteform" data-sub><label class="sr" for="sub-url">${t('Address of a ban list')}</label><input id="sub-url" class="field grow" maxlength="600" placeholder="https://" autocomplete="off"><button class="btn">${t('Add')}</button></form></div>`;
  return html`${reads}${publishCard('bans', t('Offer the bans of this server'), t('Other game servers can read the running bans of Bans.cfg. Only the player ID and the time of unban are given: no names, no reasons.'), 'RemoteBanListHosts.cfg')}
    <span class="sub xs">${t('The game reads a list when it starts and at every map load. If the address cannot be reached at that moment, the list counts as empty until a later map: keep the panel running and reachable from the game server.')}</span>`;
}
const TABS = [['status', t('Status'), () => true], ['server', t('Server bans'), () => may('notes.view')], ['shared', t('Shared lists'), () => may('lists.manage')]];
const NOTE = {
  status: () => t('Bans, the watchlist and warnings, with the latest reasons. The day by day history is on the Records page.'),
  server: () => t("The bans in the game server's Bans.cfg. Removing one takes that line out of the file, after a copy is kept. The game may need a restart to notice."),
  shared: () => t('Ban lists shared between servers.')
};
function render() {
  const tabs = TABS.filter(([, , ok]) => ok());
  if (!tabs.some(([id]) => id === tab)) tab = 'status';
  draw($('#wl-tabs'), tabs.map(([id, name]) => html`<button role="tab" data-wtab="${id}" data-key="w${id}" aria-selected="${id === tab}">${name}</button>`));
  draw($('#wl-note'), NOTE[tab]());
  $('#wl-filters').hidden = tab === 'shared';
  draw($('#wl-chips'), tab === 'status' ? chips() : may('ban') ? html`<button class="btn" data-banid>${t('Ban by ID')}</button>` : '');
  $('#wl-list').hidden = tab === 'shared';
  $('#wl-shared').hidden = tab !== 'shared';
  if (tab === 'shared') draw($('#wl-shared'), sharedView());
  else draw($('#wl-list'), tab === 'status' ? list() : banTable());
}
const load = guard(async () => {
  if (tab === 'server') server = await api('/api/serverbans');
  else if (tab === 'shared') shared = await api('/api/lists');
  else rows = await api('/api/moderation');
  render();
});
const sharedChange = (title, body, text = '') => ask({ title, text, ok: t('Confirm'), fields: confirmField(),
  run: async (v) => { shared = await api('/api/lists', { ...body, confirmPassword: v.confirmPassword }); render(); } });

export default {
  id: 'watch',
  title: t('Bans & flags'),
  shell: () => html`<div class="seg" role="tablist" aria-label="${t('Bans & flags')}" id="wl-tabs"></div>
    <p class="tabnote sub" id="wl-note"></p>
    <div class="tile filters" id="wl-filters"><label class="sr" for="wl-q">${t('Search')}</label><input id="wl-q" class="field search" type="search" placeholder="${t('Player name, ID or reason')}"><div class="countrow" id="wl-chips" role="group" aria-label="${t('Show only')}"></div></div>
    <div class="tile" id="wl-list"></div>
    <div class="stackcol" id="wl-shared" hidden></div>`,
  wire(root) {
    root.addEventListener('input', (e) => { if (e.target.id === 'wl-q') render(); });
    root.addEventListener('submit', (e) => {
      e.preventDefault();
      const url = $('#sub-url')?.value.trim();
      if (url) sharedChange(t('Add this ban list to the server?'), { op: 'subscribe', url }, url);
    });
    root.addEventListener('click', guard(async (e) => {
      const to = e.target.closest('[data-wtab]');
      if (to) { tab = to.dataset.wtab; render(); await load(); return; }
      const pick = e.target.closest('[data-show]');
      if (pick) { show = pick.dataset.show; render(); return; }
      const lift = e.target.closest('[data-lift]');
      if (lift) {
        ask({ title: t('Remove the ban of {name}?', { name: lift.dataset.name }), text: t('The line is taken out of Bans.cfg. A copy of the file is kept in the data folder.'), danger: true, ok: t('Remove ban'), fields: confirmField(),
          run: async (v) => { server = await api('/api/serverbans', { op: 'lift', key: lift.dataset.lift, confirmPassword: v.confirmPassword }); render(); } });
        return;
      }
      if (e.target.closest('[data-banid]')) {
        ask({ title: t('Ban by ID'), text: t('For a player who is not on the server. The ban goes to the game first; if the game does not find the player, the panel offers to write it into Bans.cfg.'), ok: t('Next'), fields: textField('id', t('Steam ID or EOS ID')),
          run: async (v) => { const id = v.id.trim(); if (!/^([0-9a-f]{32}|\d{17})$/i.test(id)) throw new Error(t('Invalid player ID.')); return { next: () => playerAction('ban', [id], id) }; } });
        return;
      }
      const copy = e.target.closest('[data-copyurl]');
      if (copy) { await navigator.clipboard.writeText(copy.dataset.copyurl); toast(t('Copied.')); return; }
      const pub = e.target.closest('[data-publish]');
      if (pub) {
        const on = !pub.dataset.off;
        sharedChange(on ? (pub.dataset.renew ? t('Make a new address?') : t('Offer this list?')) : t('Stop offering this list?'),
          { op: 'publish', kind: pub.dataset.publish, on, renew: !!pub.dataset.renew }, pub.dataset.renew ? t('The old address stops working.') : '');
        return;
      }
      const unsub = e.target.closest('[data-unsub]');
      if (unsub) { sharedChange(t('Remove this ban list from the server?'), { op: 'unsubscribe', url: unsub.dataset.unsub }, unsub.dataset.unsub); return; }
      const b = e.target.closest('[data-unflag]');
      if (!b) return;
      ask({ title: t('Remove {name} from the watchlist?', { name: b.dataset.name }), ok: t('Remove'), run: async () => { await post('unflag', { id: b.dataset.unflag }); await load(); } });
    }));
  },
  open: load,
  // a player joined or left: the "on the server" dots follow the live list
  render() {
    if (tab !== 'status' || !rows || !S.state) return;
    const online = new Set(S.state.players.map((p) => p.id));
    rows.forEach((r) => { r.online = online.has(r.id); });
    render();
  },
  log() {},
  reload: load,
  reset() { rows = null; server = null; shared = null; show = 'all'; tab = 'status'; }
};
// made by miabeyefendi
