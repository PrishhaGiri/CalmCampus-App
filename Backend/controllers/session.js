import mongoose from "mongoose";

import WellnessSession from "../models/session.js";
import Mood from "../models/mood.js";
import Activity from "../models/activity.js";
import Kindness from "../models/kindness.js";

export const createSession = async (req, res) => {
  try {
    const {
      checkInId = null,
      feeling = null,
      completionId,
    } = req.body;

    const userId = req.user._id;

    const allowedFeelings = [
      "worse",
      "same",
      "better",
      "much-better",
      null,
    ];

    if (!allowedFeelings.includes(feeling)) {
      return res.status(400).json({
        message: "Invalid reflection feeling.",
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

    if (
      checkInId !== null &&
      !mongoose.isObjectIdOrHexString(checkInId)
    ) {
      return res.status(400).json({
        message: "Invalid check-in ID.",
      });
    }

    const existingSession =
      await WellnessSession.findOne({
        user: userId,
        completionId,
      });

    if (existingSession) {
      return res.status(200).json({
        message: "Session already completed.",
        session: existingSession,
      });
    }

    let mood = null;
    let activities = [];
    let kindnessActions = [];

    if (checkInId) {
      const checkIn = await Mood.findOne({
        _id: checkInId,
        user: userId,
      });

      if (!checkIn) {
        return res.status(404).json({
          message: "Check-in not found.",
        });
      }

      const previousSession =
        await WellnessSession.findOne({
          user: userId,
          checkInId,
        });

      if (previousSession) {
        return res.status(200).json({
          message: "Session already completed.",
          session: previousSession,
        });
      }

      mood =
        checkIn.mood === "Exam Stress"
          ? "Stressed"
          : checkIn.mood;

      const [activityRecords, kindnessRecords] =
        await Promise.all([
          Activity.find({
            user: userId,
            checkInId,
          }).select("_id"),

          Kindness.find({
            user: userId,
            checkInId,
          }).select("_id"),
        ]);

      activities = activityRecords.map(
        (record) => record._id
      );

      kindnessActions = kindnessRecords.map(
        (record) => record._id
      );
    }

    const session = await WellnessSession.create({
      user: userId,
      checkInId,
      mood,
      activities,
      kindnessActions,
      feeling,
      completionId,
      completedAt: new Date(),
    });

    return res.status(201).json({
      message: "Wellness session completed.",
      session,
    });
  } catch (error) {
    if (error.code === 11000) {
      try {
        const conditions = [
          { completionId: req.body.completionId },
        ];

        if (req.body.checkInId) {
          conditions.push({
            checkInId: req.body.checkInId,
          });
        }

        const session =
          await WellnessSession.findOne({
            user: req.user._id,
            $or: conditions,
          });

        if (session) {
          return res.status(200).json({
            message: "Session already completed.",
            session,
          });
        }
      } catch (lookupError) {
        console.error(
          "Session lookup error:",
          lookupError
        );
      }
    }

    console.error("Create session error:", error);

    return res.status(500).json({
      message: "Unable to save wellness session.",
    });
  }
};

export const getMySessions = async (req, res) => {
  try {
    const sessions = await WellnessSession.find({
      user: req.user._id,
    })
      .sort({ completedAt: -1 })
      .select(
        "checkInId mood activities kindnessActions feeling completedAt"
      )
      .populate(
        "activities",
        "activity mood durationSeconds completedAt"
      )
      .populate(
        "kindnessActions",
        "kindnessType shareMethod createdAt"
      )
      .lean();

    return res.status(200).json({
      sessions,
    });
  } catch (error) {
    console.error("Get sessions error:", error);

    return res.status(500).json({
      message: "Unable to retrieve wellness sessions.",
    });
  }
};