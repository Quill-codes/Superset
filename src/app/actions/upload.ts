"use server";

import { currentUserId } from "@/lib/auth";
import dbConnect from "@/lib/mongoose";
import ProgressPhoto from "@/models/ProgressPhoto";
import { v2 as cloudinary } from "cloudinary";
import { revalidatePath } from "next/cache";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function uploadProgressPhoto(formData: FormData) {
  try {
    const userId = await currentUserId();
    if (!userId) throw new Error("Unauthorized");

    const file = formData.get("file") as File;
    const photoType = formData.get("photoType") as string;
    const weight = formData.get("weight");
    const notes = formData.get("notes") as string;

    if (!file) throw new Error("No file provided");

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // Upload to Cloudinary using a stream
    const uploadResult = await new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        { folder: `superset/progress_photos/${userId}` },
        (error, result) => {
          if (error) return reject(error);
          resolve(result);
        }
      );
      uploadStream.end(buffer);
    }) as any;

    await dbConnect();

    await ProgressPhoto.create({
      userId,
      imageUrl: uploadResult.secure_url,
      photoType,
      weight: weight ? Number(weight) : undefined,
      notes,
    });

    revalidatePath("/dashboard");
    revalidatePath("/photos");
    return { success: true, url: uploadResult.secure_url };
  } catch (error: any) {
    console.error("Upload error:", error);
    return { success: false, error: error.message };
  }
}
