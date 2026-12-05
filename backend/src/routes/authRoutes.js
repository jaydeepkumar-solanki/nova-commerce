import express from "express";
import { registerUser, loginUser } from "../controllers/authController.js";
import {
  validateRegister,
  validateLogin,
} from "../validators/authValidator.js";
import { protect, authorizeRoles } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/admin-test", protect, authorizeRoles("admin"), (req, res) => {
  return res.status(200).json({
    success: true,
    message: "Welcome to the admin area",
    data: {
      user: req.user,
    },
  });
});

// Customer registration
router.post("/register", validateRegister, registerUser);

// Customer login
router.post("/login", validateLogin, loginUser);

export default router;
