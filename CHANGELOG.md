# Changelog

All notable changes to **Squad-AdminPanel** are recorded here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and this project uses
[Semantic Versioning](https://semver.org/spec/v2.0.0.html).

[README](./README.md) · [Tutorial](./docs/SETUP.md)

---

## [1.5.2] - 2026-12-26

Checked with automated tests and real SquadJS 5.0.0 and 4.1.0 against an emulated game, not on a live server.

### Changed

- Smart Map Pool carries the pools of Squad-MapPool 1.1.1: Oskil River (Squad 10.7) is in them, counted as a medium map.
- Works with SquadJS 5.0.0, which needs Node.js 24 or newer.

### Fixed

- SquadJS 5: a player who left is taken off the lists right away, so a team message no longer tries to reach them.
- SquadJS 5: the join log names a player SquadJS has not listed yet.

## [1.5.1] - 2026-12-03

Tried on an empty Squad v10.6.3 server, without players.

### Fixed

- Ban by ID: the game does not ban a player it cannot find. The panel now says so and offers to write the ban into `Bans.cfg` (password asked, a copy of the file is kept). Whether such a line keeps the player out has not been tried with a real player.
- The "Done" message no longer shows after the first step of Ban by ID.

### Changed

- Shared lists and Whitelist say when the game reads a list (at start and at every map load) and that a list whose address cannot be reached counts as empty.

### Found on a real server

- The game reads the published ban list and whitelist from `http://127.0.0.1`.
- `AdminDemoRec` writes `SquadGame/Saved/Demos/<name>.replay`; the recording stops by itself at a map change.

## [1.5.0] - 2026-12-03

Checked with automated tests and real SquadJS against an emulated game and made up server files, not on a live server.

### Added

- Bans & flags > Server bans: the bans in `Bans.cfg`, remove one (a copy is kept), ban by ID.
- Bans & flags > Shared lists: add and remove remote ban lists, and offer your running bans at a secret address (IDs and times only, off by default).
- Server > Whitelist: reserved slots, offered to the game as a list that holds the reserve right only.
- Admin camera use in the admin log.
- Player notes from the game's admin chat (`!note`), a rule that starts off.
- Integrations > Steam: VAC and game ban check with your own Steam Web API key, off by default.
- Rights: remove a ban from Bans.cfg, whitelist, shared lists.

## [1.4.0] - 2026-11-30

Checked with automated tests and real SquadJS against an emulated game, not on a live server.

### Added

- Bans & flags page: each player's state at a glance (a ban that still runs or has ended, the watchlist, counts and the last three reasons) and a watchlist with a mark next to watched names everywhere and a notice when one joins.
- Match history: every finished match with winner, tickets and both teams, and player stats over the stored matches (Records > Player stats and By match).
- Record this match: start and stop a demo recording from the overview, with a REC mark at the top.
- Integrations page with the Community Ban List check, off by default.
- Rights: read match history, watchlist, match recording.

### Changed

- The menu is grouped as Live, Match, Moderation, History, Server, Needs API and Access.
- Discord notices moved from the Server page to Integrations.
- Records shows history only; warnings, kicks and bans per player are on Bans & flags.
- Wide lists have alternating row colours.

## [1.3.0] - 2026-11-28

Checked with automated tests and real SquadJS against an emulated game and a made up `ServerConfig` folder, not on a live server.

### Added

- Smart Map Pool page: the 32 vote pools of Squad-MapPool. The chosen pool is written into `ServerConfig` and replaces the one before it; the seeding list goes on top of any pool; weekly pools can change the week by themselves.
- Restoring your own files, protection of files changed by hand, and a copy of what was there before.
- `serverConfigDir` option and the "Choose the map pool" permission (server owner only until given to an admin).

## [1.2.0] - 2026-11-28

Checked with automated tests and real SquadJS against an emulated game, not on a live match.

### Added

- Kill Feed page: every hit, down and kill with attacker, victim, weapon and damage; numbers per player (hits per down, one hit downs, top hit, most downs within 60 seconds, weapons), this match and the last one, CSV export.
- Quick actions: message the admins, remind squad leaders without the kit and players without a squad, restart the match, open the Kill Feed.

### Changed

- Quick actions are one column under the commanders on the overview; End match is red.
- A teamkill reads "(squad) Name tk (squad) Name" with team colours, wherever it appears.
- Rules and Server show a list on the left and the chosen settings on the right. Server moved under Access.
- Larger map cards in at most five columns and a wider choice panel.
- Smart Shuffle has a slim status bar and larger presets.
- Records and Logs filters fit in one row.

## [1.1.0] - 2026-11-28

Not yet tried on a real game server; the demote, disband and offline ban actions need one with players.

### Added

- Panel languages: English, Turkish, German, Russian and Chinese, picked with a flag at the top right.
- Server page: player limit, public queue limit, server password, automatic announcements and one way Discord notices (off by default).
- "Recently left" list on Players and squads.
- Demote commander and disband squad buttons, with new permissions.

### Security

- The Discord webhook address is stored encrypted, only discord.com addresses are accepted, and no message can ping anyone except one role chosen for admin calls.
- The server password is never stored or logged. It is refused when SquadJS would print RCON commands.
- A ban's private note is kept in its own log field and is never sent to Discord.

## [1.0.0] - 2026-11-27

First release. Not yet tested on a live match with players.

### Added

- Web panel that runs as a SquadJS plugin: overview, scoreboard, players and squads with live chat, map control.
- Warn, kick, ban, move team, remove from squad, and messages to one player, a team, the admins or everyone.
- Smart Shuffle built in, with 11 presets and every setting.
- Server owner, admin, senior mod and junior mod ranks with per account permissions.
- Player records, logs by period with CSV export, deletion with preview and retention limits.
- Automatic rules: teamkills, players without a squad, squad leader without the SL kit, small locked squads, chat filter, name filter.
- Manager for other SquadJS plugins and their settings.
- Own flag drawings and map patterns, with optional own pictures from the data folder: scenery for the running match (`art/screens`), maps from above (`art/maps`) and flags (`art/factions`).
- First sign in with `admin` / `admin`, from the server itself only, with a warning until the password is changed.

### Security

- Salted scrypt password hashes, brute force protection, AES-256-GCM encrypted data, strict Content-Security-Policy, cross-site and host name checks, no-index headers.

[1.5.2]: https://github.com/Miabeyefendi/Squad-AdminPanel/releases/tag/v1.5.2
[1.5.1]: https://github.com/Miabeyefendi/Squad-AdminPanel/releases/tag/v1.5.1
[1.5.0]: https://github.com/Miabeyefendi/Squad-AdminPanel/releases/tag/v1.5.0
[1.4.0]: https://github.com/Miabeyefendi/Squad-AdminPanel/releases/tag/v1.4.0
[1.3.0]: https://github.com/Miabeyefendi/Squad-AdminPanel/releases/tag/v1.3.0
[1.2.0]: https://github.com/Miabeyefendi/Squad-AdminPanel/releases/tag/v1.2.0
[1.1.0]: https://github.com/Miabeyefendi/Squad-AdminPanel/releases/tag/v1.1.0
[1.0.0]: https://github.com/Miabeyefendi/Squad-AdminPanel/releases/tag/v1.0.0
