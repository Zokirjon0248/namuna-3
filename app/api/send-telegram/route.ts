export async function POST(request: Request) {
  try {
    const { message, name, phone } = await request.json()

    // Replace with your actual Telegram Bot Token and Chat ID
    const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN
    const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID

    if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) {
      console.error("[v0] Missing Telegram configuration")
      return Response.json({ error: "Telegram configuration missing" }, { status: 500 })
    }

    const formattedMessage = `
📋 <b>Yangi Buyurtma</b>

👤 <b>Ism:</b> ${name}
📞 <b>Telefon:</b> ${phone}
⏰ <b>Vaqt:</b> ${new Date().toLocaleString("uz-UZ")}
    `.trim()

    const response = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID,
        text: formattedMessage,
        parse_mode: "HTML",
      }),
    })

    if (!response.ok) {
      throw new Error("Telegram API error")
    }

    return Response.json({ success: true })
  } catch (error) {
    console.error("[v0] Telegram error:", error)
    return Response.json({ error: "Failed to send message" }, { status: 500 })
  }
}
