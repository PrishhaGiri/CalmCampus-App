
import mongoose from "mongoose";

const moodSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    mood: {
      type: String,
      required: true,
      enum: [
        "Stressed",
        "Exam Stress",
        "Lonely",
        "Sad",
        "Happy",
        "Angry",
        "Not Sure",
      ],
    },
  },
  {
    timestamps: true,
  }
);

moodSchema.index({ user: 1, createdAt: -1 });

const Mood = mongoose.model("Mood", moodSchema);

export default Mood;
