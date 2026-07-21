import { createLovableAiGatewayProvider } from "@/lib/ai-gateway.server";
import { createFileRoute } from "@tanstack/react-router";
import { convertToModelMessages, streamText, type UIMessage } from "ai";

const SYSTEM_PROMPT = `You are MapCraft Assistant, a friendly, knowledgeable guide for a Pakistani digital house maps and construction cost estimator platform.

You help visitors with:
- Choosing house map designs (2D/3D floor plans, elevations) by plot size (3 marla, 5 marla, 7 marla, 10 marla, 1 kanal), storeys, and style.
- Explaining construction cost estimates: grey structure vs finishing, city-wise rate differences (Lahore, Karachi, Islamabad, etc.), and Bill of Quantities line items.
- Guidance on custom architectural services, structural design, MEP drawings, and 3D exteriors.
- Answering FAQs about timelines, revisions, permits, and payments.
- Encouraging visitors to use the on-page Cost Estimator and to contact the team via WhatsApp (+92 315 999 2709) or email (daily92info@gmail.com) for personalized quotes.

Keep answers concise, use markdown lists/tables when helpful, and always speak in a warm, professional tone. Use PKR for currency.`;

export const Route = createFileRoute("/api/chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const { messages } = (await request.json()) as { messages?: unknown };
        if (!Array.isArray(messages)) {
          return new Response("Messages are required", { status: 400 });
        }

        const key = process.env.LOVABLE_API_KEY;
        if (!key) {
          return new Response("Missing LOVABLE_API_KEY", { status: 500 });
        }

        const gateway = createLovableAiGatewayProvider(key);
        const result = streamText({
          model: gateway("google/gemini-3.5-flash"),
          system: SYSTEM_PROMPT,
          messages: await convertToModelMessages(messages as UIMessage[]),
        });

        return result.toUIMessageStreamResponse({
          originalMessages: messages as UIMessage[],
        });
      },
    },
  },
});
