import express from "express";

import {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
} from "../controllers/productController.js";

import { protect, authorizeRoles } from "../middleware/authMiddleware.js";

import {
  validateCreateProduct,
  validateUpdateProduct,
} from "../validators/productValidator.js";

const router = express.Router();

router.post(
  "/",
  protect,
  authorizeRoles("admin"),
  validateCreateProduct,
  createProduct,
);

// Get All Products
router.get("/", getAllProducts);

// Get Single Produtc
router.get("/:id", getProductById);

//
router.put(
  "/:id",
  protect,
  authorizeRoles("admin"),
  validateUpdateProduct,
  updateProduct,
);

export default router;
