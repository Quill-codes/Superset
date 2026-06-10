import mongoose, { Schema, Document } from "mongoose";

export interface IExercise {
  exerciseName: string;
  sets: number;
  reps: number;
  weight: number;
}

export interface IWorkout extends Document {
  userId: mongoose.Types.ObjectId;
  workoutDate: Date;
  exercises: IExercise[];
  createdAt: Date;
  updatedAt: Date;
}

const ExerciseSchema: Schema = new Schema({
  exerciseName: { type: String, required: true },
  sets: { type: Number, required: true },
  reps: { type: Number, required: true },
  weight: { type: Number, required: true },
});

const WorkoutSchema: Schema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    workoutDate: { type: Date, default: Date.now },
    exercises: [ExerciseSchema],
  },
  { timestamps: true }
);

export default mongoose.models.Workout ||
  mongoose.model<IWorkout>("Workout", WorkoutSchema);
