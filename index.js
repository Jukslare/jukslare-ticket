// ╔══════════════════════════════════════════════╗
// ║  jukslare-ticket                              ║
// ║  Discord dəstək bileti botu                   ║
// ║  Jukslare tərəfindən hazırlanıb               ║
// ║  https://github.com/Jukslare                  ║
// ╚══════════════════════════════════════════════╝
try { process.loadEnvFile(); } catch { /* .env yoxdursa, mühit dəyişənləri işlədilir */ }

const {
  Client, GatewayIntentBits: I, Events, ActivityType, SlashCommandBuilder, InteractionContextType, MessageFlags,
  PermissionFlagsBits: P, ChannelType, ActionRowBuilder, ButtonBuilder, ButtonStyle
} = require("discord.js");
const { baslangicYaz, kart, RENG, duymeler, IMZA, GITHUB, VERSIYA } = require("./imza");

if (!process.env.DISCORD_TOKEN) {
  console.error("❌ DISCORD_TOKEN tapılmadı. .env.example faylını .env adı ilə köçür və tokeni yaz.");
  process.exit(1);
}

const client = new Client({ intents: [I.Guilds] });
// Baza lazım deyil: ayarlar düymənin öz ID-sində saxlanır (bilet:ac:<rol>:<kateqoriya>)
const SAHIB = /Bilet sahibi: (\d+)/;
const xeta = (i, t) => i[i.deferred ? "editReply" : "reply"]({ embeds: [kart(RENG.xeta).setDescription(`❌ ${t}`)], flags: MessageFlags.Ephemeral });
const emr = (ad, t, icaze) => { const b = new SlashCommandBuilder().setName(ad).setDescription(t).setContexts(InteractionContextType.Guild); if (icaze) b.setDefaultMemberPermissions(icaze); return b; };

const EMRLER = {
  "bilet-panel": {
    data: emr("bilet-panel", "Bu kanala bilet açma paneli qoy", P.ManageGuild)
      .addRoleOption((o) => o.setName("destek_rolu").setDescription("Biletləri görəcək rol").setRequired(true))
      .addChannelOption((o) => o.setName("kateqoriya").setDescription("Biletlər hansı kateqoriyada açılsın?").addChannelTypes(ChannelType.GuildCategory))
      .addStringOption((o) => o.setName("metn").setDescription("Paneldəki yazı").setMaxLength(1000)),
    async icra(i) {
      const rol = i.options.getRole("destek_rolu"), kat = i.options.getChannel("kateqoriya");
      if (!i.guild.members.me.permissions.has(P.ManageChannels)) return xeta(i, "Mənə **Manage Channels** icazəsi lazımdır.");
      const e = kart(RENG.esas)
        .setTitle("🎫 Dəstək")
        .setDescription(i.options.getString("metn") ?? "Sualın, şikayətin və ya təklifin var?\nAşağıdakı düyməyə bas, sənin üçün şəxsi kanal açılacaq.");
      const duyme = new ButtonBuilder().setCustomId(`bilet:ac:${rol.id}:${kat?.id ?? "0"}`).setLabel("Bilet aç").setEmoji("🎫").setStyle(ButtonStyle.Primary);
      await i.channel.send({ embeds: [e], components: [new ActionRowBuilder().addComponents(duyme)] });
      return i.reply({ embeds: [kart(RENG.ugur).setDescription("✅ Panel quruldu.")], flags: MessageFlags.Ephemeral });
    }
  },
  "bilet-elave": {
    data: emr("bilet-elave", "Bu biletə başqa üzv əlavə et", P.ManageChannels).addUserOption((o) => o.setName("uzv").setDescription("Kim?").setRequired(true)),
    async icra(i) {
      if (!SAHIB.test(i.channel?.topic ?? "")) return xeta(i, "Bu əmr ancaq bilet kanalında işləyir.");
      const u = i.options.getUser("uzv");
      await i.channel.permissionOverwrites.edit(u.id, { ViewChannel: true, SendMessages: true, ReadMessageHistory: true, AttachFiles: true });
      return i.reply({ embeds: [kart(RENG.ugur).setDescription(`➕ ${u} biletə əlavə olundu.`)] });
    }
  },
  haqqinda: {
    data: emr("haqqinda", "Bot və müəllif haqqında"),
    icra: (i) => i.reply({
      embeds: [kart(RENG.esas).setTitle("✦ jukslare-ticket").setThumbnail(i.client.user.displayAvatarURL()).setDescription(`**${IMZA}.**\nAçıq mənbəli dəstək bileti botu.`).addFields(
        { name: "👤 Müəllif", value: `[Jukslare](${GITHUB})`, inline: true }, { name: "📦 Versiya", value: `v${VERSIYA}`, inline: true }, { name: "📜 Lisenziya", value: "MIT", inline: true })],
      components: [duymeler()]
    })
  }
};

