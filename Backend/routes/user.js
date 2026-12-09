import express from "express";

import { signup, login } from "../controllers/user.js";

import {
  publicProfile,
  updateProfile,
} from "../controllers/profile.js";

import auth from "../middleware/auth.js";

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);

router.get("/me", auth, (req, res) => {
  res.json({
    user: publicProfile(req.user),
  });
});

router.patch("/me", auth, updateProfile);

export default router;
