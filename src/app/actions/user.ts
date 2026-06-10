"use server";

import { currentUserId } from "@/lib/auth";
import dbConnect from "@/lib/mongoose";
import User from "@/models/User";
import { revalidatePath } from "next/cache";

export async function completeOnboarding(formData: FormData) {
  try {
    const userId = await currentUserId();
    if (!userId) throw new Error("Unauthorized");

    await dbConnect();

    const age = formData.get("age");
    const gender = formData.get("gender");
    const height = formData.get("height");
    const currentWeight = formData.get("currentWeight");
    const goalWeight = formData.get("goalWeight");
    const goal = formData.get("goal");

    await User.findByIdAndUpdate(userId, {
      age: Number(age),
      gender: gender as string,
      height: Number(height),
      currentWeight: Number(currentWeight),
      goalWeight: Number(goalWeight),
      goal: goal as string,
      onboardingCompleted: true,
    });

    revalidatePath("/dashboard");
    return { success: true };
  } catch (error: any) {
    console.error("Onboarding error:", error);
    return { success: false, error: error.message };
  }
}
