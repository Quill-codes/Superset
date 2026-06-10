import mongoose, { Schema, Document } from "mongoose";

export interface IUser extends Document {
  name: string;
  email: string;
  password?: string;
  image?: string;
  age?: number;
  gender?: string;
  height?: number; // in cm
  currentWeight?: number; // in kg or lbs
  goalWeight?: number;
  goal?: "Build Muscle" | "Lose Fat" | "Recomposition";
  onboardingCompleted: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String }, // Optional for OAuth users
    image: { type: String },
    age: { type: Number },
    gender: { type: String },
    height: { type: Number },
    currentWeight: { type: Number },
    goalWeight: { type: Number },
    goal: {
      type: String,
      enum: ["Build Muscle", "Lose Fat", "Recomposition"],
    },
    onboardingCompleted: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.models.User || mongoose.model<IUser>("User", UserSchema);
