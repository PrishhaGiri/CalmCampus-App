import mongoose from "mongoose";

const activitySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    checkInId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Mood",
      default: null,
    },

    activity: {
      type: String,
      required: true,
      enum: [
        "Deep Breathing Exercise",
        "Guided Meditation",
        "Go for a Walk",
        "Dance It Out",
        "Venting Journal",
        "Gratitude Journal",
        "Coffee Break",
        "Talk to Someone",
        "Calm Companion",
      ],
    },

    mood: {
      type: String,
      enum: [
        "Stressed",
        "Lonely",
        "Sad",
        "Happy",
        "Angry",
        "Not Sure",
        null,
      ],
      default: null,
    },

    durationSeconds: {
      type: Number,
      min: 0,
      max: 86400,
      default: null,
    },

    completionId: {
      type: String,
      required: true,
      maxlength: 100,
    },

    completedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

activitySchema.index({
  user: 1,
  completedAt: -1,
});

activitySchema.index(
  { user: 1, completionId: 1 },
  { unique: true }
);

const Activity = mongoose.model(
  "Activity",
  activitySchema
);

export default Activity;