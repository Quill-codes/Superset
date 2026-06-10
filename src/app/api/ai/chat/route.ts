import { streamText } from 'ai';
import { google } from '@ai-sdk/google';
import { currentUserId } from "@/lib/auth";
import dbConnect from "@/lib/mongoose";
import User from "@/models/User";

export const maxDuration = 30;

export async function POST(req: Request) {
  try {
    const userId = await currentUserId();
    if (!userId) return new Response("Unauthorized", { status: 401 });

    const { messages } = await req.json();

    await dbConnect();
    const user = await User.findById(userId);

    const systemPrompt = `You are a fitness coach AI for an app called Superset.
    The user you are talking to is named ${user.name}, goal: ${user.goal}, current weight goal: ${user.goalWeight}.
    Be helpful, direct, and encouraging. Do not give dangerous medical advice.`;

    const result = await streamText({
      model: google('gemini-1.5-flash'),
      system: systemPrompt,
      messages,
    });

    return result.toTextStreamResponse();
  } catch (error: any) {
    console.error("AI Chat Error:", error);
    return new Response(error.message, { status: 500 });
  }
}
