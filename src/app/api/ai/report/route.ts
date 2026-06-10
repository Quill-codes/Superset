import { NextResponse } from "next/server";
import { currentUserId } from "@/lib/auth";
import dbConnect from "@/lib/mongoose";
import User from "@/models/User";
import WeightEntry from "@/models/WeightEntry";
import AIReport from "@/models/AIReport";
import { generateObject } from "ai";
import { google } from "@ai-sdk/google";
import { z } from "zod";

export async function POST(req: Request) {
  try {
    const userId = await currentUserId();
    if (!userId) return new NextResponse("Unauthorized", { status: 401 });

    await dbConnect();
    const user = await User.findById(userId);
    const weights = await WeightEntry.find({ userId }).sort({ date: -1 }).limit(30);

    const prompt = `
      User: ${user.name}, Age: ${user.age}, Goal: ${user.goal}, Goal Weight: ${user.goalWeight}
      Recent weights (latest first): ${weights.map(w => w.weight).join(", ")}
      
      Generate a progress report based on this data. Analyze if they are making progress towards their goal.
    `;

    const { object } = await generateObject({
      model: google("gemini-1.5-flash"),
      schema: z.object({
        summary: z.string(),
        strengths: z.string(),
        issues: z.string(),
        recommendation: z.string(),
        category: z.enum([
          "Excellent Progress",
          "Good Progress",
          "Plateau Detected",
          "Excess Fat Gain Risk",
          "Needs More Data",
        ]),
      }),
      prompt,
    });

    const report = await AIReport.create({
      userId,
      reportType: "weekly",
      ...object,
    });

    return NextResponse.json(report);
  } catch (error: any) {
    console.error("AI Report Error:", error);
    return new NextResponse(error.message, { status: 500 });
  }
}
