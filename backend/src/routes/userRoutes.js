import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import {
  getMyProfile,
  updateMyProfile,
  changeMyPassword,
} from "../controllers/userController.js";

import {
  validateUpdateProfile,
  validateChangePassword,
} from "../validators/userValidator.js";

const router = express.Router();

router.get("/me", protect, getMyProfile);

router.put("/me", protect, validateUpdateProfile, updateMyProfile);

router.put("/me/password", protect, validateChangePassword, changeMyPassword);

export default router;
