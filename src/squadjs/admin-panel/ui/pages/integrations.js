// Outside services the panel talks to, all in one place. Each is off until it is switched on here,
// and each card says what leaves the server and links to the service.
import { $, $$, LOCALE, api, ask, confirmField, guard, html, put, stamp, t, toast } from '../core.js';

let data = null;
let part = null; // the service shown on the right

const NOTICES = [['ban', t('Bans')], ['kick', t('Kicks')], ['call', t('!admin calls in chat')], ['warn', t('Warnings')], ['teamkill', t('A player reaching the teamkill limit')], ['match', t('Map changes, match ended or restarted')]];
const link = (href, text) => html`<a class="linkbtn" href="${href}" target="_blank" rel="noopener noreferrer">${text}</a>`;
const head = (title, on, what, site) => html`<div class="stack2"><div class="line"><h2>${title}</h2><span class="tag mini ${on ? 'solid' : ''}">${on ? t('On') : t('Off')}</span>${site}</div><span class="sub xs">${what}</span></div>`;

function discord() {
  const n = data.notify;
  return html`<div class="tile">${head(t('Discord notices'), n.enabled, t('One way only: nothing in Discord can control the server. When on, player names and the text of !admin calls go to your Discord channel. IP addresses, sign ins and admin notes are never sent.'), link('https://support.discord.com/hc/en-us/articles/228383668', t('How to make a webhook')))}
    ${n.problem ? html`<span class="tag warnish wrapany" role="alert">${t(n.problem)}</span>` : ''}
    <form data-form="notify" class="stack16" novalidate autocomplete="off">
      <label class="tick"><input type="checkbox" name="enabled" ${n.enabled ? html`checked` : ''}><b>${t('Send notices to Discord')}</b></label>
      <div class="ruleform">
        <label class="wide">${t('Webhook address')}<input class="field" type="password" name="url" autocomplete="new-password" placeholder="${n.set ? t('Saved, ends in {tail}. Type to replace.', { tail: n.tail }) : 'https://discord.com/api/webhooks/…'}"></label>
        <label>${t('Role ID to ping on !admin (optional)')}<input class="field mono" name="roleId" inputmode="numeric" value="${n.roleId}"></label>
        <label>${t('Teamkill limit for a notice')}<input class="field mono" type="number" name="tkAt" min="1" max="100" value="${n.tkAt}"></label>
      </div>
      <fieldset><legend>${t('What to send')}</legend><div class="picks">${NOTICES.map(([k, label]) => html`<label><input type="checkbox" name="event" value="${k}" ${n.events[k] ? html`checked` : ''}>${label}</label>`)}</div></fieldset>
      <div class="line"><button class="btn pri">${t('Save…')}</button>${n.set ? html`<button type="button" class="btn" data-test="notify">${t('Send a test message')}</button><button type="button" class="btn ghost" data-forget>${t('Delete the address')}</button>` : ''}
        <span class="sub xs">${n.lastSent ? t('Last sent {time}', { time: stamp(n.lastSent) }) : ''}${n.dropped ? ` · ${t('Not delivered: {n}', { n: n.dropped.toLocaleString(LOCALE) })}` : ''}</span></div>
    </form></div>`;
}

// ID: Mia
function cbl() {
  const c = data.cbl;
  return html`<div class="tile">${head('Community Ban List', c.enabled, t('A shared list of bans from many Squad servers. When on, the Steam ID of each player who joins (the Epic ID for players without one) is sent to communitybanlist.com. Nothing is sent back to the list, and the answers are kept in memory only.'), link('https://communitybanlist.com/', 'communitybanlist.com'))}
    ${c.problem ? html`<span class="tag warnish wrapany" role="alert">${t(c.problem)}</span>` : ''}
    <form data-form="cbl" class="stack16" novalidate>
      <label class="tick"><input type="checkbox" name="enabled" ${c.enabled ? html`checked` : ''}><b>${t('Check players on the Community Ban List')}</b></label>
      <div class="ruleform"><label>${t('Warn from this many points')}<input class="field mono" type="number" name="threshold" min="1" max="100" value="${c.threshold}"></label></div>
      <span class="sub xs">${t('An active ban counts 3 points, an expired one 1. A player at or above the level gets a CBL mark and shows up under Needs attention on the Overview.')}</span>
      <div class="line"><button class="btn pri">${t('Save…')}</button><button type="button" class="btn" data-test="cbl">${t('Test the connection')}</button>
        <span class="sub xs">${c.enabled ? t('{n} players checked since the panel started', { n: c.asked.toLocaleString(LOCALE) }) : ''}</span></div>
    </form></div>`;
}

function steam() {
  const s = data.steam;
  return html`<div class="tile">${head(t('Steam VAC and game bans'), s.enabled, t('Asks Steam whether a joining player has a VAC or game ban. When on, the Steam ID of each player who joins is sent to api.steampowered.com with your key. Players without a Steam ID are not checked.'), link('https://steamcommunity.com/dev/apikey', t('Get a Steam Web API key')))}
    ${s.problem ? html`<span class="tag warnish wrapany" role="alert">${t(s.problem)}</span>` : ''}
    <form data-form="steam" class="stack16" novalidate autocomplete="off">
      <label class="tick"><input type="checkbox" name="enabled" ${s.enabled ? html`checked` : ''}><b>${t('Check players with Steam')}</b></label>
      <div class="ruleform"><label class="wide">${t('Steam Web API key')}<input class="field mono" type="password" name="key" autocomplete="new-password" placeholder="${s.set ? t('Saved, ends in {tail}. Type to replace.', { tail: s.tail }) : ''}"></label></div>
      <span class="sub xs">${t('The key is stored encrypted and never shown again. A player with a ban gets a VAC mark.')}</span>
      <div class="line"><button class="btn pri">${t('Save…')}</button>${s.set ? html`<button type="button" class="btn" data-test="steam">${t('Test the connection')}</button><button type="button" class="btn ghost" data-dropkey>${t('Delete the key')}</button>` : ''}
        <span class="sub xs">${s.enabled ? t('{n} players checked since the panel started', { n: s.asked.toLocaleString(LOCALE) }) : ''}</span></div>
    </form></div>`;
}

