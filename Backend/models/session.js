import mongoose from "mongoose";

const sessionSchema = new mongoose.Schema(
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

    activities: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Activity",
      },
    ],

    kindnessActions: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Kindness",
      },
    ],

    feeling: {
      type: String,
      enum: [
        "worse",
        "same",
        "better",
        "much-better",
        null,
      ],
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

sessionSchema.index({
  user: 1,
  completedAt: -1,
});

sessionSchema.index(
  { user: 1, completionId: 1 },
  { unique: true }
);

sessionSchema.index(
  { user: 1, checkInId: 1 },
  {
    unique: true,
    partialFilterExpression: {
      checkInId: { $type: "objectId" },
    },
  }
);

export default mongoose.model(
  "WellnessSession",
  sessionSchema
);