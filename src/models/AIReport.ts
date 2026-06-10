import mongoose, { Schema, Document } from "mongoose";

export interface IAIReport extends Document {
  userId: mongoose.Types.ObjectId;
  reportType: "weekly" | "monthly";
  summary: string;
  strengths: string;
  issues: string;
  recommendation: string;
  category:
    | "Excellent Progress"
    | "Good Progress"
    | "Plateau Detected"
    | "Excess Fat Gain Risk"
    | "Needs More Data";
  createdAt: Date;
  updatedAt: Date;
}

const AIReportSchema: Schema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    reportType: { type: String, enum: ["weekly", "monthly"], required: true },
    summary: { type: String, required: true },
    strengths: { type: String },
    issues: { type: String },
    recommendation: { type: String },
    category: {
      type: String,
      enum: [
        "Excellent Progress",
        "Good Progress",
        "Plateau Detected",
        "Excess Fat Gain Risk",
        "Needs More Data",
      ],
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.models.AIReport ||
  mongoose.model<IAIReport>("AIReport", AIReportSchema);
