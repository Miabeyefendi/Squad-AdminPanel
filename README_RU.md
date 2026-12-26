<div align="center">

<img src="./assets/banner.png" width="92%" alt="Squad Admin Panel: free and open source web admin panel for Squad servers">

# Squad Admin Panel

**Бесплатная админ-панель и RCON-инструмент с открытым кодом для выделенных серверов Squad. Работает как плагин SquadJS: кик, бан, предупреждение и смена карты из браузера без ввода админ-команд, живая таблица счёта, отряды и чат, права администраторов, журналы сервера и баланс команд (Smart Shuffle).**

[![License: AGPL v3](https://img.shields.io/badge/License-AGPL_v3-A78BFA?style=for-the-badge&logo=gnu&logoColor=white)](./LICENSE)
[![Version](https://img.shields.io/github/v/release/Miabeyefendi/Squad-AdminPanel?style=for-the-badge&color=F59E0B&label=version)](https://github.com/Miabeyefendi/Squad-AdminPanel/releases/latest)
[![Platform](https://img.shields.io/badge/SquadJS_plugin-1E293B?style=for-the-badge&logo=nodedotjs&logoColor=white)](#-установка)
[![Status](https://img.shields.io/badge/status-active-22C55E?style=for-the-badge)](#-планы)
[![Author](https://img.shields.io/badge/by-Miabeyefendi-0EA5E9?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Miabeyefendi)

[English](./README.md) · [Türkçe](./README_TR.md) · [Español](./README_ES.md) · [简体中文](./README_ZH.md) · **Русский**

[Установка](#-установка) · [Возможности](#-главное) · [Быстрый старт](#-быстрый-старт) · [Руководство (англ.)](./docs/SETUP.md) · [Изменения](./CHANGELOG.md)

<a href="https://github.com/Miabeyefendi/Squad-AdminPanel/releases/latest">
  <img src="./assets/btn-download.svg" height="52" alt="Скачать последнюю версию">
</a>
<a href="./docs/SETUP.md">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/btn-tutorial-dark.svg">
    <img src="./assets/btn-tutorial.svg" height="52" alt="Читать руководство по установке">
  </picture>
</a>

<img src="./screenshots/overview-dark.png" width="92%" alt="Обзор панели: текущая карта, тикеты команд, игроки, зовущие админа, и командиры">

</div>

> **В матче с игроками ещё не проверялось.** Проверено автоматическими тестами, настоящим SquadJS с имитацией игры и настоящим RCON на пустом сервере Squad v10.6.3 (более ранняя сборка).

---

## 🎬 В действии

<div align="center">
  <img src="./screenshots/demo.gif" width="92%" alt="Анимированный обзор Squad Admin Panel: сводка, таблица, лента убийств, отряды и чат, карточка игрока, карты, Smart Shuffle, Smart Map Pool, баны и метки, история матчей, плагины, права и записи">
  <br/>
  <sub><b>Обзор панели</b> · пятнадцать экранов, демо-данные</sub>
</div>

---

## ✨ Главное

- **Живая таблица** - обе команды рядом: убийства, нокауты, смерти, K/D, реанимации, тимкиллы, урон, номера отрядов
- **Kill Feed** - кто, в кого, из какого оружия и с каким уроном попал, кого вывел из строя и убил; по каждому игроку попаданий на нок, ноки с одного попадания, максимальный урон и ноки за 60 секунд, чтобы разбираться с читерами. В логе сервера нет промахов, поэтому точности нет
- **Быстрые действия** - один столбец на сводке под командующими: сообщения, напоминания игрокам без отряда и командирам без кита, следующий слой, перемешивание, перезапуск и завершение матча
- **Игроки и отряды** - списки рядом с живым чатом и личное сообщение игроку на экран
- **Действия админа** - предупреждение, кик, бан, смена команды, исключение из отряда, всегда с подтверждением
- **Карты** - карта, режим, версия, фракции и подразделения; следующая карта или смена сейчас
- **Встроенный Smart Shuffle** - баланс команд с 11 пресетами без перезапуска
- **Smart Map Pool** - 32 готовых пула для голосования: выберите один, и панель запишет его в `ServerConfig` сервера; прежний перестаёт использоваться, а ваши файлы возвращаются одной кнопкой; **недельные пулы сами меняют неделю каждые 7 дней**, в выбранные вами день и час, список для набора добавляется к любому
- **Права** - владелец, админ, старший и младший модератор; проверяются на сервере
- **Записи и журналы** - предупреждения, кики, баны и заметки переживают перезапуск; экспорт в CSV
- **Автоматические правила** - по умолчанию выключены
- **Управление плагинами SquadJS** - включайте и настраивайте их в браузере
- **Страница сервера** - лимит игроков и очереди, пароль сервера и автоматические объявления
- **Баны и метки** - положение каждого игрока с первого взгляда: действующий или истёкший бан, список наблюдения с причиной, число предупреждений, киков и банов и три последние причины. У отслеживаемых игроков метка везде в панели, при входе они появляются на сводке
- **Баны сервера и общие списки** - баны из `Bans.cfg` с кнопкой снятия (копия файла сохраняется), бан по ID, списки, которые сервер читает извне, и секретный адрес, раздающий действующие баны другим серверам (только ID и время; по умолчанию выключено)
- **Белый список** - резервные слоты из панели, передаются игре опубликованным списком, который никого не может сделать админом
- **Журнал камеры админа и заметки из игры** - кто и сколько пользовался камерой; админы сервера могут писать `!note имя текст` в админ-чате (по умолчанию выключено)
- **История матчей и статистика** - каждый завершённый матч с победителем, тикетами и цифрами обеих команд; убийства, смерти, реанимации и часы игрока по сохранённым матчам
- **Запись матча** - запуск и остановка демо-записи матча со сводки, как доказательство против читеров (Squad 10.6 и новее); пока идёт запись, видна метка REC
- **Интеграции** - внешние сервисы в одном месте, все выключены по умолчанию, каждый пишет, что отправляет: односторонние уведомления в Discord , проверка входящих игроков по [Community Ban List](https://communitybanlist.com/) и проверка VAC и игровых банов в Steam (ваш ключ)
- **Недавно вышедшие** - игроки за последние 30 минут с тимкиллами и досье, их всё ещё можно забанить; кнопки снятия командующего и расформирования отряда
- **Пять языков интерфейса** - английский, турецкий, немецкий, русский и китайский, выбор флагом справа вверху; названия настроек плагинов не переводятся
- **Свой сервер** - без аккаунтов и облака, без дополнительных пакетов npm, данные зашифрованы

---

## 📦 Установка

### Требования

| | |
|---|---|
| Сервер Squad | С включённым RCON, или на хостинге с RCON и логами по FTP или SFTP |
| [SquadJS](https://github.com/Team-Silver-Sphere/SquadJS) | Последняя версия, проверено на 5.0.0 и 4.1.0 |
| Node.js | 24 или новее для SquadJS 5 (рекомендуется 26); SquadJS 4.1.0 работает на 18 и новее. Панель проверена на Node 24 и 26, на 18 не проверялась |
| Браузер | Свежий Chrome, Edge или Firefox |

### Технологии

![JavaScript](https://img.shields.io/badge/JavaScript-1E293B?style=for-the-badge&logo=javascript&logoColor=A78BFA)
![Node.js](https://img.shields.io/badge/Node.js-1E293B?style=for-the-badge&logo=nodedotjs&logoColor=A78BFA)

### Установить

1. Скачайте `Squad-AdminPanel-v1.5.2.zip` со [страницы релизов](https://github.com/Miabeyefendi/Squad-AdminPanel/releases/latest).
2. Распакуйте `admin-panel.js` и папку `admin-panel` в `squad-server/plugins/` SquadJS.
3. Добавьте в список `plugins` файла `config.json`:

   ```json
   { "plugin": "AdminPanel", "enabled": true, "port": 8170 }
   ```

4. Перезапустите SquadJS. Должна появиться строка `Admin panel on http://127.0.0.1:8170`.

<details>
<summary><b>О файле релиза</b></summary>

Архив - это копия `src/squadjs/` (tag `v1.5.2`) из репозитория с `LICENSE` и `NOTICE` внутри `admin-panel/`. Без сборки и минификации.

SHA-256 файла `Squad-AdminPanel-v1.5.2.zip`:

```
84b881e3b14f6132eef8bec67defe239f76702a1b452c4258b616fd4fd739c19
```

</details>

---

## 🚀 Быстрый старт

1. **На машине, где работает SquadJS**, откройте `http://127.0.0.1:8170`.
2. Войдите как `admin` / `admin` - панель откроется. Пока вы не зададите свой пароль в **My account**, сверху висит предупреждение.
3. Сделайте это **до** настройки прокси или туннеля перед панелью.

Удалённый доступ описан в [руководстве](./docs/SETUP.md#remote-access-and-more-admins).

---

## 🖼️ Скриншоты

Имена и числа взяты из демо. Изображения карт и фракций на этих снимках не входят в загрузку: они добавлены в папку изображений панели (см. "Благодарности"). Без них панель рисует свои.

<table>
<tr>
  <td align="center" width="50%"><img src="./screenshots/killfeed-shooter-dark.png" width="100%" alt="Kill Feed с выбранным игроком: попаданий на нок, ноки с одного попадания, оружие и каждый нок"/><br/><sub><b>Поиск читеров</b> · цифры и бои одного игрока</sub></td>
  <td align="center" width="50%"><img src="./screenshots/killfeed-dark.png" width="100%" alt="Kill Feed: атакующий, цель, оружие, урон и число попаданий для каждого нока и убийства"/><br/><sub><b>Kill Feed</b> · кто кого и чем</sub></td>
</tr>
<tr>
  <td align="center" width="50%">
    <img src="./screenshots/scoreboard-dark.png" width="100%" alt="Squad scoreboard with both teams side by side, commander strips, squad numbers and match statistics"/><br/>
    <sub><b>Таблица</b> · фиксированные столбцы</sub>
  </td>
  <td align="center" width="50%">
    <img src="./screenshots/players-and-chat-dark.png" width="100%" alt="Squad lists of both teams next to the live in-game chat"/><br/>
    <sub><b>Игроки и чат</b> · ответ одному</sub>
  </td>
</tr>
<tr>
  <td align="center" width="50%">
    <img src="./screenshots/map-picker-dark.png" width="100%" alt="Squad map picker with map cards, mode, version and faction choice"/><br/>
    <sub><b>Карты</b> · следующая или сейчас</sub>
  </td>
  <td align="center" width="50%">
    <img src="./screenshots/smart-shuffle-dark.png" width="100%" alt="Smart Shuffle team balance controls, switches and presets"/><br/>
    <sub><b>Smart Shuffle</b> · баланс без перезапуска</sub>
  </td>
</tr>
<tr>
  <td align="center" width="50%">
    <img src="./screenshots/staff-permissions-dark.png" width="100%" alt="Staff page with admin accounts and a permission table"/><br/>
    <sub><b>Права</b> · что может каждый админ</sub>
  </td>
  <td align="center" width="50%">
    <img src="./screenshots/plugins-dark.png" width="100%" alt="SquadJS plugin manager with the plugin list and its settings"/><br/>
    <sub><b>Плагины</b> · настройки в виде формы</sub>
  </td>
</tr>
<tr>
  <td align="center" width="50%">
    <img src="./screenshots/player-records-dark.png" width="100%" alt="Timeline of warnings, kicks, bans and notes on players"/><br/>
    <sub><b>Записи</b> · предупреждения, кики, баны, заметки</sub>
  </td>
  <td align="center" width="50%">
    <img src="./screenshots/automatic-rules-dark.png" width="100%" alt="Automatic server rules with plain language summaries"/><br/>
    <sub><b>Правила</b> · каждое говорит, что сделает</sub>
  </td>
</tr>
<tr>
  <td align="center" width="50%"><img src="./screenshots/player-card-dark.png" width="100%" alt="Player card with match numbers, warning history, notes and the kick and ban buttons"/><br/><sub><b>Карточка игрока</b> · история, заметки, действия</sub></td>
  <td align="center" width="50%"><img src="./screenshots/overview-light.png" width="100%" alt="Overview page in the light theme"/><br/><sub><b>Светлая тема</b> · как в системе</sub></td>
</tr>
<tr>
  <td align="center" width="50%"><img src="./screenshots/logs-dark.png" width="100%" alt="Server logs: kills with weapon, filtered by period, with CSV export"/><br/><sub><b>Журналы</b> · любой период, CSV</sub></td>
  <td align="center" width="50%"><img src="./screenshots/delete-records-dark.png" width="100%" alt="Deleting records: warning banner and a preview of what would be removed"/><br/><sub><b>Безопасное удаление</b> · сначала предпросмотр</sub></td>
</tr>
<tr>
  <td align="center" width="50%"><img src="./screenshots/smart-shuffle-settings-dark.png" width="100%" alt="Smart Shuffle settings grouped by topic"/><br/><sub><b>Настройки Shuffle</b> · по группам</sub></td>
  <td align="center" width="50%"><img src="./screenshots/ranks-dark.png" width="100%" alt="Default permissions of admin, senior mod and junior mod side by side"/><br/><sub><b>Ранги</b> · права рядом</sub></td>
</tr>
<tr>
  <td align="center" width="50%"><img src="./screenshots/killfeed-players-dark.png" width="100%" alt="Таблица игроков Kill Feed, отсортированная по нокам с одного попадания"/><br/><sub><b>Стрелки</b> · сортировка по любой цифре</sub></td>
  <td align="center" width="50%"><img src="./screenshots/server-dark.png" width="100%" alt="Страница сервера: слева список настроек, справа выбранная"/><br/><sub><b>Сервер</b> · лимиты, пароль, объявления</sub></td>
</tr>
<tr>
  <td align="center" width="50%"><img src="./screenshots/phone-overview-dark.png" width="55%" alt="The overview page on a phone"/><br/><sub><b>На телефоне</b> · сводка</sub></td>
  <td align="center" width="50%"><img src="./screenshots/phone-players-dark.png" width="55%" alt="Squad lists on a phone"/><br/><sub><b>На телефоне</b> · отряды</sub></td>
</tr>
<tr>
  <td align="center" width="50%"><img src="./screenshots/mappool-dark.png" width="100%" alt="Smart Map Pool: список пулов и активный пул с цифрами симуляции и слоями"/><br/><sub><b>Smart Map Pool</b> · один активный пул, файлы сохраняются</sub></td>
  <td align="center" width="50%"><img src="./screenshots/mappool-weekly-dark.png" width="100%" alt="Активный недельный пул: неделя 1 из 4, дата следующей смены и переключатель смены каждые 7 дней"/><br/><sub><b>Недельные пулы</b> · неделя меняется сама</sub></td>
</tr>
<tr>
  <td align="center" width="50%"><img src="./screenshots/bans-flags-dark.png" width="100%" alt="Баны и метки: каждый игрок с баном, причиной наблюдения, цифрами и тремя последними причинами"/><br/><sub><b>Баны и метки</b> · положение каждого игрока</sub></td>
  <td align="center" width="50%"><img src="./screenshots/match-history-dark.png" width="100%" alt="История матчей: завершённые матчи с победителем и тикетами, один открыт с обеими командами"/><br/><sub><b>История матчей</b> · каждый завершённый матч</sub></td>
</tr>
<tr>
  <td align="center" colspan="2"><img src="./screenshots/server-bans-dark.png" width="100%" alt="Баны из Bans.cfg с временем окончания и кнопкой снятия"/><br/><sub><b>Баны сервера</b> · Bans.cfg в браузере</sub></td>
</tr>
</table>

---

## ⚙️ Настройка

Настройки задаются в строке `AdminPanel` файла `config.json`. **Не пишите туда пароли:** SquadJS отправляет настройки плагинов на свой сервис. Все параметры - в [руководстве](./docs/SETUP.md#️-configuration-reference).

| Параметр | По умолчанию | Назначение |
|---|---|---|
| `port` | `8170` | Порт панели |
| `host` | `127.0.0.1` | Не меняйте; для удалённого доступа нужен прокси или туннель |
| `allowedHosts` | `[]` | Дополнительные имена хоста |
| `secureCookie`, `trustProxy` | `false` | Включите за HTTPS-прокси на той же машине |
| `retentionDays` | `90` | Сколько дней хранить логи, 0 - всегда |
| `serverConfigDir` | пусто | Папка `ServerConfig` игрового сервера для Smart Map Pool. Пусто: ищется рядом с логом, если SquadJS читает его на этой машине |
| `dataDir` | `./admin-panel-data` | Аккаунты, записи, правила и логи, зашифрованы |

---

## 📖 Документация

- [**Админ-команды Squad**](./docs/ADMIN_COMMANDS.md) (англ.)
- [**Руководство**](./docs/SETUP.md) (англ.)
- [**Изменения**](./CHANGELOG.md)
- [**Участие**](./CONTRIBUTING.md)
- [**Безопасность**](./SECURITY.md)

---

## 🧭 Планы

- [ ] Проверка в настоящем матче с игроками
- [ ] Более простой удалённый доступ и код установки вместо первого аккаунта `admin`
- [ ] Ограничение числа киков и банов с одного аккаунта

Это не обещания.

---

## ❓ Частые вопросы

<details>
<summary><b>Можно ли выполнять админ-команды Squad из браузера?</b></summary>

Да, повседневные: кик, бан, предупреждение, объявление, смена команды, исключение из отряда, смена карты, следующая карта, завершение и перезапуск матча. См. [справочник команд](./docs/ADMIN_COMMANDS.md) (англ.).

</details>

<details>
<summary><b>Нужен ли BattleMetrics или другой RCON-сервис?</b></summary>

Нет. Панель работает на вашем сервере и общается с игрой через SquadJS. Это не копия платного сервиса. Она может проверять входящих игроков по открытому [Community Ban List](https://communitybanlist.com/) и в Steam и раздавать ваши действующие баны серверам, которым вы дадите адрес. По умолчанию всё выключено.

</details>

<details>
<summary><b>Меняет ли она Admins.cfg, есть ли админ-камера?</b></summary>

Нет. Аккаунты панели отдельны от `Admins.cfg`, а админ-камера - часть самой игры. Об этом в [справочнике](./docs/ADMIN_COMMANDS.md#adminscfg-how-to-add-an-admin).

</details>

<details>
<summary><b>Это действительно бесплатно?</b></summary>

Да, открытый код под AGPL-3.0.

</details>

<details>
<summary><b>Почему нет счёта и пинга?</b></summary>

Squad не передаёт их по RCON и не пишет в лог.

</details>

<details>
<summary><b>Как определяется командир?</b></summary>

В списке игроков такого поля нет. Панель считает командиром лидера отряда "Command Squad". Это имя может взять любой; если в команде два таких отряда, берётся меньший номер, и панель предупреждает. В настоящем матче не подтверждено.

</details>

<details>
<summary><b>Может ли недельный пул меняться сам?</b></summary>

Да. Выберите недельный пул на странице **Smart Map Pool**: опция **Change the week by itself, every 7 days** уже включена. В поле **Next change** укажите тихий час, например понедельник 05:00, и нажмите **Save**. Дальше панель каждые 7 дней записывает список следующей недели, а после последней начинает сначала. Трогать файлы руками не нужно.

- SquadJS должен работать; держать панель открытой в браузере не нужно. После простоя она перейдёт на нужную неделю.
- Если записанный ею файл или строку изменили вручную, она не перезаписывает их: еженедельная смена останавливается, и страница сообщает об этом.
- Не проверено, читает ли Squad новые файлы на ходу. Если нужен перезапуск, а сервер и так перезапускается каждый день, назначьте смену незадолго до этого времени. Панель не перезапускает игровой сервер.

</details>

<details>
<summary><b>Что ещё не проверено?</b></summary>

Действия над настоящими игроками, расформирование отряда и значения урона в настоящем матче. Новое в 1.1.0 и пока не проверено на настоящем игровом сервере: снятие командующего, расформирование отряда кнопкой, бан вышедшего игрока, лимиты игроков и очереди и пароль сервера. В настоящий канал Discord сообщения ещё не отправлялись. Новое в 1.2.0: Kill Feed читал только эмулированный лог, поэтому названия оружия и цифры ещё не сверены с настоящим матчем; две кнопки напоминаний ещё не доходили до настоящих игроков. Новое в 1.3.0: Smart Map Pool писал только в тестовую папку `ServerConfig`. Не проверено, читает ли Squad новые файлы на ходу или только после перезапуска. Новое в 1.4.0: история матчей не видела настоящего конца раунда, а проверка Community Ban List отвечала только на тестовые запросы. Новое в 1.5.0: на пустом сервере v10.6.3 игра прочитала опубликованный список банов и белый список (при запуске и при каждой загрузке карты; список с недоступным адресом считается пустым), команды записи сработали. Не проверено с игроками: не пускает ли игра игрока из списка, применяется ли без перезапуска удалённая или записанная в `Bans.cfg` строка, заметки из игры и журнал камеры админа. Проверка Steam не запускалась с настоящим ключом.

</details>

---

## 🤝 Участие

Прочитайте [CONTRIBUTING.md](./CONTRIBUTING.md) и [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md).

<div align="center">
<a href="https://github.com/Miabeyefendi/Squad-AdminPanel/issues/new?template=bug_report.yml">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/btn-report-bug-dark.svg">
    <img src="./assets/btn-report-bug.svg" height="52" alt="Сообщить об ошибке">
  </picture>
</a>
<a href="https://github.com/Miabeyefendi/Squad-AdminPanel/stargazers">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/btn-star-dark.svg">
    <img src="./assets/btn-star.svg" height="52" alt="Поставить звезду">
  </picture>
</a>
</div>

---

## 🙏 Благодарности

- [**SquadJS**](https://github.com/Team-Silver-Sphere/SquadJS) от Team Silver Sphere (Boost Software License) - основа, в которой работает плагин.
- [**Squad-MapPool**](https://github.com/Miabeyefendi/Squad-MapPool) - мой пакет пулов для голосования; пулы и цифры симуляции входят в `admin-panel/map-pool/`.
- [**Smart Shuffle**](https://github.com/Miabeyefendi/Squad-SmartShuffle) - мой плагин баланса, включён со своими LICENSE и NOTICE.
- Изображения на снимках: карты из [Squad Wiki Pipeline](https://github.com/Squad-Wiki/squad-wiki-pipeline-map-data) (CC BY-SA 4.0, уменьшены), флаги фракций из [SquadCalc](https://github.com/sh4rkman/SquadCalc). Игровой контент Squad принадлежит Offworld Industries. Пейзажи текущего матча и карты сверху для Black Coast, Harju, Pacific Proving Grounds и Sanxian: [Squad Wiki](https://squad.fandom.com/wiki/Maps) (уменьшены, часть обрезана до 16:9).

---

## 🛡️ Безопасность

- Пароли хранятся только как соли и хеши scrypt; неверные попытки блокируются.
- Данные зашифрованы AES-256-GCM.
- **Важно:** тот, кто может читать и менять файлы на сервере, может захватить панель. Не давайте доступ к серверу модераторам.

Об уязвимостях сообщайте по [SECURITY.md](./SECURITY.md).

---

## 📜 Лицензия

**GNU AGPL-3.0** с дополнительными условиями из [NOTICE](./NOTICE). Можно использовать, изменять и зарабатывать, если полный исходный код остаётся открытым под AGPL-3.0, в том числе при работе по сети (раздел 13), и сохранено указание автора. Для закрытого продукта нужна отдельная письменная коммерческая лицензия (NOTICE, раздел 8).

### Указание автора (обязательно)

> **Miabeyefendi (Mustafa Ihsan Albayrak)** - https://github.com/Miabeyefendi

### Отказ от ответственности

Программа поставляется "как есть", без гарантий, вы используете её на свой риск. Это неофициальный инструмент, не связанный с Offworld Industries и авторами SquadJS. См. [LICENSE](./LICENSE) и [NOTICE](./NOTICE).

---

## 📬 Контакты

- GitHub: [@miabeyefendi](https://github.com/Miabeyefendi)

<div align="center">
<br/>
<img src="./assets/divider.svg" width="100%" height="3" alt="">
<br/>
<sub>Built by <b><a href="https://github.com/Miabeyefendi">Miabeyefendi</a></b></sub>
</div>
