<div align="center">

<img src="./assets/banner.png" width="92%" alt="Squad Admin Panel: free and open source web admin panel for Squad servers">

# Squad Admin Panel

**面向 Squad(战术小队)专用服务器的免费开源管理面板与 RCON 工具。以 SquadJS 插件运行:无需输入管理员指令,在浏览器中踢出、封禁、警告和切换地图,并提供实时记分板、小队与聊天、管理员权限、服务器日志和队伍平衡(Smart Shuffle)。**

[![License: AGPL v3](https://img.shields.io/badge/License-AGPL_v3-A78BFA?style=for-the-badge&logo=gnu&logoColor=white)](./LICENSE)
[![Version](https://img.shields.io/github/v/release/Miabeyefendi/Squad-AdminPanel?style=for-the-badge&color=F59E0B&label=version)](https://github.com/Miabeyefendi/Squad-AdminPanel/releases/latest)
[![Platform](https://img.shields.io/badge/SquadJS_plugin-1E293B?style=for-the-badge&logo=nodedotjs&logoColor=white)](#-安装)
[![Status](https://img.shields.io/badge/status-active-22C55E?style=for-the-badge)](#-路线图)
[![Author](https://img.shields.io/badge/by-Miabeyefendi-0EA5E9?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Miabeyefendi)

[English](./README.md) · [Türkçe](./README_TR.md) · [Español](./README_ES.md) · **简体中文** · [Русский](./README_RU.md)

[安装](#-安装) · [功能](#-功能亮点) · [快速开始](#-快速开始) · [教程(英文)](./docs/SETUP.md) · [更新日志](./CHANGELOG.md)

<a href="https://github.com/Miabeyefendi/Squad-AdminPanel/releases/latest">
  <img src="./assets/btn-download.svg" height="52" alt="下载最新版本">
</a>
<a href="./docs/SETUP.md">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/btn-tutorial-dark.svg">
    <img src="./assets/btn-tutorial.svg" height="52" alt="阅读安装指南">
  </picture>
</a>

<img src="./screenshots/overview-dark.png" width="92%" alt="面板总览:当前地图、双方兵力、需要管理员处理的玩家和指挥官">

</div>

> **尚未在有玩家的实际对局中测试。** 已通过自动化测试、真实 SquadJS 对模拟游戏的测试,以及在空的 Squad v10.6.3 服务器上通过真实 RCON 的测试(较早版本)。

---

## 🎬 实际演示

<div align="center">
  <img src="./screenshots/demo.gif" width="92%" alt="Squad Admin Panel 动态导览:总览、记分板、击杀记录、小队与聊天、玩家卡片、地图控制、Smart Shuffle、Smart Map Pool、封禁与标记、对局历史、插件、权限和记录">
  <br/>
  <sub><b>面板导览</b> · 十五个页面,演示数据</sub>
</div>

---

## ✨ 功能亮点

- **实时记分板** - 两队并排:击杀、击倒、死亡、K/D、复活、误杀、伤害、小队编号
- **Kill Feed** - 谁用什么武器、造成多少伤害击中、击倒、击杀了谁;按玩家统计击倒所需命中数、一击击倒、最高单发伤害和 60 秒内击倒数,用于排查外挂。服务器日志不记录未命中的子弹,因此没有命中率
- **快捷操作** - 总览页指挥官下方一列完成:发消息、提醒未加入小队的玩家和未用队长装备的队长、设置下一图层、打乱队伍、重开和结束对局
- **玩家与小队** - 小队列表旁显示实时聊天,可向单个玩家发送屏幕私信
- **管理操作** - 警告、踢出、封禁、换队、移出小队,每次操作都需确认
- **地图控制** - 选择地图、模式、版本、阵营和部队类型,设为下一局或立即切换
- **内置 Smart Shuffle** - 11 个预设的队伍平衡,无需重启即可生效
- **Smart Map Pool** - 32 个现成的投票地图池:选一个,面板写入服务器的 `ServerConfig`,上一个随即停用,一键恢复你自己的文件;**每周地图池每 7 天自动换周**,日期和时间由你设定,暖服列表可叠加在任意地图池上
- **权限管理** - 服主、管理员、高级协管、初级协管,权限在服务器端校验
- **记录与日志** - 警告、踢出、封禁和备注在重启后保留,支持导出 CSV
- **自动规则** - 默认全部关闭
- **SquadJS 插件管理** - 在浏览器中启用和设置其他插件
- **服务器页面** - 人数上限、排队上限和服务器密码,以及自动公告
- **封禁与标记** - 一眼看清每位玩家的状态:生效中或已结束的封禁、带原因的关注名单、警告、踢出和封禁次数以及最近三条原因。被关注的玩家在各处都有标记,进服时会出现在总览上
- **服务器封禁与共享名单** - 查看游戏服务器 `Bans.cfg` 中的封禁并一键解除(保留文件副本),按 ID 封禁,管理服务器读取的外部名单,并可通过密钥地址向其他服务器提供生效中的封禁(只含 ID 和时间;默认关闭)
- **白名单** - 在面板中管理预留位,通过发布的名单交给游戏,该名单无法授予任何人管理员权限
- **管理员视角记录与游戏内备注** - 谁用了管理员视角、用了多久;服务器管理员可在管理员聊天中输入 `!note 名字 内容`(默认关闭)
- **对局历史与玩家统计** - 每局结束后的胜方、票数和双方数据;按已保存对局统计每位玩家的击杀、死亡、救助和时长
- **对局录制** - 在总览上开始和停止本局的录像,作为外挂证据(需 Squad 10.6 或更新);录制时显示 REC 标记
- **集成** - 外部服务集中在一处,默认全部关闭,并说明会发送什么:单向 Discord 通知,、对进服玩家的 [Community Ban List](https://communitybanlist.com/) 检查和 Steam VAC/游戏封禁检查(使用你自己的 Steam 密钥)
- **刚离开的玩家** - 列出最近 30 分钟离开者及其误杀和记录,仍可封禁;一键撤销指挥官或解散小队
- **五种界面语言** - English、Türkçe、Deutsch、Русский 和中文,点右上角旗帜切换;插件设置名称保持插件原文
- **自行托管** - 无需账号和云服务,无额外 npm 依赖,数据加密

---

## 📦 安装

### 环境要求

| | |
|---|---|
| Squad 服务器 | 开启 RCON 的专用服务器,或可通过 RCON 访问并经 FTP/SFTP 读取日志的托管服务器 |
| [SquadJS](https://github.com/Team-Silver-Sphere/SquadJS) | 最新版本,使用 5.0.0 和 4.1.0 测试 |
| Node.js | SquadJS 5 需要 24 或更高版本(推荐 26);SquadJS 4.1.0 可在 18 或更高版本上运行。面板在 Node 24 和 26 上测试过,未在 18 上测试 |
| 浏览器 | 新版 Chrome、Edge 或 Firefox |

### 技术栈

![JavaScript](https://img.shields.io/badge/JavaScript-1E293B?style=for-the-badge&logo=javascript&logoColor=A78BFA)
![Node.js](https://img.shields.io/badge/Node.js-1E293B?style=for-the-badge&logo=nodedotjs&logoColor=A78BFA)

### 安装步骤

1. 从[发布页面](https://github.com/Miabeyefendi/Squad-AdminPanel/releases/latest)下载 `Squad-AdminPanel-v1.5.2.zip`。
2. 将 `admin-panel.js` 和 `admin-panel` 文件夹解压到 SquadJS 的 `squad-server/plugins/`。
3. 在 `config.json` 的 `plugins` 列表中添加:

   ```json
   { "plugin": "AdminPanel", "enabled": true, "port": 8170 }
   ```

4. 重启 SquadJS,应显示 `Admin panel on http://127.0.0.1:8170`。

<details>
<summary><b>关于发布文件</b></summary>

压缩包是本仓库 `src/squadjs/` (tag `v1.5.2`) 的原样副本,并在 `admin-panel/` 中加入了 `LICENSE` 和 `NOTICE`。没有编译、压缩或打包。

`Squad-AdminPanel-v1.5.2.zip` 的 SHA-256:

```
84b881e3b14f6132eef8bec67defe239f76702a1b452c4258b616fd4fd739c19
```

</details>

---

## 🚀 快速开始

1. **在运行 SquadJS 的机器上**打开 `http://127.0.0.1:8170`。
2. 使用 `admin` / `admin` 登录即可进入面板。在 **My account** 中设置自己的密码之前,顶部会一直显示警告。
3. 请在面板前配置任何代理或隧道**之前**完成此步骤。

远程访问请参阅[教程](./docs/SETUP.md#remote-access-and-more-admins)。

---

## 🖼️ 截图

名称和数据来自演示模式。截图中的地图和阵营图片不包含在下载文件中,而是放入面板的图片文件夹后显示的(见"致谢")。没有这些图片时,面板使用自己绘制的图案。

<table>
<tr>
  <td align="center" width="50%"><img src="./screenshots/killfeed-shooter-dark.png" width="100%" alt="选中单个玩家的 Kill Feed:击倒所需命中数、一击击倒、武器和每次击倒"/><br/><sub><b>排查外挂</b> · 单个玩家的数据和交战</sub></td>
  <td align="center" width="50%"><img src="./screenshots/killfeed-dark.png" width="100%" alt="Kill Feed:每次击倒和击杀的攻击者、目标、武器、伤害和命中数"/><br/><sub><b>Kill Feed</b> · 谁用什么击倒了谁</sub></td>
</tr>
<tr>
  <td align="center" width="50%">
    <img src="./screenshots/scoreboard-dark.png" width="100%" alt="Squad scoreboard with both teams side by side, commander strips, squad numbers and match statistics"/><br/>
    <sub><b>记分板</b> · 固定列宽</sub>
  </td>
  <td align="center" width="50%">
    <img src="./screenshots/players-and-chat-dark.png" width="100%" alt="Squad lists of both teams next to the live in-game chat"/><br/>
    <sub><b>玩家与聊天</b> · 回复单个玩家</sub>
  </td>
</tr>
<tr>
  <td align="center" width="50%">
    <img src="./screenshots/map-picker-dark.png" width="100%" alt="Squad map picker with map cards, mode, version and faction choice"/><br/>
    <sub><b>地图控制</b> · 下一局或立即</sub>
  </td>
  <td align="center" width="50%">
    <img src="./screenshots/smart-shuffle-dark.png" width="100%" alt="Smart Shuffle team balance controls, switches and presets"/><br/>
    <sub><b>Smart Shuffle</b> · 无需重启的平衡</sub>
  </td>
</tr>
<tr>
  <td align="center" width="50%">
    <img src="./screenshots/staff-permissions-dark.png" width="100%" alt="Staff page with admin accounts and a permission table"/><br/>
    <sub><b>权限</b> · 每个管理员能做什么</sub>
  </td>
  <td align="center" width="50%">
    <img src="./screenshots/plugins-dark.png" width="100%" alt="SquadJS plugin manager with the plugin list and its settings"/><br/>
    <sub><b>插件</b> · 设置变成表单</sub>
  </td>
</tr>
<tr>
  <td align="center" width="50%">
    <img src="./screenshots/player-records-dark.png" width="100%" alt="Timeline of warnings, kicks, bans and notes on players"/><br/>
    <sub><b>记录</b> · 全部警告、踢出、封禁和备注</sub>
  </td>
  <td align="center" width="50%">
    <img src="./screenshots/automatic-rules-dark.png" width="100%" alt="Automatic server rules with plain language summaries"/><br/>
    <sub><b>规则</b> · 每条都说明会做什么</sub>
  </td>
</tr>
<tr>
  <td align="center" width="50%"><img src="./screenshots/player-card-dark.png" width="100%" alt="Player card with match numbers, warning history, notes and the kick and ban buttons"/><br/><sub><b>玩家卡片</b> · 历史、备注、操作</sub></td>
  <td align="center" width="50%"><img src="./screenshots/overview-light.png" width="100%" alt="Overview page in the light theme"/><br/><sub><b>浅色主题</b> · 跟随系统</sub></td>
</tr>
<tr>
  <td align="center" width="50%"><img src="./screenshots/logs-dark.png" width="100%" alt="Server logs: kills with weapon, filtered by period, with CSV export"/><br/><sub><b>日志</b> · 任意时段,CSV 导出</sub></td>
  <td align="center" width="50%"><img src="./screenshots/delete-records-dark.png" width="100%" alt="Deleting records: warning banner and a preview of what would be removed"/><br/><sub><b>安全删除</b> · 先预览</sub></td>
</tr>
<tr>
  <td align="center" width="50%"><img src="./screenshots/smart-shuffle-settings-dark.png" width="100%" alt="Smart Shuffle settings grouped by topic"/><br/><sub><b>Shuffle 设置</b> · 分组显示</sub></td>
  <td align="center" width="50%"><img src="./screenshots/ranks-dark.png" width="100%" alt="Default permissions of admin, senior mod and junior mod side by side"/><br/><sub><b>等级</b> · 默认权限并排</sub></td>
</tr>
<tr>
  <td align="center" width="50%"><img src="./screenshots/killfeed-players-dark.png" width="100%" alt="按一击击倒排序的 Kill Feed 玩家表"/><br/><sub><b>射手排行</b> · 可按任意数据排序</sub></td>
  <td align="center" width="50%"><img src="./screenshots/server-dark.png" width="100%" alt="服务器页面:左侧设置列表,右侧所选设置"/><br/><sub><b>服务器</b> · 上限、密码、公告</sub></td>
</tr>
<tr>
  <td align="center" width="50%"><img src="./screenshots/phone-overview-dark.png" width="55%" alt="The overview page on a phone"/><br/><sub><b>手机端</b> · 总览</sub></td>
  <td align="center" width="50%"><img src="./screenshots/phone-players-dark.png" width="55%" alt="Squad lists on a phone"/><br/><sub><b>手机端</b> · 小队</sub></td>
</tr>
<tr>
  <td align="center" width="50%"><img src="./screenshots/mappool-dark.png" width="100%" alt="Smart Map Pool:左侧地图池列表,右侧当前地图池的模拟数据和图层"/><br/><sub><b>Smart Map Pool</b> · 同时只用一个,保留原文件</sub></td>
  <td align="center" width="50%"><img src="./screenshots/mappool-weekly-dark.png" width="100%" alt="使用中的每周地图池:第 1 周(共 4 周)、下次更换时间和每 7 天自动更换的开关"/><br/><sub><b>每周地图池</b> · 周次自动更换</sub></td>
</tr>
<tr>
  <td align="center" width="50%"><img src="./screenshots/bans-flags-dark.png" width="100%" alt="封禁与标记:每位玩家的封禁、关注原因、次数和最近三条原因"/><br/><sub><b>封禁与标记</b> · 每位玩家的状态</sub></td>
  <td align="center" width="50%"><img src="./screenshots/match-history-dark.png" width="100%" alt="对局历史:带胜方和票数的已结束对局,其中一局展开显示双方"/><br/><sub><b>对局历史</b> · 每一局已结束的对局</sub></td>
</tr>
<tr>
  <td align="center" colspan="2"><img src="./screenshots/server-bans-dark.png" width="100%" alt="Bans.cfg 中的封禁、到期时间和解除按钮"/><br/><sub><b>服务器封禁</b> · 在浏览器中管理 Bans.cfg</sub></td>
</tr>
</table>

---

## ⚙️ 配置

面板设置写在 `config.json` 的 `AdminPanel` 一行。**不要在其中填写密码:**SquadJS 会把插件选项发送到它自己的服务。全部选项见[教程](./docs/SETUP.md#️-configuration-reference)。

| 键 | 默认值 | 作用 |
|---|---|---|
| `port` | `8170` | 面板端口 |
| `host` | `127.0.0.1` | 请勿修改;远程访问用代理或隧道 |
| `allowedHosts` | `[]` | 面板额外响应的主机名 |
| `secureCookie`, `trustProxy` | `false` | 在本机 HTTPS 反向代理后开启 |
| `retentionDays` | `90` | 日志保留天数,0 为永久 |
| `serverConfigDir` | 空 | Smart Map Pool 使用的游戏服务器 `ServerConfig` 文件夹。留空时,若 SquadJS 在本机读取日志,则从日志旁查找 |
| `dataDir` | `./admin-panel-data` | 账号、记录、规则和日志(加密) |

---

## 📖 文档

- [**Squad 管理员指令**](./docs/ADMIN_COMMANDS.md)(英文)
- [**教程**](./docs/SETUP.md)(英文)
- [**更新日志**](./CHANGELOG.md)
- [**参与贡献**](./CONTRIBUTING.md)
- [**安全**](./SECURITY.md)

---

## 🧭 路线图

- [ ] 在有玩家的实际对局中测试
- [ ] 更简单的远程访问,用安装码代替初始 `admin` 账号
- [ ] 限制单个账号短时间内的踢出和封禁次数

以上均不构成承诺。

---

## ❓ 常见问题

<details>
<summary><b>可以在浏览器中使用 Squad 管理员指令吗?</b></summary>

常用的可以:踢出、封禁、警告、公告、换队、移出小队、切换地图、设置下一局、结束和重开对局。见[管理员指令参考](./docs/ADMIN_COMMANDS.md)(英文)。

</details>

<details>
<summary><b>需要 BattleMetrics 或其他 RCON 服务吗?</b></summary>

不需要。面板运行在你自己的服务器上,通过 SquadJS 与游戏通信,不是任何付费服务的复制品。它可以用公开的 [Community Ban List](https://communitybanlist.com/) 和 Steam 检查进服玩家,也可以把生效中的封禁提供给你给出地址的其他服务器。以上默认全部关闭。

</details>

<details>
<summary><b>它会修改 Admins.cfg 或提供管理员视角吗?</b></summary>

不会。面板账号与 `Admins.cfg` 相互独立,管理员视角是游戏自带功能。两者见[指令参考](./docs/ADMIN_COMMANDS.md#adminscfg-how-to-add-an-admin)。

</details>

<details>
<summary><b>真的免费吗?</b></summary>

是的,以 AGPL-3.0 开源。

</details>

<details>
<summary><b>为什么没有分数和延迟?</b></summary>

Squad 既不通过 RCON 发送,也不写入服务器日志。

</details>

<details>
<summary><b>如何识别指挥官?</b></summary>

玩家列表中没有指挥官字段。面板把名为 "Command Squad" 的小队队长视为指挥官。任何人都能用这个名字;同一队出现两个时,以编号较小者为准并给出提示。尚未在实际对局中确认。

</details>

<details>
<summary><b>每周地图池能自动更换吗?</b></summary>

可以。在 **Smart Map Pool** 页面选一个每周地图池:**Change the week by itself, every 7 days** 默认已开启。在 **Next change** 中填一个空闲时段,例如周一 05:00,然后点 **Save**。之后面板每 7 天写入下一周的列表,最后一周之后从头开始。你无需手动改任何文件。

- SquadJS 需要保持运行;不需要在浏览器中打开面板。如果中途停机,启动后会跳到正确的周次。
- 如果它写入的文件或行被手动修改,它不会覆盖:每周更换会停止,页面会给出提示。
- 尚未确认 Squad 是否在运行中读取新文件。如果需要重启,而你的服务器本来每天都会重启,请把更换时间设在重启之前不久。面板不会重启游戏服务器。

</details>

<details>
<summary><b>哪些内容尚未测试?</b></summary>

针对真实玩家的操作、解散小队,以及实际对局中的伤害数值。 1.1.0 新增且尚未在真实游戏服务器上测试:撤销指挥官、按钮解散小队、封禁已离开的玩家、人数与排队上限、服务器密码。也尚未向真实的 Discord 频道发送过消息。1.2.0 新增:Kill Feed 只读取过模拟的游戏日志,武器名称和统计数字尚未与真实对局对照;两个提醒按钮尚未发给过真实玩家。1.3.0 新增:Smart Map Pool 只写入过模拟的 `ServerConfig` 文件夹。尚未确认 Squad 是在运行中读取新文件,还是重启后才读取。1.4.0 新增:对局历史尚未经历真实的回合结束,Community Ban List 检查只回答过模拟请求。1.5.0 新增:在无玩家的 v10.6.3 服务器上,游戏读取了发布的封禁名单和白名单(启动时和每次加载地图时;地址无法访问的名单视为空),录制指令可用。尚未用玩家测试:名单中的玩家是否真的被拒之门外,从 `Bans.cfg` 删除或写入的行是否无需重启就生效,游戏内备注和管理员视角日志。Steam 检查尚未用真实密钥运行。

</details>

---

## 🤝 参与贡献

请先阅读 [CONTRIBUTING.md](./CONTRIBUTING.md) 和 [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md)。

<div align="center">
<a href="https://github.com/Miabeyefendi/Squad-AdminPanel/issues/new?template=bug_report.yml">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/btn-report-bug-dark.svg">
    <img src="./assets/btn-report-bug.svg" height="52" alt="报告错误">
  </picture>
</a>
<a href="https://github.com/Miabeyefendi/Squad-AdminPanel/stargazers">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/btn-star-dark.svg">
    <img src="./assets/btn-star.svg" height="52" alt="给仓库点星">
  </picture>
</a>
</div>

---

## 🙏 致谢

- Team Silver Sphere 的 [**SquadJS**](https://github.com/Team-Silver-Sphere/SquadJS)(Boost Software License),本插件运行的框架。
- [**Squad-MapPool**](https://github.com/Miabeyefendi/Squad-MapPool) - 我的投票地图池包,其地图池和模拟数据包含在 `admin-panel/map-pool/` 中。
- [**Smart Shuffle**](https://github.com/Miabeyefendi/Squad-SmartShuffle),我的队伍平衡插件,附带其 LICENSE 和 NOTICE。
- 截图中的图片:地图来自 [Squad Wiki Pipeline](https://github.com/Squad-Wiki/squad-wiki-pipeline-map-data)(CC BY-SA 4.0,已缩小),阵营旗帜来自 [SquadCalc](https://github.com/sh4rkman/SquadCalc)。Squad 游戏内容归 Offworld Industries 所有。 当前对局的场景图,以及 Black Coast、Harju、Pacific Proving Grounds 和 Sanxian 的俯视地图:[Squad Wiki](https://squad.fandom.com/wiki/Maps)(已缩小,部分裁剪为 16:9)。

---

## 🛡️ 安全

- 密码仅以加盐 scrypt 哈希保存,错误尝试会被限制。
- 数据使用 AES-256-GCM 加密。
- **需要注意:**任何能读写服务器文件的人都可以接管面板。请勿把服务器登录信息交给协管。

发现漏洞请按 [SECURITY.md](./SECURITY.md) 私下报告。

---

## 📜 许可证

**GNU AGPL-3.0**,并附加 [NOTICE](./NOTICE) 中的条款。只要按 AGPL-3.0 公开完整源代码(包括网络使用,第 13 条)并保留署名,即可使用、修改并用于盈利。闭源使用需要单独的书面商业许可(NOTICE 第 8 节)。

### 署名(必须保留)

> **Miabeyefendi (Mustafa Ihsan Albayrak)** - https://github.com/Miabeyefendi

### 免责声明

本软件按"原样"提供,不附带任何担保,使用风险自负。本项目为非官方工具,与 Offworld Industries 及 SquadJS 作者无关联。详见 [LICENSE](./LICENSE) 和 [NOTICE](./NOTICE)。

---

## 📬 联系方式

- GitHub:[@miabeyefendi](https://github.com/Miabeyefendi)

<div align="center">
<br/>
<img src="./assets/divider.svg" width="100%" height="3" alt="">
<br/>
<sub>Built by <b><a href="https://github.com/Miabeyefendi">Miabeyefendi</a></b></sub>
</div>
