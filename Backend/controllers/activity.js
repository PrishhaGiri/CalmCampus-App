import mongoose from "mongoose";
import Activity from "../models/activity.js";
import Mood from "../models/mood.js";

const allowedActivities = [
  "Deep Breathing Exercise",
  "Guided Meditation",
  "Go for a Walk",
  "Dance It Out",
  "Venting Journal",
  "Gratitude Journal",
  "Coffee Break",
  "Talk to Someone",
  "Calm Companion",
];

const allowedMoods = [
  "Stressed",
  "Lonely",
  "Sad",
  "Happy",
  "Angry",
  "Not Sure",
];

// Save completed activity
export const createActivity = async (req, res) => {
  try {
    const {
      activity,
      checkInId = null,
      mood = null,
      durationSeconds = null,
      completionId,
    } = req.body || {};

    if (!allowedActivities.includes(activity)) {
      return res.status(400).json({
        message: "Please provide a valid activity.",
      });
    }

    if (
      typeof completionId !== "string" ||
      !completionId.trim() ||
      completionId.length > 100
    ) {
      return res.status(400).json({
        message: "Invalid completion identifier.",
      });
    }

    let normalizedMood =
      mood === "Exam Stress" ? "Stressed" : mood;

    if (
      normalizedMood !== null &&
      !allowedMoods.includes(normalizedMood)
    ) {
      return res.status(400).json({
        message: "Invalid mood.",
      });
    }

    if (
      durationSeconds !== null &&
      (
        !Number.isInteger(durationSeconds) ||
        durationSeconds < 0 ||
        durationSeconds > 86400
      )
    ) {
      return res.status(400).json({
        message: "Invalid activity duration.",
      });
    }

    // Verify that the check-in belongs to this user
    if (checkInId !== null) {
      if (
        !mongoose.isObjectIdOrHexString(checkInId)
      ) {
        return res.status(400).json({
          message: "Invalid check-in identifier.",
        });
      }

      const checkIn = await Mood.findOne({
        _id: checkInId,
        user: req.user._id,
      });

      if (!checkIn) {
        return res.status(404).json({
          message: "Check-in not found.",
        });
      }

      normalizedMood =
        checkIn.mood === "Exam Stress"
          ? "Stressed"
          : checkIn.mood;
    }

    // Avoid duplicate activity records
    const existingActivity = await Activity.findOne({
      user: req.user._id,
      completionId,
    });

    if (existingActivity) {
      return res.status(200).json({
        message: "Activity already recorded.",
        activity: existingActivity,
      });
    }

    const savedActivity = await Activity.create({
      user: req.user._id,
      checkInId,
      activity,
      mood: normalizedMood,
      durationSeconds,
      completionId,
    });

    return res.status(201).json({
      message: "Activity saved successfully!",
      activity: savedActivity,
    });
  } catch (error) {
    if (error.code === 11000) {
      const existingActivity = await Activity.findOne({
        user: req.user._id,
        completionId: req.body?.completionId,
      }).catch(() => null);

      if (existingActivity) {
        return res.status(200).json({
          message: "Activity already recorded.",
          activity: existingActivity,
        });
      }
    }

    console.error(
      "Create activity error:",
      error.message
    );

    return res.status(500).json({
      message: "Unable to save activity.",
    });
  }
};

// Retrieve the logged-in user's activity history
export const getMyActivities = async (req, res) => {
  try {
    const activities = await Activity.find({
      user: req.user._id,
    })
      .sort({ completedAt: -1 })
      .select(
        "activity mood checkInId durationSeconds completedAt"
      )
      .lean();

    return res.status(200).json({
      activities,
    });
  } catch (error) {
    console.error(
      "Get activities error:",
      error.message
    );

    return res.status(500).json({
      message: "Unable to retrieve activities.",
    });
  }
};