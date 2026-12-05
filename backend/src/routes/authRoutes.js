import express from "express";
import { registerUser, loginUser } from "../controllers/authController.js";
import {
  validateRegister,
  validateLogin,
} from "../validators/authValidator.js";

const router = express.Router();

// Customer registration
router.post("/register", validateRegister, registerUser);

// Customer login
router.post("/login", validateLogin, loginUser);

export default router;
