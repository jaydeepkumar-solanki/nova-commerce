import Product from "../models/Product.js";

export const createProduct = async (req, res) => {
  try {
    const {
      name,
      description,
      price,
      compareAtPrice,
      category,
      images,
      sizes,
      colors,
      stock,
      isFeatured,
      isActive,
    } = req.body;

    const product = await Product.create({
      name: name.trim(),
      description: description.trim(),
      price,
      compareAtPrice,
      category: category.trim(),
      images,
      sizes,
      colors,
      stock,
      isFeatured,
      isActive,
    });

    return res.status(201).json({
      success: true,
      message: "Product created successfully",
      data: {
        product,
      },
    });
  } catch (error) {
    console.error("Create product error:", error);

    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    return res.status(500).json({
      success: false,
      message: "Something went wrong while creating product",
    });
  }
};
