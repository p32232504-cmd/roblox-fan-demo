const express = require("express");
const TelegramBot = require("node-telegram-bot-api");

const app = express();
app.use(express.json());

const TOKEN = process.env.BOT_TOKEN;
const CHAT_ID = process.env.CHAT_ID;

if (!TOKEN || !CHAT_ID) {
  throw new Error("BOT_TOKEN yoki CHAT_ID sozlanmagan");
}

const bot = new TelegramBot(TOKEN);

app.post("/send", async (req, res) => {
  try {
    const { username, message } = req.body;

    if (
      typeof username !== "string" ||
      typeof message !== "string" ||
      username.length > 50 ||
      message.length > 500
    ) {
      return res.status(400).json({ error: "Noto'g'ri ma'lumot" });
    }

    await bot.sendMessage(
      CHAT_ID,
      "Yangi demo xabar!\nUsername: " +
      username +
      "\nXabar: " +
      message
    );

    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: "Xabar yuborilmadi" });
  }
});

app.get("/", (req, res) => {
  res.send("Telegram demo server ishlayapti!");
});

app.listen(process.env.PORT || 3000);
