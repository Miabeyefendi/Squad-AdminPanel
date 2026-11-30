// Bans & flags: where each player stands now. Every player with a warning, kick, ban or a place on
// the watchlist, with the latest reasons in the row. The day by day history is on the Records page.
import { $, S, api, ask, draw, guard, html, icon, may, post, stamp, t } from '../core.js';
import { kindTag } from './players.js';

let rows = null;
let show = 'all';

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
function render() {
  draw($('#wl-chips'), chips());
  draw($('#wl-list'), list());
}
const load = guard(async () => {
  rows = await api('/api/moderation');
  render();
});

export default {
  id: 'watch',
  title: t('Bans & flags'),
  shell: () => html`<div class="tile intro"><div class="stack2 grow"><h2>${t('Where each player stands')}</h2><span class="sub">${t('Bans, the watchlist and warnings, with the latest reasons. The day by day history is on the Records page.')}</span></div><button class="btn" data-go="records">${t('Records')}</button></div>
    <div class="tile filters"><label class="sr" for="wl-q">${t('Search')}</label><input id="wl-q" class="field search" type="search" placeholder="${t('Player name, ID or reason')}"><div class="countrow" id="wl-chips" role="group" aria-label="${t('Show only')}"></div></div>
    <div class="tile" id="wl-list"></div>`,
  wire(root) {
    root.addEventListener('input', (e) => { if (e.target.id === 'wl-q') render(); });
    root.addEventListener('click', (e) => {
      const pick = e.target.closest('[data-show]');
      if (pick) { show = pick.dataset.show; render(); return; }
      const b = e.target.closest('[data-unflag]');
      if (!b) return;
      ask({ title: t('Remove {name} from the watchlist?', { name: b.dataset.name }), ok: t('Remove'), run: async () => { await post('unflag', { id: b.dataset.unflag }); await load(); } });
    });
  },
  open: load,
  // a player joined or left: the "on the server" dots follow the live list
  render() {
    if (!rows || !S.state) return;
    const online = new Set(S.state.players.map((p) => p.id));
    rows.forEach((r) => { r.online = online.has(r.id); });
    render();
  },
  log() {},
  reload: load,
  reset() { rows = null; show = 'all'; }
};
// made by miabeyefendi
