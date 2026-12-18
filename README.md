<p align="center">
  <img src="banner.svg" width="100%" alt="jukslare-ticket: Discord dəstək bileti botu">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/discord.js-v14-5865F2?style=for-the-badge&logo=discord&logoColor=white" alt="discord.js v14">
  <img src="https://img.shields.io/badge/Node.js-22.13+-3fb950?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js 22.13+">
  <img src="https://img.shields.io/badge/lisenziya-MIT-7f5af0?style=for-the-badge" alt="MIT lisenziyası">
  <img src="https://img.shields.io/badge/by-Jukslare-ff7ad9?style=for-the-badge&logo=github&logoColor=white" alt="by Jukslare">
</p>

<h3 align="center">Discord dəstək bileti botu</h3>
<p align="center">Üzv düyməyə basır, onun üçün şəxsi kanal açılır. Komanda cavab verir, iş bitəndə bilet bağlanır.</p>

## ✨ Xüsusiyyətlər

- 🎫 **Bir düymə:** panel qur, üzvlər bir kliklə bilet açsın
- 🔒 **Şəxsi kanal:** bileti ancaq açan adam və dəstək komandası görür
- 🚫 **Təkrar yoxdur:** hər üzvün eyni anda bir açıq bileti ola bilər
- ➕ **Əlavə et:** biletə başqa üzvü qoş
- ⚡ **Baza yoxdur:** ayarlar düymənin içində saxlanır, quraşdırmaq 1 dəqiqədir

## 📋 Əmrlər

| Əmr | Nə edir |
|---|---|
| `/bilet-panel` | Bilet açma panelini qur (dəstək rolu, kateqoriya, öz yazın) |
| `/bilet-elave` | Biletə üzv əlavə et |
| `/haqqinda` | Bot və müəllif haqqında |

## 🚀 Qurulum

**Lazımdır:** [Node.js](https://nodejs.org) 22.13 və ya daha yeni.

1. [Discord Developer Portal](https://discord.com/developers/applications)-da tətbiq yarat, **Bot** bölməsindən tokeni götür.
2. **Bot → Privileged Gateway Intents:** Heç bir privileged intent lazım deyil.
3. Botu serverə dəvət et. İcazələr: Manage Channels, View Channels, Send Messages, Embed Links.
4. Qur və işə sal:

```bash
git clone https://github.com/Jukslare/jukslare-ticket.git
cd jukslare-ticket
npm install
cp .env.example .env   # sonra .env-də tokeni yaz
npm start
```

> [!NOTE]
> Botun rolu dəstək rolundan yuxarıda olmalıdır ki, kanal icazələrini qura bilsin.

> [!WARNING]
> `.env` faylını heç vaxt GitHub-a yükləmə. Token kiminsə əlinə keçsə, Developer Portal-da dərhal **Reset Token** et.

## 📜 Lisenziya

Bu layihə [MIT lisenziyası](LICENSE) ilə paylaşılır. © 2026 [Jukslare](https://github.com/Jukslare)

İstifadə olunan kitabxanalar öz lisenziyaları ilə gəlir və bu repoda saxlanmır (`npm install` ilə yüklənir):

| Kitabxana | Lisenziya |
|---|---|
| [discord.js](https://github.com/discordjs/discord.js) və @discordjs/* | Apache-2.0 |
| @sapphire/*, discord-api-types, undici, ws, lodash və digər köməkçilər | MIT |
| tslib | 0BSD |
| Nunito və JetBrains Mono şriftləri (banner.svg) | SIL Open Font License 1.1 |

---

<p align="center">
  <b>✦ Jukslare tərəfindən hazırlanıb ✦</b><br>
  <a href="https://github.com/Jukslare">github.com/Jukslare</a> · Bəyəndinsə, ⭐ qoymağı unutma!
</p>
