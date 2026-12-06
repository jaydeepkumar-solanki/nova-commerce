import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import {
  getMyProfile,
  updateMyProfile,
} from "../controllers/userController.js";
import { validateUpdateProfile } from "../validators/userValidator.js";

const router = express.Router();

router.get("/me", protect, getMyProfile);

router.put("/me", protect, validateUpdateProfile, updateMyProfile);

export default router;
