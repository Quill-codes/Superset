import mongoose, { Schema, Document } from "mongoose";

export interface IWeightEntry extends Document {
  userId: mongoose.Types.ObjectId;
  weight: number;
  notes?: string;
  date: Date;
  createdAt: Date;
  updatedAt: Date;
}

const WeightEntrySchema: Schema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    weight: { type: Number, required: true },
    notes: { type: String },
    date: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export default mongoose.models.WeightEntry ||
  mongoose.model<IWeightEntry>("WeightEntry", WeightEntrySchema);
