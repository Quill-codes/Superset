"use server";

import { currentUserId } from "@/lib/auth";
import dbConnect from "@/lib/mongoose";
import WeightEntry from "@/models/WeightEntry";
import Measurement from "@/models/Measurement";
import Workout from "@/models/Workout";
import { revalidatePath } from "next/cache";

export async function logWeight(weight: number, notes?: string) {
  try {
    const userId = await currentUserId();
    if (!userId) throw new Error("Unauthorized");

    await dbConnect();
    
    await WeightEntry.create({
      userId,
      weight,
      notes,
    });

    revalidatePath("/dashboard");
    revalidatePath("/tracker");
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function logMeasurement(data: { waist?: number; chest?: number; arms?: number; shoulders?: number; thighs?: number }) {
  try {
    const userId = await currentUserId();
    if (!userId) throw new Error("Unauthorized");

    await dbConnect();
    
    await Measurement.create({
      userId,
      ...data,
    });

    revalidatePath("/dashboard");
    revalidatePath("/measurements");
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}