async function biletAc(i, rolId, katId) {
  await i.deferReply({ flags: MessageFlags.Ephemeral });
  const movcud = i.guild.channels.cache.find((c) => c.topic?.includes(`Bilet sahibi: ${i.user.id}`));
  if (movcud) return xeta(i, `Artıq açıq biletin var: ${movcud}`);
  const ad = `bilet-${i.user.username}`.toLowerCase().replace(/[^a-z0-9-]/g, "").slice(0, 90) || `bilet-${i.user.id}`;
  const kanal = await i.guild.channels.create({
    name: ad,
    type: ChannelType.GuildText,
    parent: katId !== "0" ? katId : null,
    topic: `Bilet sahibi: ${i.user.id} · ${IMZA}`,
    permissionOverwrites: [
      { id: i.guild.roles.everyone.id, deny: [P.ViewChannel] },
      { id: i.user.id, allow: [P.ViewChannel, P.SendMessages, P.ReadMessageHistory, P.AttachFiles] },
      { id: rolId, allow: [P.ViewChannel, P.SendMessages, P.ReadMessageHistory, P.ManageMessages] },
      { id: i.client.user.id, allow: [P.ViewChannel, P.SendMessages, P.ManageChannels, P.ReadMessageHistory] }
    ]
  });
  const bagla = new ButtonBuilder().setCustomId("bilet:bagla").setLabel("Bileti bağla").setEmoji("🔒").setStyle(ButtonStyle.Danger);
  await kanal.send({
    content: `${i.user} <@&${rolId}>`,
    embeds: [kart(RENG.melumat).setTitle("🎫 Yeni bilet").setDescription(`Salam, ${i.user}! Problemini ətraflı yaz, komanda tezliklə cavab verəcək.\nİş bitəndə aşağıdakı düyməyə bas.`)],
    components: [new ActionRowBuilder().addComponents(bagla)]
  });
  return i.editReply({ embeds: [kart(RENG.ugur).setDescription(`✅ Biletin açıldı: ${kanal}`)] });
}

async function biletBagla(i) {
  const sahib = SAHIB.exec(i.channel?.topic ?? "")?.[1];
  if (!sahib) return xeta(i, "Bu bilet kanalı deyil.");
  if (i.user.id !== sahib && !i.memberPermissions.has(P.ManageMessages)) return xeta(i, "Bileti ancaq onu açan və ya komanda bağlaya bilər.");
  await i.reply({ embeds: [kart(RENG.diqqet).setDescription(`🔒 ${i.user} bileti bağladı. Kanal **5 saniyəyə** silinəcək.`)] });
  setTimeout(() => i.channel.delete(`Bilet bağlandı: ${i.user.tag}`).catch(() => null), 5000);
}

client.once(Events.ClientReady, async (c) => {
  baslangicYaz(c);
  c.user.setActivity("🎫 Biletlər • by Jukslare", { type: ActivityType.Watching });
  await c.application.commands.set(Object.values(EMRLER).map((e) => e.data.toJSON())).then(() => console.log(`  ✔ ${Object.keys(EMRLER).length} əmr qeydiyyatdan keçdi`)).catch((e) => console.error("  ✖ Əmrlər:", e.message));
});

client.on(Events.InteractionCreate, async (i) => {
  try {
    if (i.isChatInputCommand()) return await EMRLER[i.commandName]?.icra(i);
    if (i.isButton() && i.customId.startsWith("bilet:")) {
      const [, emel, rol, kat] = i.customId.split(":");
      return emel === "ac" ? await biletAc(i, rol, kat) : await biletBagla(i);
    }
  } catch (e) {
    console.error("[XƏTA]", e);
    if (i.isRepliable()) await xeta(i, "Nəsə alınmadı. İcazələrimi yoxla.").catch(() => null);
  }
});

process.on("unhandledRejection", (e) => console.error("[XƏTA]", e));
client.login(process.env.DISCORD_TOKEN);
