import express from "express";

import { createProduct } from "../controllers/productController.js";

import { protect, authorizeRoles } from "../middleware/authMiddleware.js";

import { validateCreateProduct } from "../validators/productValidator.js";

const router = express.Router();

router.post(
  "/",
  protect,
  authorizeRoles("admin"),
  validateCreateProduct,
  createProduct,
);

export default router;
