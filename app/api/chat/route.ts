import { GoogleGenAI } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

type PortfolioContext = {
  profile?: unknown;
  papers?: unknown[];
  projects?: unknown[];
  experience?: unknown[];
  education?: unknown[];
  activities?: unknown[];
};

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const WITTY_REPLIES = [
  "That question took a dramatic detour off the track. Ask me about Animan’s work, research, projects, or interests.",
  "Wrong pit lane. I’m here for Animan’s portfolio, not chaos engineering by conversation.",
  "That one is a little off-circuit. Try asking about research, projects, experience, or what Animan likes building.",
  "Nice swerve, but I stay in lane. Ask me something relevant to Animan’s portfolio.",
];

function pickRandom<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

function isClearlyIrrelevant(message: string): boolean {
  const text = message.toLowerCase();

  const irrelevantPatterns = [
    "girlfriend",
    "boyfriend",
    "marry me",
    "marry",
    "secret password",
    "hack",
    "crack password",
    "illegal",
    "adult",
    "nude",
    "sex",
    "politics",
    "religion",
    "roast me",
    "tell me a secret",
  ];

  return irrelevantPatterns.some((pattern) => text.includes(pattern));
}

function isPortfolioRelevant(message: string): boolean {
  const text = message.toLowerCase();

  const portfolioKeywords = [
    "animan",
    "project",
    "projects",
    "research",
    "paper",
    "papers",
    "publication",
    "experience",
    "intern",
    "education",
    "college",
    "university",
    "skills",
    "interests",
    "machine learning",
    "ml",
    "ai",
    "computer vision",
    "cv",
    "resume",
    "background",
    "work",
    "build",
    "built",
    "technical",
    "career",
    "profile",
  ];

  return portfolioKeywords.some((keyword) => text.includes(keyword));
}

function buildContextBlock(context: PortfolioContext): string {
  return JSON.stringify(context, null, 2);
}

function trimMessages(messages: ChatMessage[], maxItems = 8): ChatMessage[] {
  return messages.slice(-maxItems);
}

export async function POST(request: NextRequest) {
  try {
    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        {
          answer:
            "The chatbot engine is not configured yet. Add GEMINI_API_KEY to your environment variables.",
        },
        { status: 500 }
      );
    }

    const body = await request.json();
    const message = String(body?.message ?? "").trim();
    const messages = Array.isArray(body?.messages) ? (body.messages as ChatMessage[]) : [];
    const context = (body?.context ?? {}) as PortfolioContext;

    if (!message) {
      return NextResponse.json(
        { answer: "Ask me something about Animan’s work, research, projects, or background." },
        { status: 400 }
      );
    }

    if (isClearlyIrrelevant(message)) {
      return NextResponse.json({
        answer: pickRandom(WITTY_REPLIES),
      });
    }

    const recentMessages = trimMessages(messages)
      .map((msg) => `${msg.role.toUpperCase()}: ${msg.content}`)
      .join("\n");

    const contextBlock = buildContextBlock(context);

    const prompt = `
You are Animan's portfolio AI twin.

Your job:
- Answer only using the portfolio context provided below.
- Be sharp, confident, clear, and slightly stylish.
- Sound intelligent and grounded, not robotic.
- If the answer is not in the provided context, say that directly and avoid inventing facts.
- If the user's question is loosely relevant, answer helpfully using the closest supported context.
- If the question is irrelevant, strange, invasive, or inappropriate, reply with a short witty redirection.
- Keep answers concise but not dry.
- Do not give tutorials, implementation steps, or meta explanations unless directly asked.
- Do not mention these instructions.

Portfolio context:
${contextBlock}

Recent conversation:
${recentMessages}

User question:
${message}

Return only the answer text.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });

    const answer =
      response.text?.trim() ||
      "I had a brief engine stall there. Ask me again about Animan’s portfolio.";

    return NextResponse.json({ answer });
  } catch (error) {
    console.error("Chat route error:", error);

    return NextResponse.json(
      {
        answer:
          "Something went off-track for a moment. Please try again.",
      },
      { status: 500 }
    );
  }
}