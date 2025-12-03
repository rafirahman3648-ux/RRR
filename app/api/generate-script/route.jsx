import { GENERATE_SCRIPT_PROMPT } from "@/services/Prompt";
import { NextResponse } from "next/server";
import OpenAI from "openai";

export const openai = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: process.env.OPENROUTER_API_KEY,
});

export async function POST(req) {
  try {
    const body = await req.json();
    const topic = body?.topic;

    if (!topic) {
      return NextResponse.json(
        { error: "Topic is required!" },
        { status: 400 }
      );
    }

    const PROMPT = GENERATE_SCRIPT_PROMPT.replace("{topic}", topic);

    const completion = await openai.chat.completions.create({
      model: "google/gemma-3-27b-it:free",
      messages: [{ role: "user", content: PROMPT }],
      temperature: 0.8,
      max_tokens: 500,
    });

    const result = completion.choices[0]?.message?.content;

    return NextResponse.json({ result });
  } catch (error) {
    console.error("Error generating script:", error);
    return NextResponse.json(
      { error: "Failed to generate video script." },
      { status: 500 }
    );
  }
}
