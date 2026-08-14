import { createFileRoute } from "@tanstack/react-router";
import { createHash, timingSafeEqual } from "crypto";

const GATEWAY_URL = "https://connector-gateway.lovable.dev/telegram";

function deriveTelegramWebhookSecret(telegramApiKey: string): string {
  return createHash("sha256")
    .update(`telegram-webhook:${telegramApiKey}`)
    .digest("base64url");
}

function safeEqual(a: string, b: string): boolean {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  return left.length === right.length && timingSafeEqual(left, right);
}

const WELCOME = [
  "<b>Welcome to BEAUTIFUL ✨</b>",
  "",
  "Elite elegance, pocket-friendly prices — premium anti-tarnish jewelry.",
  "",
  "To place an order, please reply with:",
  "1️⃣ The piece or bundle you want",
  "2️⃣ Your full name",
  "3️⃣ Delivery address + pincode",
  "4️⃣ Phone number",
  "",
  "Our concierge will confirm your order and share payment details shortly.",
].join("\n");

const ACK = [
  "Thank you! 💎 Your message has reached the BEAUTIFUL concierge.",
  "We'll verify the details and get back to you shortly.",
].join("\n");

export const Route = createFileRoute("/api/public/telegram/webhook")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const TELEGRAM_API_KEY = process.env["TELEGRAM_API_KEY"];
        const LOVABLE_API_KEY = process.env["LOVABLE_API_KEY"];
        if (!TELEGRAM_API_KEY || !LOVABLE_API_KEY) {
          return new Response("Not configured", { status: 500 });
        }

        const expected = deriveTelegramWebhookSecret(TELEGRAM_API_KEY);
        const actual = request.headers.get("X-Telegram-Bot-Api-Secret-Token") ?? "";
        if (!safeEqual(actual, expected)) {
          return new Response("Unauthorized", { status: 401 });
        }

        const update = await request.json();
        const message = update.message ?? update.edited_message;
        const chatId = message?.chat?.id;
        if (!chatId) return Response.json({ ok: true, ignored: true });

        const text: string = message?.text ?? "";
        const reply = text.trim().startsWith("/start") ? WELCOME : ACK;

        const res = await fetch(`${GATEWAY_URL}/sendMessage`, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${LOVABLE_API_KEY}`,
            "X-Connection-Api-Key": TELEGRAM_API_KEY,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ chat_id: chatId, text: reply, parse_mode: "HTML" }),
        });

        if (!res.ok) {
          const body = await res.text();
          console.error(`Telegram sendMessage failed [${res.status}]: ${body}`);
        }

        return Response.json({ ok: true });
      },
    },
  },
});
