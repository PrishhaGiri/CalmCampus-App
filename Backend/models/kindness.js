
// Backend/models/kindness.js

import mongoose from "mongoose";

const kindnessSchema = new mongoose.Schema(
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

    kindnessType: {
      type: String,
      enum: [
        "affirmation",
        "comfort",
        "time",
        "gifts",
        "service",
        "unsure",
      ],
      required: true,
    },

    shareMethod: {
      type: String,
      enum: ["copied", "share-completed"],
      required: true,
    },

    completionId: {
      type: String,
      required: true,
      maxlength: 100,
    },
  },
  {
    timestamps: true,
  }
);

kindnessSchema.index({ user: 1, createdAt: -1 });

kindnessSchema.index(
  { user: 1, completionId: 1 },
  { unique: true }
);

const Kindness = mongoose.model("Kindness", kindnessSchema);

export default Kindness;
