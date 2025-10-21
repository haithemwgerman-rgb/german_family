import { Client, GatewayIntentBits, PermissionsBitField } from "discord.js";
import dotenv from "dotenv";

dotenv.config();
const client = new Client({ intents: [GatewayIntentBits.Guilds] });

client.on("clientReady", async () => {
  console.log(`✅ Logged in as ${client.user.tag}`);

  const guild = client.guilds.cache.get(process.env.GUILD_ID);
  if (!guild) return console.log("❌ السيرفر غير موجود أو البوت مش داخله.");

  console.log("🧹 حذف كل الرومات والرتب القديمة...");
  for (const channel of guild.channels.cache.values()) await channel.delete().catch(() => {});
  for (const role of guild.roles.cache.values())
    if (role.name !== "@everyone") await role.delete().catch(() => {});

  console.log("👑 إنشاء الرتب...");
  const rolesData = [
    { name: "Founder", color: "#e74c3c", perms: ["Administrator"] },
    { name: "Vice Founder", color: "#e67e22", perms: ["ManageGuild", "ManageRoles", "ManageChannels"] },
    { name: "Manager", color: "#9b59b6", perms: ["ManageRoles", "ManageChannels"] },
    { name: "Senior Admin", color: "#2980b9", perms: ["KickMembers", "BanMembers", "ManageMessages"] },
    { name: "Admin", color: "#27ae60", perms: ["KickMembers", "ManageMessages"] },
    { name: "Moderator+", color: "#f1c40f", perms: ["MuteMembers", "ManageMessages"] },
    { name: "Moderator", color: "#f39c12", perms: ["MuteMembers"] },
    { name: "Helper+", color: "#2ecc71", perms: [] },
    { name: "Helper", color: "#58d68d", perms: [] },
    { name: "Trial Staff", color: "#bdc3c7", perms: [] },
    { name: "Bot Manager", color: "#34495e", perms: ["ManageGuild"] },
    { name: "German Family Member", color: "#95a5a6", perms: [] },
  ];

  const adminRoles = {};
  for (const role of rolesData.reverse()) {
    const r = await guild.roles.create({
      name: role.name,
      color: role.color,
      permissions: role.perms.map(p => PermissionsBitField.Flags[p]),
      reason: "Setup German Family Roles",
    });
    adminRoles[role.name] = r;
  }

  const familyRoles = [
    "الجد", "الجدة", "الأب", "الأم", "الخال", "الخالة", "العم", "العمة",
    "الأخ الكبير", "الأخ الأوسط", "الأخ الصغير", "الابن الكبير",
    "الابن الأوسط", "الابن الصغير", "German Baby"
  ];
  for (const fr of familyRoles) {
    await guild.roles.create({ name: fr, color: "#808080" });
  }

  console.log("🏠 إنشاء الكاتيجوريات والرومات...");

  const adminCat = await guild.channels.create({ name: "👑 قسم الإدارة العليا", type: 4 });
  await guild.channels.create({ name: "📜│إعلانات-الإدارة", parent: adminCat.id });
  await guild.channels.create({ name: "🧠│نقاشات-الإدارة", parent: adminCat.id });
  await guild.channels.create({ name: "🧾│سجلات-الترقيات", parent: adminCat.id });
  await guild.channels.create({ name: "🚨│بلاغات-وملاحظات", parent: adminCat.id });

  const orgCat = await guild.channels.create({ name: "💼 قسم التنظيم والإشراف", type: 4 });
  await guild.channels.create({ name: "🧩│مهام-الإداريين", parent: orgCat.id });
  await guild.channels.create({ name: "📊│تقييمات-النشاط", parent: orgCat.id });
  await guild.channels.create({ name: "📁│ارشيف-المخالفات", parent: orgCat.id });

  const famCat = await guild.channels.create({ name: "👨‍👩‍👧‍👦 قسم العائلة", type: 4 });
  await guild.channels.create({ name: "🏡│قوانين-العائلة", parent: famCat.id });
  await guild.channels.create({ name: "📰│أخبار-العائلة", parent: famCat.id });
  await guild.channels.create({ name: "💬│شات-العائلة", parent: famCat.id });
  await guild.channels.create({ name: "🎉│الفعاليات", parent: famCat.id });
  await guild.channels.create({ name: "🧭│اقتراحاتكم", parent: famCat.id });

  const actCat = await guild.channels.create({ name: "😎 قسم الترفيه", type: 4 });
  await guild.channels.create({ name: "🤣│النكت-والفرفشة", parent: actCat.id });
  await guild.channels.create({ name: "📸│صوركم-الأسطورية", parent: actCat.id });
  await guild.channels.create({ name: "🎵│ميوزك-بوت", parent: actCat.id });
  await guild.channels.create({ name: "🎮│ألعاب-وتحديات", parent: actCat.id });

  const voiceCat = await guild.channels.create({ name: "🔊 الصوتيات", type: 4 });
  await guild.channels.create({ name: "🎤│جلسة-العائلة", type: 2, parent: voiceCat.id });
  await guild.channels.create({ name: "🗣️│اجتماع-الادارة", type: 2, parent: voiceCat.id });
  await guild.channels.create({ name: "🎧│سهرات-وترفيه", type: 2, parent: voiceCat.id });

  const regCat = await guild.channels.create({ name: "🧾 قسم التسجيل والتفعيل", type: 4 });
  await guild.channels.create({ name: "🧾│تفعيل-العضوية", parent: regCat.id });
  await guild.channels.create({ name: "📋│طلبات-الانضمام", parent: regCat.id });
  await guild.channels.create({ name: "📢│إعلان-القبول", parent: regCat.id });

  console.log("✅ تم إنشاء السيرفر بنجاح يا زعيم 🇩🇪");
});

client.login(process.env.TOKEN);