// id, name, what it needs to work, the card, on or off
const PARTS = [
  ['discord', t('Discord notices'), t('Needs a webhook address'), discord, () => data.notify.enabled],
  ['cbl', 'Community Ban List', t('No key needed'), cbl, () => data.cbl.enabled],
  ['steam', 'Steam', t('Needs a Steam Web API key'), steam, () => data.steam.enabled]
];
function sideList() {
  if (!PARTS.some(([id]) => id === part)) part = PARTS[0][0];
  put($('#in-list'), PARTS.map(([id, name, needs, , on]) => html`<button type="button" role="tab" class="sideitem" data-part="${id}" aria-selected="${id === part}"><span class="stack2 grow"><span>${name}</span><span class="sub xs">${needs}</span></span><span class="tag mini ${on() ? 'solid' : ''}">${on() ? t('On') : t('Off')}</span></button>`));
  PARTS.forEach(([id]) => { $(`#in-${id}`).hidden = id !== part; });
}
function show(fresh) {
  data = fresh;
  PARTS.forEach(([id, , , view]) => put($(`#in-${id}`), view()));
  sideList();
}
const change = async (body) => show(await api('/api/integrations', body));

function notifyChange(form) {
  const url = form.elements.url.value.trim();
  return {
    enabled: form.elements.enabled.checked,
    ...(url ? { url } : {}),
    roleId: form.elements.roleId.value.trim(),
    tkAt: Number(form.elements.tkAt.value),
    events: Object.fromEntries($$('input[name=event]', form).map((x) => [x.value, x.checked]))
  };
}

export default {
  id: 'integrations',
  title: t('Integrations'),
  shell: () => html`<div class="tile intro"><div class="stack2 grow"><h2>${t('Services that work over an API')}</h2><span class="sub">${t('Outside websites the panel talks to over their API. All are off until you switch them on, and each says what it needs and what it sends. SquadJS plugins are on the Plugins page.')}</span></div></div>
    <div class="navsplit wide-list"><div class="sidelist listcol" id="in-list" role="tablist" aria-label="${t('Integrations')}"></div>
    <div class="stackcol"><div id="in-discord"></div><div id="in-cbl"></div><div id="in-steam"></div></div></div>`,
  wire(root) {
    root.addEventListener('submit', (e) => {
      e.preventDefault();
      const form = e.target;
      if (form.dataset.form === 'notify') {
        const body = notifyChange(form);
        ask({ title: t('Save the Discord settings?'), fields: confirmField(), ok: t('Save'), run: (v) => change({ op: 'notify', change: body, confirmPassword: v.confirmPassword }) });
      } else if (form.dataset.form === 'steam') {
        const key = form.elements.key.value.trim();
        const body = { enabled: form.elements.enabled.checked, ...(key ? { key } : {}) };
        ask({ title: t('Save the Steam settings?'), text: body.enabled ? t('From now on the Steam ID of each player on the server is sent to Steam.') : '', fields: confirmField(), ok: t('Save'), run: (v) => change({ op: 'steam', change: body, confirmPassword: v.confirmPassword }) });
      } else if (form.dataset.form === 'cbl') {
        const body = { enabled: form.elements.enabled.checked, threshold: Number(form.elements.threshold.value) };
        ask({ title: t('Save the Community Ban List settings?'), text: body.enabled ? t('From now on the ID of each player on the server is sent to communitybanlist.com.') : t('Nothing more is sent, and what came back is forgotten.'),
          fields: confirmField(), ok: t('Save'), run: (v) => change({ op: 'cbl', change: body, confirmPassword: v.confirmPassword }) });
      }
    });
    root.addEventListener('click', guard(async (e) => {
      const b = e.target.closest('button');
      if (!b || b.disabled) return;
      const d = b.dataset;
      if (d.part) {
        part = d.part;
        sideList();
      } else if (d.test) {
        b.disabled = true;
        try {
          await change({ op: `${d.test}Test` });
          toast(d.test === 'cbl' ? t('Community Ban List answered.') : d.test === 'steam' ? t('Steam answered.') : t('Test message sent.'));
        } finally {
          b.disabled = false;
        }
      } else if (d.dropkey !== undefined) {
        ask({ title: t('Delete the Steam key?'), fields: confirmField(), ok: t('Delete'), danger: true, run: (v) => change({ op: 'steam', change: { key: '' }, confirmPassword: v.confirmPassword }) });
      } else if (d.forget !== undefined) {
        ask({ title: t('Delete the webhook address?'), fields: confirmField(), ok: t('Delete'), danger: true, run: (v) => change({ op: 'notify', change: { enabled: false, url: '' }, confirmPassword: v.confirmPassword }) });
      }
    }));
  },
  open: guard(async () => show(await api('/api/integrations'))),
  render() {},
  log() {},
  reload() {},
  reset() { data = null; part = null; }
};
// Author: Miabeyefendi
