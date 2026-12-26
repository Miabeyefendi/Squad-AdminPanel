<div align="center">

<img src="./assets/banner.png" width="92%" alt="Squad Admin Panel: free and open source web admin panel for Squad servers">

# Squad Admin Panel

**Squad dedicated sunucuları için ücretsiz, açık kaynak admin paneli ve RCON aracı. SquadJS eklentisi olarak çalışır: admin komutu yazmadan tarayıcıdan kick, ban, uyarı ve harita değiştirme; canlı skor tablosu, squad'lar ve chat, admin yetkileri, sunucu logları ve takım dengeleme (Smart Shuffle).**

[![License: AGPL v3](https://img.shields.io/badge/License-AGPL_v3-A78BFA?style=for-the-badge&logo=gnu&logoColor=white)](./LICENSE)
[![Version](https://img.shields.io/github/v/release/Miabeyefendi/Squad-AdminPanel?style=for-the-badge&color=F59E0B&label=version)](https://github.com/Miabeyefendi/Squad-AdminPanel/releases/latest)
[![Platform](https://img.shields.io/badge/SquadJS_plugin-1E293B?style=for-the-badge&logo=nodedotjs&logoColor=white)](#-kurulum)
[![Status](https://img.shields.io/badge/status-active-22C55E?style=for-the-badge)](#-yol-haritası)
[![Author](https://img.shields.io/badge/by-Miabeyefendi-0EA5E9?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Miabeyefendi)

[English](./README.md) · **Türkçe** · [Español](./README_ES.md) · [简体中文](./README_ZH.md) · [Русский](./README_RU.md)

[Kurulum](#-kurulum) · [Özellikler](#-öne-çıkanlar) · [Hızlı başlangıç](#-hızlı-başlangıç) · [Adım adım rehber](./docs/KURULUM_TR.md) · [Değişiklikler](./CHANGELOG.md)

<a href="https://github.com/Miabeyefendi/Squad-AdminPanel/releases/latest">
  <img src="./assets/btn-download.svg" height="52" alt="Son sürümü indir">
</a>
<a href="./docs/KURULUM_TR.md">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/btn-tutorial-dark.svg">
    <img src="./assets/btn-tutorial.svg" height="52" alt="Kurulum rehberini oku">
  </picture>
</a>

<img src="./screenshots/overview-dark.png" width="92%" alt="Squad Admin Panel genel bakış: oynanan harita, takım biletleri, admin bekleyen oyuncular ve commander'lar">

</div>

> **Oyunculu gerçek maçta henüz denenmedi.** Otomatik testlerle, gerçek SquadJS ve sahte oyunla, bir de boş bir Squad v10.6.3 sunucusunda gerçek RCON ile (daha eski bir yapı) denendi. İlk kick ve banları oyunda kontrol et.

**Hiç bilmiyorsan:** [adım adım Türkçe rehber](./docs/KURULUM_TR.md) sıfırdan anlatır.

---

## 🎬 İş başında

<div align="center">
  <img src="./screenshots/demo.gif" width="92%" alt="Squad Admin Panel hareketli tur: genel bakış, skor tablosu, kill feed, squad ve chat, oyuncu kartı, harita, Smart Shuffle, Smart Map Pool, ban ve işaretler, maç geçmişi, eklentiler, yetkiler ve kayıtlar">
  <br/>
  <sub><b>Panel turu</b> · on beş ekran, demo verisi</sub>
</div>

---

## ✨ Öne çıkanlar

- **Canlı skor tablosu** - iki takım yan yana: kill, down, ölüm, K/D, revive, teamkill, hasar, squad numaraları
- **Kill Feed** - kim kimi hangi silahla ve ne kadar hasarla vurdu, düşürdü, öldürdü; oyuncu başına down başına isabet, tek isabetle down, en yüksek hasar ve 60 saniyedeki down sayısı, hileci incelemek için. Sunucu logunda ıskalanan mermi yoktur, bu yüzden accuracy gösterilmez
- **Hızlı işlemler** - genel bakışta komutanların altında tek sütun: mesajlar, squad'sız oyunculara ve kiti olmayan squad liderlerine hatırlatma, sıradaki harita, shuffle, maçı yeniden başlatma ve bitirme
- **Oyuncular ve squad'lar** - squad listesi yanında canlı chat, tek oyuncuya ekranda özel mesaj
- **Admin işlemleri** - uyarı, kick, ban (1 saatten kalıcıya), takım değiştirme, squad'dan çıkarma, tek ya da toplu, hep onaylı
- **Harita kontrolü** - harita, mod, versiyon, faction ve birim seçimi, sıradaki harita ya da hemen değiştirme
- **Smart Shuffle dahil** - 11 hazır ayar ve tüm ayarlarla takım dengeleme, yeniden başlatmadan
- **Smart Map Pool** - hazır 32 oylama pool'u: birini seç, panel sunucunun `ServerConfig` klasörüne yazsın; önceki devre dışı kalır, kendi dosyaların tek butonla geri gelir; **haftalık pool'lar 7 günde bir haftayı kendisi değiştirir**, senin seçtiğin gün ve saatte, seed listesi her pool'un üstüne eklenir
- **Admin yetkileri** - sunucu sahibi, admin, senior mod, junior mod, hesap bazında yetki, sunucuda denetlenir
- **Kayıtlar ve loglar** - yeniden başlatmada silinmeyen uyarı, kick, ban, not; chat, kill, teamkill logları, CSV
- **Otomatik kurallar** - teamkill, squad'sız oyuncu, kitsiz SL, küçük kilitli squad, chat ve isim filtresi, hepsi kapalı gelir
- **SquadJS eklenti yöneticisi** - diğer eklentileri tarayıcıdan aç, kapat, ayarla
- **Sunucu sayfası** - oyuncu sınırı, sıra sınırı ve sunucu parolası, otomatik duyurular
- **Ban ve işaretler** - her oyuncunun durumu tek bakışta: süren ya da bitmiş ban, sebebiyle izleme listesi, uyarı, kick ve ban sayıları ve son üç sebep. İzlenen oyuncuların adının yanında her yerde işaret olur, sunucuya girince genel bakışta görünürler
- **Sunucu banları ve ortak listeler** - oyun sunucusunun `Bans.cfg` dosyasındaki banlar ve tek tuşla kaldırma (dosyanın kopyası saklanır), ID ile banlama, sunucunun dışarıdan okuduğu ban listeleri ve süren banlarını başka sunuculara sunan gizli bir adres (yalnızca ID ve süre; varsayılan kapalı)
- **Whitelist** - panelden yönetilen reserved slot, oyuna kimseyi admin yapamayan yayınlanmış bir listeyle verilir
- **Admin kamerası kaydı ve oyun içi not** - admin kamerasını kimin ne kadar kullandığı; sunucu adminleri admin chat’e `!note isim yazı` yazabilir (varsayılan kapalı)
- **Maç geçmişi ve oyuncu istatistikleri** - biten her maç kazananı, biletleri ve iki takımın sayılarıyla; kayıtlı maçlar üzerinden oyuncu başına kill, ölüm, revive ve saat
- **Maç kaydı** - genel bakıştan maçın demo kaydını başlat ve durdur, hileciye karşı kanıt için (Squad 10.6 ve sonrası); kayıt sürerken REC işareti görünür
- **Bağlantılar** - dış servisler tek yerde, hepsi kapalı gelir ve her biri ne gönderdiğini yazar: tek yönlü Discord bildirimleri , giren oyuncular için [Community Ban List](https://communitybanlist.com/) kontrolü ve Steam VAC ile oyun banı kontrolü (kendi Steam anahtarın)
- **Yeni çıkan oyuncular** - son 30 dakikada çıkanlar teamkill ve sicilleriyle listelenir, yine banlanabilir; commander düşürme ve squad dağıtma butonları
- **Beş dil** - English, Türkçe, Deutsch, Русский ve 中文, sağ üstteki bayraktan seçilir; eklenti ayar adları eklentinin yazdığı gibi kalır
- **Kendi sunucunda** - hesap yok, bulut yok, ek npm paketi yok; şifreli veri ve deneme-yanılma koruması

---

## 📦 Kurulum

### Gerekenler

| | |
|---|---|
| Squad sunucusu | RCON açık dedicated sunucu, ya da RCON'a ve FTP/SFTP ile loglara erişilen hosting |
| [SquadJS](https://github.com/Team-Silver-Sphere/SquadJS) | Son sürüm, 5.0.0 ve 4.1.0 ile denendi |
| Node.js | SquadJS 5 için 24 ya da daha yeni (26 önerilir); SquadJS 4.1.0 18 ve üstünde çalışır. Panel Node 24 ve 26 ile denendi, 18 ile denenmedi |
| Tarayıcı | Güncel Chrome, Edge ya da Firefox |

### Kullanılanlar

![JavaScript](https://img.shields.io/badge/JavaScript-1E293B?style=for-the-badge&logo=javascript&logoColor=A78BFA)
![Node.js](https://img.shields.io/badge/Node.js-1E293B?style=for-the-badge&logo=nodedotjs&logoColor=A78BFA)

### Kur

1. [Sürüm sayfasından](https://github.com/Miabeyefendi/Squad-AdminPanel/releases/latest) `Squad-AdminPanel-v1.5.2.zip` dosyasını indir.
2. İçindeki `admin-panel.js` ve `admin-panel` klasörünü SquadJS'in `squad-server/plugins/` klasörüne çıkar.
3. `config.json` içindeki `plugins` listesine ekle:

   ```json
   { "plugin": "AdminPanel", "enabled": true, "port": 8170 }
   ```

4. SquadJS'i yeniden başlat. `Admin panel on http://127.0.0.1:8170` yazmalı.

<details>
<summary><b>Sürüm dosyası hakkında</b></summary>

Zip, bu depodaki `src/squadjs/` (tag `v1.5.2`) klasörünün düz kopyasıdır, `admin-panel/` içine `LICENSE` ve `NOTICE` eklenmiştir. Derleme, küçültme ya da paketleme yoktur.

`Squad-AdminPanel-v1.5.2.zip` SHA-256:

```
84b881e3b14f6132eef8bec67defe239f76702a1b452c4258b616fd4fd739c19
```

</details>

---

## 🚀 Hızlı başlangıç

1. **SquadJS'in çalıştığı bilgisayarda** `http://127.0.0.1:8170` adresini aç.
2. `admin` / `admin` ile gir, panel açılır. **My account** altından kendi parolanı koyana kadar üstte bir uyarı durur.
3. Panelin önüne proxy ya da tünel koymadan **önce** parolayı değiştir. Parola `admin` / `admin` iken yalnızca sunucunun kendisinden çalışır.

Başka bilgisayardan ya da birden fazla admin için: [uzaktan giriş](./docs/KURULUM_TR.md#başka-adminlerin-ve-uzaktan-giriş).

---

## 🖼️ Ekran görüntüleri

İsim ve sayılar demodandır. Görüntülerdeki harita ve faction resimleri indirmeye dahil değildir: panelin resim klasörüne sonradan eklenmiştir (bkz. Emeği geçenler). Onlar yoksa panel kendi çizimlerini gösterir.

<table>
<tr>
  <td align="center" width="50%"><img src="./screenshots/killfeed-shooter-dark.png" width="100%" alt="Tek oyuncu seçili Kill Feed: down başına isabet, tek isabetle down, silahlar ve her down"/><br/><sub><b>Hileci tespiti</b> · tek vuranın sayıları ve çatışmaları</sub></td>
  <td align="center" width="50%"><img src="./screenshots/killfeed-dark.png" width="100%" alt="Kill Feed: her down ve kill için vuran, vurulan, silah, hasar ve isabet sayısı"/><br/><sub><b>Kill Feed</b> · kim kimi neyle düşürdü</sub></td>
</tr>
<tr>
  <td align="center" width="50%">
    <img src="./screenshots/scoreboard-dark.png" width="100%" alt="Squad scoreboard with both teams side by side, commander strips, squad numbers and match statistics"/><br/>
    <sub><b>Skor tablosu</b> · sabit sütunlar</sub>
  </td>
  <td align="center" width="50%">
    <img src="./screenshots/players-and-chat-dark.png" width="100%" alt="Squad lists of both teams next to the live in-game chat"/><br/>
    <sub><b>Oyuncular ve chat</b> · tek kişiye yanıt</sub>
  </td>
</tr>
<tr>
  <td align="center" width="50%">
    <img src="./screenshots/map-picker-dark.png" width="100%" alt="Squad map picker with map cards, mode, version and faction choice"/><br/>
    <sub><b>Harita</b> · sıradaki ya da hemen</sub>
  </td>
  <td align="center" width="50%">
    <img src="./screenshots/smart-shuffle-dark.png" width="100%" alt="Smart Shuffle team balance controls, switches and presets"/><br/>
    <sub><b>Smart Shuffle</b> · yeniden başlatmadan denge</sub>
  </td>
</tr>
<tr>
  <td align="center" width="50%">
    <img src="./screenshots/staff-permissions-dark.png" width="100%" alt="Staff page with admin accounts and a permission table"/><br/>
    <sub><b>Yetkiler</b> · kim ne yapabilir</sub>
  </td>
  <td align="center" width="50%">
    <img src="./screenshots/plugins-dark.png" width="100%" alt="SquadJS plugin manager with the plugin list and its settings"/><br/>
    <sub><b>Eklentiler</b> · ayarlar form olur</sub>
  </td>
</tr>
<tr>
  <td align="center" width="50%">
    <img src="./screenshots/player-records-dark.png" width="100%" alt="Timeline of warnings, kicks, bans and notes on players"/><br/>
    <sub><b>Kayıtlar</b> · her uyarı, kick, ban ve not</sub>
  </td>
  <td align="center" width="50%">
    <img src="./screenshots/automatic-rules-dark.png" width="100%" alt="Automatic server rules with plain language summaries"/><br/>
    <sub><b>Kurallar</b> · her biri ne yapacağını söyler</sub>
  </td>
</tr>
<tr>
  <td align="center" width="50%"><img src="./screenshots/player-card-dark.png" width="100%" alt="Player card with match numbers, warning history, notes and the kick and ban buttons"/><br/><sub><b>Oyuncu kartı</b> · geçmiş, not, işlemler</sub></td>
  <td align="center" width="50%"><img src="./screenshots/overview-light.png" width="100%" alt="Overview page in the light theme"/><br/><sub><b>Açık tema</b> · sisteme uyar</sub></td>
</tr>
<tr>
  <td align="center" width="50%"><img src="./screenshots/logs-dark.png" width="100%" alt="Server logs: kills with weapon, filtered by period, with CSV export"/><br/><sub><b>Loglar</b> · her dönem, CSV</sub></td>
  <td align="center" width="50%"><img src="./screenshots/delete-records-dark.png" width="100%" alt="Deleting records: warning banner and a preview of what would be removed"/><br/><sub><b>Güvenli silme</b> · önce önizleme</sub></td>
</tr>
<tr>
  <td align="center" width="50%"><img src="./screenshots/smart-shuffle-settings-dark.png" width="100%" alt="Smart Shuffle settings grouped by topic"/><br/><sub><b>Shuffle ayarları</b> · grup grup</sub></td>
  <td align="center" width="50%"><img src="./screenshots/ranks-dark.png" width="100%" alt="Default permissions of admin, senior mod and junior mod side by side"/><br/><sub><b>Rütbeler</b> · hazır yetkiler yan yana</sub></td>
</tr>
<tr>
  <td align="center" width="50%"><img src="./screenshots/killfeed-players-dark.png" width="100%" alt="Tek isabetle down sayısına göre sıralı Kill Feed oyuncu tablosu"/><br/><sub><b>Vuranlar</b> · her sayıya göre sırala</sub></td>
  <td align="center" width="50%"><img src="./screenshots/server-dark.png" width="100%" alt="Solda ayar listesi, sağda seçilen ayar olan sunucu sayfası"/><br/><sub><b>Sunucu</b> · sınırlar, parola, duyurular</sub></td>
</tr>
<tr>
  <td align="center" width="50%"><img src="./screenshots/phone-overview-dark.png" width="55%" alt="The overview page on a phone"/><br/><sub><b>Telefonda</b> · genel bakış</sub></td>
  <td align="center" width="50%"><img src="./screenshots/phone-players-dark.png" width="55%" alt="Squad lists on a phone"/><br/><sub><b>Telefonda</b> · squad'lar</sub></td>
</tr>
<tr>
  <td align="center" width="50%"><img src="./screenshots/mappool-dark.png" width="100%" alt="Smart Map Pool: oylama pool'ları listesi, yanında kullanımdaki pool'un simülasyon sayıları ve layer'ları"/><br/><sub><b>Smart Map Pool</b> · tek pool kullanımda, dosyaların saklanır</sub></td>
  <td align="center" width="50%"><img src="./screenshots/mappool-weekly-dark.png" width="100%" alt="Kullanımda olan haftalık pool: 4 haftanın 1.'si, sonraki değişim tarihi ve 7 günde bir değiştirme seçeneği"/><br/><sub><b>Haftalık pool'lar</b> · hafta kendiliğinden değişir</sub></td>
</tr>
<tr>
  <td align="center" width="50%"><img src="./screenshots/bans-flags-dark.png" width="100%" alt="Ban ve işaretler: banı, izleme sebebi, sayıları ve son üç sebebiyle her oyuncu"/><br/><sub><b>Ban ve işaretler</b> · her oyuncunun durumu</sub></td>
  <td align="center" width="50%"><img src="./screenshots/match-history-dark.png" width="100%" alt="Maç geçmişi: kazanan ve biletlerle biten maçlar, biri iki takımla açık"/><br/><sub><b>Maç geçmişi</b> · biten her maç</sub></td>
</tr>
<tr>
  <td align="center" colspan="2"><img src="./screenshots/server-bans-dark.png" width="100%" alt="Bans.cfg'deki banlar, bitiş zamanı ve kaldırma butonu"/><br/><sub><b>Sunucu banları</b> · Bans.cfg tarayıcıda</sub></td>
</tr>
</table>

---

## ⚙️ Ayarlar

Panel ayarları `config.json` içindeki `AdminPanel` satırındadır. **Oraya parola yazma:** SquadJS eklenti ayarlarını kendi sunucusuna gönderir. Tüm ayarlar [rehberde](./docs/KURULUM_TR.md#️-ayarlar).

| Ayar | Hazır değer | Ne yapar |
|---|---|---|
| `port` | `8170` | Panelin portu |
| `host` | `127.0.0.1` | Değiştirme; uzaktan erişim için proxy ya da tünel kullan |
| `allowedHosts` | `[]` | Panelin cevap verdiği ek alan adları |
| `secureCookie`, `trustProxy` | `false` | Aynı bilgisayardaki HTTPS proxy arkasında aç |
| `retentionDays` | `90` | Logların tutulduğu gün, 0 sonsuza kadar |
| `serverConfigDir` | boş | Smart Map Pool için oyun sunucusunun `ServerConfig` klasörü. Boşsa, SquadJS logu bu makinede okuyorsa logun yanından bulunur |
| `dataDir` | `./admin-panel-data` | Hesaplar, kayıtlar, kurallar ve loglar, şifreli |

---

## 📖 Belgeler

- [**Squad admin komutları**](./docs/ADMIN_KOMUTLARI_TR.md) - kick, ban, uyarı, harita değiştirme, Admins.cfg ve admin kamera tuşları
- [**Rehber**](./docs/KURULUM_TR.md) - sıfırdan kurulum, her sayfa, her ayar, sorun giderme
- [**Değişiklikler**](./CHANGELOG.md)
- [**Katkı**](./CONTRIBUTING.md)
- [**Güvenlik**](./SECURITY.md)

---

## 🧭 Yol haritası

- [ ] Oyunculu gerçek maçta test
- [ ] Daha kolay uzaktan giriş ve ilk `admin` hesabı yerine kurulum kodu
- [ ] Bir hesabın kısa sürede atabileceği kick ve ban sayısına sınır

Hiçbiri söz değildir. Bu kişisel bir proje.

---

## ❓ SSS

<details>
<summary><b>Squad admin komutlarını tarayıcıdan kullanabilir miyim?</b></summary>

Günlük olanları evet: kick, ban, uyarı, duyuru, takım değiştirme, squad'dan çıkarma, harita değiştirme, sıradaki harita, maçı bitirme ve yeniden başlatma. Hangi butonun hangi komutu gönderdiği [Squad admin komutları](./docs/ADMIN_KOMUTLARI_TR.md) sayfasında.

</details>

<details>
<summary><b>BattleMetrics ya da başka bir RCON servisi gerekli mi?</b></summary>

Hayır. Panel kendi sunucunda çalışır, oyunla SquadJS üzerinden konuşur. Ücretli bir servisin kopyası değildir. Giren oyuncuları herkese açık [Community Ban List](https://communitybanlist.com/) ve Steam ile kontrol edebilir, süren banlarını adresi verdiğin başka sunuculara sunabilir. Hepsi varsayılan kapalıdır.

</details>

<details>
<summary><b>Admins.cfg dosyasını değiştiriyor mu, admin kamerası var mı?</b></summary>

Hayır. Panel hesapları `Admins.cfg`'den ayrıdır, admin kamerası da oyunun kendi özelliğidir. İkisi de [komut sayfasında](./docs/ADMIN_KOMUTLARI_TR.md#adminscfg-admin-nasıl-eklenir) anlatılıyor.

</details>

<details>
<summary><b>Gerçekten ücretsiz mi?</b></summary>

Evet. AGPL-3.0 açık kaynak, ücretli sürüm ve hesap yok.

</details>

<details>
<summary><b>Skor tablosunda neden puan ve ping yok?</b></summary>

Squad bunları ne RCON ile ne logda veriyor.

</details>

<details>
<summary><b>Commander nasıl anlaşılıyor?</b></summary>

Oyuncu listesinde commander bilgisi yok. Panel "Command Squad" adlı squad'ın liderini commander sayar. Bu adı herkes kullanabilir; aynı takımda iki tane varsa küçük numaralı sayılır ve panel uyarır. Gerçek maçta henüz doğrulanmadı.

</details>

<details>
<summary><b>Haftalık map pool kendiliğinden değişir mi?</b></summary>

Evet. **Smart Map Pool** sayfasında haftalık bir pool seç: **Change the week by itself, every 7 days** zaten açık gelir. **Next change** alanına sakin bir saat yaz, örneğin pazartesi 05:00, ve **Save** de. Bundan sonra panel 7 günde bir sıradaki haftanın listesini yazar, son haftadan sonra başa döner. Hiçbir dosyaya elle dokunman gerekmez.

- SquadJS çalışıyor olmalı; panelin tarayıcıda açık durması gerekmez. Kapalı kaldıysa açılınca doğru haftaya geçer.
- Yazdığı dosyalardan ya da satırlardan biri elle değiştirilirse üzerine yazmaz: haftalık değişim durur ve sayfa bunu söyler.
- Squad'ın yeni dosyaları sunucu açıkken okuyup okumadığı doğrulanmadı. Yeniden başlatma gerekiyorsa ve sunucun zaten her gün yeniden başlıyorsa, değişimi o saatten biraz önceye ayarla. Panel oyun sunucusunu yeniden başlatmaz.

</details>

<details>
<summary><b>Neler henüz denenmedi?</b></summary>

Uyarı, kick, ban, takım değiştirme ve squad'dan çıkarma gerçek oyuncuya karşı denenmedi. Squad dağıtma gerçek sunucuda çalıştırılmadı. Hasar sayısı gerçek maç loguyla karşılaştırılmadı. 1.1.0 ile gelen ve gerçek oyun sunucusunda henüz denenmeyenler: commander düşürme, butonla squad dağıtma, çıkmış oyuncuyu banlama, oyuncu ve sıra sınırı, sunucu parolası. Gerçek bir Discord kanalına henüz mesaj gönderilmedi. 1.2.0 ile gelenler: Kill Feed yalnızca emüle edilmiş oyun logu gördü; silah adları ve sayıları gerçek bir maçla henüz karşılaştırılmadı. İki hatırlatma butonu gerçek oyunculara henüz ulaşmadı. 1.3.0 ile gelen: Smart Map Pool yalnızca uydurma bir `ServerConfig` klasörüne yazdı. Squad'ın yeni dosyaları sunucu açıkken mi, yeniden başlatınca mı okuduğu denenmedi. 1.4.0 ile gelen: maç geçmişi gerçek bir round sonu görmedi, Community Ban List kontrolü yalnızca uydurma sorulara cevap verdi. 1.5.0 ile gelen: boş bir v10.6.3 sunucusunda oyun, yayınlanan ban listesini ve whitelist’i okudu (açılışta ve her harita yüklenirken; adresine ulaşılamayan liste boş sayılır), kayıt komutları çalıştı. Oyuncuyla denenmeyenler: listedeki oyuncunun gerçekten engellenmesi, `Bans.cfg`’den silinen ya da yazılan satırın yeniden başlatmadan işlemesi, oyun içi not ve admin kamerası logu. Steam kontrolü gerçek anahtarla çalıştırılmadı.

</details>

---

## 🤝 Katkı

Katkılar açıktır. Önce [CONTRIBUTING.md](./CONTRIBUTING.md) ve [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md) dosyalarını oku.

<div align="center">
<a href="https://github.com/Miabeyefendi/Squad-AdminPanel/issues/new?template=bug_report.yml">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/btn-report-bug-dark.svg">
    <img src="./assets/btn-report-bug.svg" height="52" alt="Hata bildir">
  </picture>
</a>
<a href="https://github.com/Miabeyefendi/Squad-AdminPanel/stargazers">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/btn-star-dark.svg">
    <img src="./assets/btn-star.svg" height="52" alt="Depoya yıldız ver">
  </picture>
</a>
</div>

---

## 🙏 Emeği geçenler

- [**SquadJS**](https://github.com/Team-Silver-Sphere/SquadJS), Team Silver Sphere (Boost Software License) - eklentinin içinde çalıştığı altyapı; RCON, log okuma ve layer listesi ondan gelir.
- [**Squad-MapPool**](https://github.com/Miabeyefendi/Squad-MapPool) - oylama pool paketim; pool'ları ve simülasyon sayıları `admin-panel/map-pool/` içinde gelir.
- [**Smart Shuffle**](https://github.com/Miabeyefendi/Squad-SmartShuffle) - kendi takım dengeleme eklentim, `admin-panel/smart-shuffle/` içinde kendi LICENSE ve NOTICE dosyalarıyla.
- Ekran görüntülerindeki resimler: harita görselleri [Squad Wiki Pipeline](https://github.com/Squad-Wiki/squad-wiki-pipeline-map-data) (CC BY-SA 4.0, küçültülmüş), faction bayrakları [SquadCalc](https://github.com/sh4rkman/SquadCalc). Squad oyun içeriği Offworld Industries'e aittir. Oynanan maçın manzara görselleri ile Black Coast, Harju, Pacific Proving Grounds ve Sanxian üstten haritaları: [Squad Wiki](https://squad.fandom.com/wiki/Maps) (küçültülmüş, bazıları 16:9 kırpılmış).

---

## 🛡️ Güvenlik

- Parolalar yalnızca tuzlanmış scrypt özeti olarak saklanır; yanlış denemeler artan süreyle engellenir.
- Hesaplar, kayıtlar, kurallar ve loglar AES-256-GCM ile şifrelidir.
- Sıkı Content-Security-Policy, siteler arası istek reddi, host adı kontrolü, RCON ve `config.json`'a giden her değerin denetimi.
- **Bilmen gereken sınır:** sunucundaki dosyaları okuyup değiştirebilen biri paneli ele geçirebilir. Sunucu parolanı koru ve moderatörlere verme.

Açık bulursan herkese açık issue açma, [SECURITY.md](./SECURITY.md) dosyasını izle.

---

## 📜 Lisans

**GNU Affero General Public License v3.0 (AGPL-3.0)** ve [NOTICE](./NOTICE) dosyasındaki ek şartlar. Kısaca:

- Tüm kaynak kodu AGPL-3.0 altında açık tuttuğun (barındırılan ve ağ üzerinden kullanım dahil, Bölüm 13) ve aşağıdaki atfı koruduğun sürece kullanabilir, değiştirebilir, dağıtabilir, hatta para kazanabilirsin.
- Kapalı kaynak ürün ya da kapalı SaaS için **ayrı yazılı ticari lisans** gerekir. Bkz. [NOTICE](./NOTICE), Bölüm 8.

### Atıf (zorunlu)

> **Miabeyefendi (Mustafa İhsan Albayrak)** - https://github.com/Miabeyefendi

### Sorumluluk reddi

Yazılım "olduğu gibi", garanti olmadan sunulur. Kullanım tamamen kendi riskindedir. Bu resmi olmayan bir araçtır; Offworld Industries ya da SquadJS yazarlarıyla bağlantılı veya onlar tarafından onaylı değildir. Ayrıntılar [LICENSE](./LICENSE) ve [NOTICE](./NOTICE) dosyalarında.

---

## 📬 İletişim

- GitHub: [@miabeyefendi](https://github.com/Miabeyefendi)
- Ticari lisans için GitHub profilimden ulaş.

<div align="center">
<br/>
<img src="./assets/divider.svg" width="100%" height="3" alt="">
<br/>
<sub>Built by <b><a href="https://github.com/Miabeyefendi">Miabeyefendi</a></b></sub>
</div>
