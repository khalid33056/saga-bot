import { Telegraf } from "telegraf";


const BOT_TOKEN = process.env.BOT_TOKEN;
const WEBAPP_URL = "https://studio-2395272314-6b0a7.web.app";
const CHANNEL_URL = "https://t.me/Sagacommunity";
const COMMUNITY_URL = "https://t.me/sagacommunityChat";

if (!BOT_TOKEN) {
  throw new Error("❌ BOT_TOKEN missing in environment variables!");
}

const bot = new Telegraf(BOT_TOKEN);

// 🟢 Start command
bot.start((ctx) => {
  const firstName = ctx.from.first_name || "Player";
  const username = ctx.from.username ? `(@${ctx.from.username})` : "";

  ctx.replyWithPhoto(
    { url: "https://iili.io/KZeKG6b.png" },
    {
      caption: `
👋 *Hey ${firstName} ${username}!*
Welcome to *🎮 Reward Saga* — the most exciting TON reward journey!

✨ *Here’s what you can do inside the game:*

🎟️ *Earn Tickets* — Complete tasks, use promo codes, and invite friends.  
💰 *Join Giveaways* — Win real TON-based rewards!  
🗓️ *Daily Check-in* — Claim daily tickets and unlock bonuses.  
👥 *Invite Friends* — Get extra tickets for every new player.

🔥 *Ready to start your earning adventure?*
👇 Tap “Open Game” below and register:
      `,
      parse_mode: "Markdown",
      reply_markup: {
        inline_keyboard: [
          [{ text: "🎮 Open Game", web_app: { url: WEBAPP_URL } }],
          [{ text: "📢 Join Channel", url: CHANNEL_URL }],
          [{ text: "💬 Join Community", url: COMMUNITY_URL }],
        ],
      },
    }
  );
});

// 👉 Webhook handler for Vercel
export default async function handler(req, res) {
  try {
    await bot.handleUpdate(req.body);
    res.status(200).send("OK");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error handling update");
  }
}


