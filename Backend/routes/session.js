import express from "express";

import auth from "../middleware/auth.js";

import {
  createSession,
  getMySessions,
} from "../controllers/session.js";

const router = express.Router();

router.post("/", auth, createSession);

router.get("/mine", auth, getMySessions);

export default router;