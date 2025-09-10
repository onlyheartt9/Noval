import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const deepseek = new OpenAI({
  apiKey: process.env.DEEPSEEK_API_KEY,
  baseURL: "https://api.deepseek.com/v1",
});

export async function POST(request: NextRequest) {
  try {
    const { messages, model = "deepseek-chat" } = await request.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json(
        { error: "消息格式不正确" },
        { status: 400 }
      );
    }

    const response = await deepseek.chat.completions.create({
      model,
      messages,
      temperature: 0.7,
      max_tokens: 2000,
    });

    const content = response.choices[0]?.message?.content || "";
    const usage = response.usage;

    return NextResponse.json({
      content,
      usage: usage ? {
        prompt_tokens: usage.prompt_tokens,
        completion_tokens: usage.completion_tokens,
        total_tokens: usage.total_tokens,
      } : undefined,
    });
  } catch (error) {
    console.error("DeepSeek API调用失败:", error);
    return NextResponse.json(
      { error: "API调用失败" },
      { status: 500 }
    );
  }
}
