import mongoose, { Schema, Document } from "mongoose";

export interface IProgressPhoto extends Document {
  userId: mongoose.Types.ObjectId;
  imageUrl: string;
  photoType: "front" | "side" | "back";
  weight?: number;
  notes?: string;
  date: Date;
  createdAt: Date;
  updatedAt: Date;
}

const ProgressPhotoSchema: Schema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    imageUrl: { type: String, required: true },
    photoType: { type: String, enum: ["front", "side", "back"], required: true },
    weight: { type: Number },
    notes: { type: String },
    date: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export default mongoose.models.ProgressPhoto ||
  mongoose.model<IProgressPhoto>("ProgressPhoto", ProgressPhotoSchema);
