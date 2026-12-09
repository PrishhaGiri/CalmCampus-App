
// Backend/controllers/kindness.js

import mongoose from "mongoose";
import Kindness from "../models/kindness.js";
import Mood from "../models/mood.js";

const KINDNESS_TYPES = [
  "affirmation",
  "comfort",
  "time",
  "gifts",
  "service",
  "unsure",
];

const SHARE_METHODS = [
  "copied",
  "share-completed",
];

export const createKindness = async (req, res) => {
  try {
    const {
      kindnessType,
      shareMethod,
      checkInId = null,
      completionId,
    } = req.body;

    if (!KINDNESS_TYPES.includes(kindnessType)) {
      return res.status(400).json({
        message: "Invalid kindness type.",
      });
    }

    if (!SHARE_METHODS.includes(shareMethod)) {
      return res.status(400).json({
        message: "Invalid share method.",
      });
    }

    if (
      typeof completionId !== "string" ||
      !completionId.trim() ||
      completionId.length > 100
    ) {
      return res.status(400).json({
        message: "Invalid completion ID.",
      });
    }

    if (checkInId !== null) {
      if (!mongoose.isObjectIdOrHexString(checkInId)) {
        return res.status(400).json({
          message: "Invalid check-in ID.",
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
    }

    const existingKindness = await Kindness.findOne({
      user: req.user._id,
      completionId,
    });

    if (existingKindness) {
      return res.status(200).json({
        message: "Kindness action already recorded.",
        kindness: existingKindness,
      });
    }

    const kindness = await Kindness.create({
      user: req.user._id,
      checkInId,
      kindnessType,
      shareMethod,
      completionId,
    });

    return res.status(201).json({
      message: "Kindness action recorded successfully.",
      kindness,
    });
  } catch (error) {
    if (error.code === 11000) {
      const existingKindness = await Kindness.findOne({
        user: req.user._id,
        completionId: req.body.completionId,
      });

      if (existingKindness) {
        return res.status(200).json({
          message: "Kindness action already recorded.",
          kindness: existingKindness,
        });
      }
    }

    console.error("Create kindness error:", error);

    return res.status(500).json({
      message: "Unable to record kindness action.",
    });
  }
};

export const getMyKindness = async (req, res) => {
  try {
    const kindness = await Kindness.find({
      user: req.user._id,
    })
      .sort({ createdAt: -1 })
      .select("kindnessType shareMethod checkInId createdAt")
      .lean();

    return res.status(200).json({
      kindness,
    });
  } catch (error) {
    console.error("Get kindness error:", error);

    return res.status(500).json({
      message: "Unable to retrieve kindness history.",
    });
  }
};
