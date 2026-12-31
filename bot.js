import TelegramBot from "node-telegram-bot-api";

const TOKEN = process.env.BOT_TOKEN; // Lấy từ @BotFather
const MINI_APP_URL = "https://may-dao-vang-miniapp.vercel.app";

if (!TOKEN) {
  console.error("Thiếu BOT_TOKEN");
  process.exit(1);
}

const bot = new TelegramBot(TOKEN, { polling: true });

bot.onText(/\/start(?:\s+(.+))?/, async (msg, match) => {
  const chatId = msg.chat.id;
  const refParam = match?.[1] || "";

  const text =
    "🪙 *GOLD MINING*\n\n" +
    "⛏️ Hệ thống đào vàng tự động đã sẵn sàng.\n" +
    "💰 Số dư được tự động cộng theo chu kỳ 24 giờ.\n" +
    (refParam ? `👥 Mã mời: \`${refParam}\`\n` : "") +
    "\nNhấn nút bên dưới để mở Mini App.";

  await bot.sendMessage(chatId, text, {
    parse_mode: "Markdown",
    reply_markup: {
      inline_keyboard: [
        [{ text: "⛏️ MỞ GOLD MINING", web_app: { url: MINI_APP_URL } }]
      ]
    }
  });
});
