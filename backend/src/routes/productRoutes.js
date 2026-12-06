import express from "express";

import {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} from "../controllers/productController.js";

import { protect, authorizeRoles } from "../middleware/authMiddleware.js";

import {
  validateCreateProduct,
  validateUpdateProduct,
  validateProductQuery,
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
router.get("/", validateProductQuery, getAllProducts);

// Get Single Produtc
router.get("/:id", getProductById);

// Update Product only Admin
router.put(
  "/:id",
  protect,
  authorizeRoles("admin"),
  validateUpdateProduct,
  updateProduct,
);

// Delete Product only Admin
router.delete("/:id", protect, authorizeRoles("admin"), deleteProduct);

export default router;
