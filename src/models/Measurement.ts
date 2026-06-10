import mongoose, { Schema, Document } from "mongoose";

export interface IMeasurement extends Document {
  userId: mongoose.Types.ObjectId;
  waist?: number;
  chest?: number;
  arms?: number;
  shoulders?: number;
  thighs?: number;
  date: Date;
  createdAt: Date;
  updatedAt: Date;
}

const MeasurementSchema: Schema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    waist: { type: Number },
    chest: { type: Number },
    arms: { type: Number },
    shoulders: { type: Number },
    thighs: { type: Number },
    date: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export default mongoose.models.Measurement ||
  mongoose.model<IMeasurement>("Measurement", MeasurementSchema);
