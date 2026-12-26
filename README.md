<div align="center">

<img src="./assets/banner.png" width="92%" alt="Squad Admin Panel: free and open source web admin panel for Squad servers">

# Squad Admin Panel

**A free, open source Squad admin panel and RCON tool for Squad dedicated servers. It runs as a SquadJS plugin: kick, ban, warn and change the map from your browser instead of typing admin commands, with a live scoreboard, squads and chat, staff permissions, server logs and team balance (Smart Shuffle).**

[![License: AGPL v3](https://img.shields.io/badge/License-AGPL_v3-A78BFA?style=for-the-badge&logo=gnu&logoColor=white)](./LICENSE)
[![Version](https://img.shields.io/github/v/release/Miabeyefendi/Squad-AdminPanel?style=for-the-badge&color=F59E0B&label=version)](https://github.com/Miabeyefendi/Squad-AdminPanel/releases/latest)
[![Platform](https://img.shields.io/badge/SquadJS_plugin-1E293B?style=for-the-badge&logo=nodedotjs&logoColor=white)](#-installation)
[![Status](https://img.shields.io/badge/status-active-22C55E?style=for-the-badge)](#-roadmap)
[![Author](https://img.shields.io/badge/by-Miabeyefendi-0EA5E9?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Miabeyefendi)

**English** · [Türkçe](./README_TR.md) · [Español](./README_ES.md) · [简体中文](./README_ZH.md) · [Русский](./README_RU.md)

[Install](#-installation) · [Features](#-highlights) · [Quick start](#-quick-start) · [Setup guide](./docs/SETUP.md) · [Changelog](./CHANGELOG.md)

<a href="https://github.com/Miabeyefendi/Squad-AdminPanel/releases/latest">
  <img src="./assets/btn-download.svg" height="52" alt="Download the latest release">
</a>
<a href="./docs/SETUP.md">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/btn-tutorial-dark.svg">
    <img src="./assets/btn-tutorial.svg" height="52" alt="Read the tutorial">
  </picture>
</a>

<img src="./screenshots/overview-dark.png" width="92%" alt="Squad Admin Panel overview: current layer, team tickets, players that need an admin, commanders and quick actions">

</div>

> **Not yet tested with players.** Tested with automated tests, with real SquadJS against an emulated game, and over real RCON on an empty Squad v10.6.3 server (an earlier build). Check the first kicks and bans in game.

---

## 🎬 See it in action

<div align="center">
  <img src="./screenshots/demo.gif" width="92%" alt="Animated tour of Squad Admin Panel: overview, scoreboard, kill feed, squads and chat, player card, map control, Smart Shuffle, Smart Map Pool, bans and flags, match history, plugins, staff and records">
  <br/>
  <sub><b>A tour of the panel</b> · fifteen screens, demo data</sub>
</div>

---

## ✨ Highlights

- **Live scoreboard** - both teams side by side: kills, downs, deaths, K/D, revives, teamkills, damage, squad numbers
- **Kill Feed** - who hit, downed and killed whom, with which weapon and damage; per player hits per down, one hit downs, top hit and downs within 60 seconds, for looking into cheaters. The server log has no missed shots, so there is no accuracy figure
- **Quick actions** - one column on the overview, under the commanders: messages, reminders to players without a squad and squad leaders without the kit, next layer, shuffle, restart and end match
- **Players and squads** - squad lists with the live chat next to them, and a private on-screen message to one player
- **Admin actions** - warn, kick, ban (1 hour to permanent), move team, remove from squad, one player or many, always with a confirmation
- **Map control** - pick map, mode, version, factions and unit types, set the next layer or change now
- **Smart Shuffle built in** - team balancing with 11 presets and every setting, applied without a restart
- **Smart Map Pool** - 32 ready vote pools: pick one and the panel writes it into the server's `ServerConfig`, the one before is no longer used, your own files come back with one button; **weekly pools change the week every 7 days by themselves**, on the day and hour you set, and a seeding list goes on top of any pool
- **Staff and permissions** - owner, admin, senior mod and junior mod, with per account ticks checked on the server
- **Player records and logs** - warnings, kicks, bans and notes that survive restarts, plus chat, kill, teamkill, admin and join logs with CSV export
- **Automatic rules** - teamkills, players without a squad, squad leaders without the SL kit, small locked squads, chat and name filters, all off by default
- **SquadJS plugin manager** - switch other plugins on and off and edit their settings from the browser
- **Server page** - player limit, queue limit and server password, and automatic announcements
- **Bans & flags** - where each player stands at a glance: a ban that still runs or has ended, the watchlist with its reason, warning, kick and ban counts and the last three reasons. Watched players carry a mark everywhere and show up on the overview when they join
- **Server bans and shared lists** - the bans in the game server's `Bans.cfg` with a button to remove one (a copy of the file is kept), ban by ID, the ban lists the server reads from elsewhere, and a secret address that offers your running bans to other servers (IDs and times only; off by default)
- **Whitelist** - reserved slots managed in the panel, given to the game through a published list that can never make anyone an admin
- **Admin camera log and in-game notes** - who used the admin camera and for how long; server admins can write `!note name text` in admin chat (off by default)
- **Match history and player stats** - every finished match with its winner, tickets and both teams' numbers; kills, deaths, revives and hours per player over the stored matches
- **Match recording** - start and stop a demo recording of the match from the overview, as evidence against cheaters (Squad 10.6 or later); a REC mark shows while it runs
- **Integrations** - outside services in one place, all off by default and each saying what it sends: one way Discord notices , the [Community Ban List](https://communitybanlist.com/) check and a Steam VAC and game ban check (your own Steam key) for players who join
- **Players who just left** - the last 30 minutes with their teamkills and record, so they can still be banned; demote a commander or disband a squad with a button
- **Five languages** - English, Türkçe, Deutsch, Русский and 中文, picked with a flag at the top right; plugin setting names stay as the plugins write them
- **Self-hosted** - no account, no cloud service, no extra npm packages; encrypted data and brute force protection

---

## 📦 Installation

### Requirements

| | |
|---|---|
| Squad server | A dedicated server with RCON on, or a hosted one reachable by RCON with its logs over FTP or SFTP |
| [SquadJS](https://github.com/Team-Silver-Sphere/SquadJS) | Latest release, tested with 5.0.0 and 4.1.0 |
| Node.js | 24 or newer for SquadJS 5 (26 recommended); SquadJS 4.1.0 runs on 18 or newer. The panel was tested on Node 24 and 26, not on 18 |
| Browser | A current Chrome, Edge or Firefox |

### Built with

![JavaScript](https://img.shields.io/badge/JavaScript-1E293B?style=for-the-badge&logo=javascript&logoColor=A78BFA)
![Node.js](https://img.shields.io/badge/Node.js-1E293B?style=for-the-badge&logo=nodedotjs&logoColor=A78BFA)

### Install

1. Download `Squad-AdminPanel-v1.5.2.zip` from the [releases page](https://github.com/Miabeyefendi/Squad-AdminPanel/releases/latest).
2. Extract `admin-panel.js` and the `admin-panel` folder into `squad-server/plugins/` of SquadJS.
3. Add this line to the `plugins` list in `config.json`:

   ```json
   { "plugin": "AdminPanel", "enabled": true, "port": 8170 }
   ```

4. Restart SquadJS. You should see `Admin panel on http://127.0.0.1:8170`.

First time with SquadJS? The [tutorial](./docs/SETUP.md#-installation) starts from zero, including RCON and SquadJS.

<details>
<summary><b>About the release file</b></summary>

The zip is a plain copy of `src/squadjs/` (tag `v1.5.2`) from this repository with `LICENSE` and `NOTICE` added inside `admin-panel/`. Nothing is compiled, minified or bundled.

`Squad-AdminPanel-v1.5.2.zip` SHA-256:

```
84b881e3b14f6132eef8bec67defe239f76702a1b452c4258b616fd4fd739c19
```

</details>

---

## 🚀 Quick Start

1. **On the machine that runs SquadJS**, open `http://127.0.0.1:8170`.
2. Sign in with `admin` / `admin`. You are in. A warning stays at the top until you set your own password under **My account**.
3. Change it **before** putting any proxy or tunnel in front of the panel. While it is `admin` / `admin`, it works from the server itself only.

For access from your own computer or for several admins, see [remote access](./docs/SETUP.md#remote-access-and-more-admins).

---

## 🖼️ Screenshots

Names and numbers come from the built-in demo. The map and faction pictures in these screenshots are not part of the download: they were added through the panel's picture folder (see [Credits](#-credits)). Without them the panel draws its own.

<table>
<tr>
  <td align="center" width="50%"><img src="./screenshots/killfeed-shooter-dark.png" width="100%" alt="Kill Feed with one player picked: hits per down, one hit downs, weapons and every down with its victim"/><br/><sub><b>Cheater spotting</b> · one attacker's numbers and fights</sub></td>
  <td align="center" width="50%"><img src="./screenshots/killfeed-dark.png" width="100%" alt="Kill Feed: attacker, victim, weapon, damage and number of hits for every down and kill"/><br/><sub><b>Kill Feed</b> · who downed whom, with what</sub></td>
</tr>
<tr>
  <td align="center" width="50%">
    <img src="./screenshots/scoreboard-dark.png" width="100%" alt="Squad scoreboard with both teams side by side, commander strips, squad numbers and match statistics"/><br/>
    <sub><b>Scoreboard</b> · fixed columns, order held while you read</sub>
  </td>
  <td align="center" width="50%">
    <img src="./screenshots/players-and-chat-dark.png" width="100%" alt="Squad lists of both teams next to the live in-game chat"/><br/>
    <sub><b>Players and chat</b> · reply to one player from their line</sub>
  </td>
</tr>
<tr>
  <td align="center" width="50%">
    <img src="./screenshots/map-picker-dark.png" width="100%" alt="Squad map picker with map cards, mode, version and faction choice"/><br/>
    <sub><b>Map control</b> · set next layer or change now</sub>
  </td>
  <td align="center" width="50%">
    <img src="./screenshots/smart-shuffle-dark.png" width="100%" alt="Smart Shuffle team balance controls, switches and presets"/><br/>
    <sub><b>Smart Shuffle</b> · team balance without a restart</sub>
  </td>
</tr>
<tr>
  <td align="center" width="50%">
    <img src="./screenshots/staff-permissions-dark.png" width="100%" alt="Staff page with admin accounts and a permission table"/><br/>
    <sub><b>Staff</b> · what each admin may do</sub>
  </td>
  <td align="center" width="50%">
    <img src="./screenshots/plugins-dark.png" width="100%" alt="SquadJS plugin manager with the plugin list and its settings"/><br/>
    <sub><b>Plugins</b> · settings become form fields</sub>
  </td>
</tr>
<tr>
  <td align="center" width="50%">
    <img src="./screenshots/player-records-dark.png" width="100%" alt="Timeline of warnings, kicks, bans and notes on players"/><br/>
    <sub><b>Records</b> · every warning, kick, ban and note</sub>
  </td>
  <td align="center" width="50%">
    <img src="./screenshots/automatic-rules-dark.png" width="100%" alt="Automatic server rules with plain language summaries"/><br/>
    <sub><b>Rules</b> · each says what it will do</sub>
  </td>
</tr>
<tr>
  <td align="center" width="50%"><img src="./screenshots/player-card-dark.png" width="100%" alt="Player card with match numbers, warning history, notes and the kick and ban buttons"/><br/><sub><b>Player card</b> · history, notes, actions</sub></td>
  <td align="center" width="50%"><img src="./screenshots/overview-light.png" width="100%" alt="Overview page in the light theme"/><br/><sub><b>Light theme</b> · follows your system</sub></td>
</tr>
<tr>
  <td align="center" width="50%"><img src="./screenshots/logs-dark.png" width="100%" alt="Server logs: kills with weapon, filtered by period, with CSV export"/><br/><sub><b>Logs</b> · any period, CSV export</sub></td>
  <td align="center" width="50%"><img src="./screenshots/delete-records-dark.png" width="100%" alt="Deleting records: warning banner and a preview of what would be removed"/><br/><sub><b>Safe deleting</b> · preview before anything goes</sub></td>
</tr>
<tr>
  <td align="center" width="50%"><img src="./screenshots/smart-shuffle-settings-dark.png" width="100%" alt="Smart Shuffle settings grouped by topic"/><br/><sub><b>Shuffle settings</b> · one group at a time</sub></td>
  <td align="center" width="50%"><img src="./screenshots/ranks-dark.png" width="100%" alt="Default permissions of admin, senior mod and junior mod side by side"/><br/><sub><b>Ranks</b> · defaults side by side</sub></td>
</tr>
<tr>
  <td align="center" width="50%"><img src="./screenshots/killfeed-players-dark.png" width="100%" alt="Kill Feed player table sorted by one hit downs"/><br/><sub><b>Shooters</b> · sort by any number</sub></td>
  <td align="center" width="50%"><img src="./screenshots/server-dark.png" width="100%" alt="Server page with the list of settings on the left and the chosen one on the right"/><br/><sub><b>Server</b> · limits, password, announcements</sub></td>
</tr>
<tr>
  <td align="center" width="50%"><img src="./screenshots/phone-overview-dark.png" width="55%" alt="The overview page on a phone"/><br/><sub><b>On a phone</b> · overview</sub></td>
  <td align="center" width="50%"><img src="./screenshots/phone-players-dark.png" width="55%" alt="Squad lists on a phone"/><br/><sub><b>On a phone</b> · squads</sub></td>
</tr>
<tr>
  <td align="center" width="50%"><img src="./screenshots/mappool-dark.png" width="100%" alt="Smart Map Pool: the list of vote pools next to the pool in use with its simulation numbers and layers"/><br/><sub><b>Smart Map Pool</b> · one pool in use, your files remembered</sub></td>
  <td align="center" width="50%"><img src="./screenshots/mappool-weekly-dark.png" width="100%" alt="A weekly pool in use: week 1 of 4, the next change date and the switch for changing every 7 days"/><br/><sub><b>Weekly pools</b> · the week changes by itself</sub></td>
</tr>
<tr>
  <td align="center" width="50%"><img src="./screenshots/bans-flags-dark.png" width="100%" alt="Bans and flags: each player with a ban, the watchlist reason, counts and the last three reasons"/><br/><sub><b>Bans &amp; flags</b> · where each player stands</sub></td>
  <td align="center" width="50%"><img src="./screenshots/match-history-dark.png" width="100%" alt="Match history: finished matches with winner and tickets, one opened with both teams"/><br/><sub><b>Match history</b> · every finished match</sub></td>
</tr>
<tr>
  <td align="center" colspan="2"><img src="./screenshots/server-bans-dark.png" width="100%" alt="The bans in Bans.cfg with their end time and a button to remove one"/><br/><sub><b>Server bans</b> · Bans.cfg in the browser</sub></td>
</tr>
</table>

---

## ⚙️ Configuration

Panel settings go on the `AdminPanel` line of SquadJS `config.json`. **Put no passwords there:** SquadJS sends plugin options to its own ping service.

| Key | Default | What it does |
|---|---|---|
| `port` | `8170` | Port of the panel |
| `host` | `127.0.0.1` | Keep it; use a proxy or tunnel for remote access |
| `allowedHosts` | `[]` | Extra host names the panel answers to |
| `secureCookie`, `trustProxy` | `false` | Turn on behind an HTTPS reverse proxy on the same machine |
| `retentionDays` | `90` | Days logs are kept, 0 keeps them for ever |
| `serverConfigDir` | empty | The game server's `ServerConfig` folder, for Smart Map Pool. Empty: found next to the game log when SquadJS reads it on this machine |
| `dataDir` | `./admin-panel-data` | Accounts, records, rules and logs, encrypted |

Every key is in the [tutorial](./docs/SETUP.md#️-configuration-reference).

---

## 📖 Documentation

- [**Squad admin commands**](./docs/ADMIN_COMMANDS.md) - kick, ban, warn, change map, Admins.cfg and admin camera controls ([Türkçe](./docs/ADMIN_KOMUTLARI_TR.md))
- [**Setup guide**](./docs/SETUP.md) - installation from zero, every page, every setting, troubleshooting ([Türkçe](./docs/KURULUM_TR.md))
- [**Changelog**](./CHANGELOG.md) - what changed in each release
- [**Contributing**](./CONTRIBUTING.md) - how to send a change
- [**Security**](./SECURITY.md) - how to report a vulnerability privately

For developers: `npm test` runs the unit and HTTP tests against a fake server, `npm run demo` starts the panel on a fake server at `http://127.0.0.1:8171`, and `SQUADJS_DIR=<SquadJS folder> node tests/integration/emulate-game.mjs` runs real SquadJS against an emulated game.

---

## 🧭 Roadmap

- [ ] Testing on a live match with players
- [ ] Easier remote access and a setup code instead of the first `admin` account
- [ ] Limits on how many kicks and bans one account can do in a short time

Nothing here is a promise. This is a personal project and the list moves when my priorities move.

---

## ❓ FAQ

<details>
<summary><b>Can I run Squad admin commands from a browser?</b></summary>

Yes, the daily ones: kick, ban, warn, broadcast, move team, remove from squad, change layer, set next layer, end and restart match. See the [Squad admin commands reference](./docs/ADMIN_COMMANDS.md) for which button sends which command.

</details>

<details>
<summary><b>Do I need BattleMetrics or another RCON service?</b></summary>

No. The panel runs on your own server and talks to the game through SquadJS. It is not a copy of any paid service. It can check joining players against the public [Community Ban List](https://communitybanlist.com/) and Steam, and it can offer your running bans to other servers you give the address to. All of that is off by default.

</details>

<details>
<summary><b>Does it edit Admins.cfg or give an admin camera?</b></summary>

No. Panel accounts and permissions are separate from `Admins.cfg`, and the admin camera is part of the game. The [commands reference](./docs/ADMIN_COMMANDS.md#adminscfg-how-to-add-an-admin) explains both.

</details>

<details>
<summary><b>Is it really free?</b></summary>

Yes. It is open source under the AGPL-3.0, with no paid tier and no account.

</details>

<details>
<summary><b>Why is there no score or ping on the scoreboard?</b></summary>

Squad sends neither over RCON nor writes them to the server log. The other numbers are counted from the log while the panel runs.

</details>

<details>
<summary><b>How does it know who the commander is?</b></summary>

The player list has no commander field. The panel takes the leader of the squad named "Command Squad". Anyone can use that name; with two on one team the lower squad number counts and the panel warns you. Not yet confirmed on a live match.

</details>

<details>
<summary><b>Can a weekly map pool change by itself?</b></summary>

Yes. Pick a weekly pool in **Smart Map Pool**: **Change the week by itself, every 7 days** is already on. Set **Next change** to a quiet hour, for example Monday 05:00, and press **Save**. From then on the panel writes the next week's list every 7 days and starts again after the last week. You do not have to touch any file.

- SquadJS has to be running; the panel does not need to be open in a browser. After being off, it catches up to the right week.
- If one of the files or lines it wrote is edited by hand, it does not write over it: the weekly change stops and the page says so.
- It is not verified whether Squad reads the new files while the server runs. If it needs a restart and your server already restarts every day, set the change shortly before that time. The panel does not restart the game server.

</details>

<details>
<summary><b>What is still untested?</b></summary>

Warn, kick, ban, move team and remove from squad have not run against a real player. Disbanding a squad (locked squad rule) has not run on a real server. Damage numbers have not been checked against a real match log. New in 1.1.0 and not yet run on a real game server: demoting a commander, disbanding a squad by button, banning a player who left, the player and queue limits and the server password. No message has been sent to a real Discord channel. New in 1.2.0: the Kill Feed has only seen an emulated game log, so weapon names and its numbers still have to be compared with a real match; the two reminder buttons have not reached real players. New in 1.3.0: Smart Map Pool has written to a made up `ServerConfig` folder only. It has not been checked whether Squad reads the new files while the server runs or only after a restart. New in 1.4.0: match history has not seen a real round end, and the Community Ban List check has only answered made up questions. New in 1.5.0: on an empty v10.6.3 server the game read the published ban list and whitelist (at start and at every map load; a list whose address cannot be reached counts as empty), and the recording commands worked. Not tried with players: whether a listed player is kept out, whether a line removed from or written into `Bans.cfg` applies without a restart, in-game notes and the admin camera log. The Steam check has not run with a real key.

</details>

---

## 🤝 Contributing

Contributions are welcome. Read [CONTRIBUTING.md](./CONTRIBUTING.md) and [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md) first. By contributing you agree to license your work under the AGPL-3.0.

<div align="center">
<a href="https://github.com/Miabeyefendi/Squad-AdminPanel/issues/new?template=bug_report.yml">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/btn-report-bug-dark.svg">
    <img src="./assets/btn-report-bug.svg" height="52" alt="Report a bug">
  </picture>
</a>
<a href="https://github.com/Miabeyefendi/Squad-AdminPanel/stargazers">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/btn-star-dark.svg">
    <img src="./assets/btn-star.svg" height="52" alt="Star this repository">
  </picture>
</a>
</div>

---

## 🙏 Credits

- [**SquadJS**](https://github.com/Team-Silver-Sphere/SquadJS) by Team Silver Sphere (Boost Software License) - the framework this plugin runs in; it provides RCON, log reading and the layer list.
- [**Squad-MapPool**](https://github.com/Miabeyefendi/Squad-MapPool) - my vote pool package; its pools and simulation numbers are included in `admin-panel/map-pool/`.
- [**Smart Shuffle**](https://github.com/Miabeyefendi/Squad-SmartShuffle) - my team balance plugin, included in `admin-panel/smart-shuffle/` with its own [LICENSE](./src/squadjs/admin-panel/smart-shuffle/LICENSE) and [NOTICE](./src/squadjs/admin-panel/smart-shuffle/NOTICE).
- Pictures seen in the screenshots: map images from the [Squad Wiki Pipeline](https://github.com/Squad-Wiki/squad-wiki-pipeline-map-data) (CC BY-SA 4.0, resized), faction flags from [SquadCalc](https://github.com/sh4rkman/SquadCalc). Squad game content belongs to Offworld Industries. Scenery pictures of the running match and the top-down maps of Black Coast, Harju, Pacific Proving Grounds and Sanxian: [Squad Wiki](https://squad.fandom.com/wiki/Maps) (resized, some cut to 16:9).

---

## 🛡️ Security

- Passwords are stored only as salted scrypt hashes; wrong tries are blocked with a growing wait.
- Accounts, records, rules and logs are encrypted with AES-256-GCM. The key is `secret.key` in the data folder, or the `SA_DATA_KEY` environment variable.
- Strict Content-Security-Policy, cross-site requests refused, host name checked, every value checked before it reaches RCON or `config.json`.
- Search engines and known scanners get `noindex` or 403. This does not hide an open port: keep the panel on `127.0.0.1` behind a VPN, SSH tunnel or HTTPS proxy.
- **Limit to know:** whoever can read and change files on your server can take over the panel. Protect the server login, and never hand it to moderators.

Found a vulnerability? Do not open a public issue. Follow [SECURITY.md](./SECURITY.md).

---

## 📜 License

This project is licensed under the **GNU Affero General Public License v3.0 (AGPL-3.0)**, together with the supplemental terms in the [NOTICE](./NOTICE) file. In short:

- You may use, study, modify, redistribute and even make money with this software for free, **as long as** you keep the complete source code available under the AGPL-3.0, including for any hosted, SaaS or network use (AGPL Section 13), and you preserve the author attribution below.
- To use this work in a closed-source or proprietary product, or to run it as a closed SaaS, you need a **separate written commercial license**, which may include a royalty or revenue share. See [NOTICE](./NOTICE), Section 8, and contact me.

### Attribution (required)

Per AGPL-3.0 Section 7(b), the following attribution must be preserved, visibly and unmodified, in any copy, fork or deployment of this project:

> **Miabeyefendi (Mustafa Ihsan Albayrak)** - https://github.com/Miabeyefendi

### Disclaimer

This software is provided "as is", without warranty of any kind. You run it entirely at your own risk and are solely responsible for your own use, including compliance with the terms of service of any third-party platform it interacts with. This is an unofficial tool, not affiliated with or endorsed by Offworld Industries or the SquadJS authors; their names and trademarks belong to their respective owners. The author accepts no liability for account bans, data loss or any other damages, to the maximum extent permitted by applicable law. Full terms are in the [LICENSE](./LICENSE) and [NOTICE](./NOTICE) files.

---

## 📬 Contact

- GitHub: [@miabeyefendi](https://github.com/Miabeyefendi)
- For commercial licensing or revenue-sharing enquiries, reach me through my GitHub profile.

<div align="center">
<br/>
<img src="./assets/divider.svg" width="100%" height="3" alt="">
<br/>
<sub>Built by <b><a href="https://github.com/Miabeyefendi">Miabeyefendi</a></b></sub>
</div>
