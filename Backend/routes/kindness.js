
// Backend/routes/kindness.js

import express from "express";

import {
  createKindness,
  getMyKindness,
} from "../controllers/kindness.js";

import auth from "../middleware/auth.js";

const router = express.Router();

router.post("/", auth, createKindness);

router.get("/mine", auth, getMyKindness);

export default router;
