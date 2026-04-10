const { Telegraf } = require('telegraf')

const bot = new Telegraf(process.env.BOT_TOKEN)

// القائمة الرئيسية
bot.start((ctx) => {
  ctx.reply("📚 Main Menu", {
    reply_markup: {
      inline_keyboard: [
        [{ text: "Reading Comprehension 📖", callback_data: "reading" }]
      ]
    }
  })
})

// قائمة القراءة
bot.action("reading", (ctx) => {
  ctx.editMessageText("اختر الموديل:", {
    reply_markup: {
      inline_keyboard: [
        [{ text: "Model 1", callback_data: "m1" }],
        [{ text: "Model 2", callback_data: "m2" }],
        [{ text: "Model 3", callback_data: "m3" }],
        [{ text: "⬅ رجوع", callback_data: "back" }]
      ]
    }
  })
})

// النماذج
bot.action("m1", (ctx) => ctx.reply("📘 Model 1"))
bot.action("m2", (ctx) => ctx.reply("📘 Model 2"))
bot.action("m3", (ctx) => ctx.reply("📘 Model 3"))

// الرجوع
bot.action("back", (ctx) => {
  ctx.editMessageText("📚 Main Menu", {
    reply_markup: {
      inline_keyboard: [
        [{ text: "Reading Comprehension 📖", callback_data: "reading" }]
      ]
    }
  })
})

// تشغيل البوت
bot.launch()
console.log("Bot is running...")
