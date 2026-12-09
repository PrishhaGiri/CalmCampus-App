import express from "express";
import auth from "../middleware/auth.js";

import {
  createActivity,
  getMyActivities,
} from "../controllers/activity.js";

const router = express.Router();

router.post("/", auth, createActivity);

router.get("/mine", auth, getMyActivities);

export default router;