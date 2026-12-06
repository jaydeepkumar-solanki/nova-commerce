export const validateCreateProduct = (req, res, next) => {
  const {
    name,
    description,
    price,
    category,
    images,
    sizes,
    colors,
    stock,
    compareAtPrice,
    isFeatured,
    isActive,
  } = req.body;

  if (!name || !description || price === undefined || !category) {
    return res.status(400).json({
      success: false,
      message: "Name, description, price and category are required",
    });
  }

  if (
    typeof name !== "string" ||
    typeof description !== "string" ||
    typeof category !== "string"
  ) {
    return res.status(400).json({
      success: false,
      message: "Name, description and category must be strings",
    });
  }

  if (
    name.trim().length < 2 ||
    name.trim().length > 100 ||
    !description.trim() ||
    !category.trim()
  ) {
    return res.status(400).json({
      success: false,
      message: "Please provide valid product details",
    });
  }

  if (typeof price !== "number" || !Number.isFinite(price) || price < 0) {
    return res.status(400).json({
      success: false,
      message: "Price must be a valid non-negative number",
    });
  }

  if (
    compareAtPrice !== undefined &&
    compareAtPrice !== null &&
    (typeof compareAtPrice !== "number" ||
      !Number.isFinite(compareAtPrice) ||
      compareAtPrice < 0)
  ) {
    return res.status(400).json({
      success: false,
      message: "Compare-at price must be a valid non-negative number",
    });
  }

  if (
    compareAtPrice !== undefined &&
    compareAtPrice !== null &&
    compareAtPrice <= price
  ) {
    return res.status(400).json({
      success: false,
      message: "Compare-at price must be greater than selling price",
    });
  }

  if (stock !== undefined && (!Number.isInteger(stock) || stock < 0)) {
    return res.status(400).json({
      success: false,
      message: "Stock must be a non-negative integer",
    });
  }

  for (const [field, value] of Object.entries({ images, sizes, colors })) {
    if (
      value !== undefined &&
      (!Array.isArray(value) ||
        !value.every((item) => typeof item === "string"))
    ) {
      return res.status(400).json({
        success: false,
        message: `${field} must be an array of strings`,
      });
    }
  }

  for (const [field, value] of Object.entries({ isFeatured, isActive })) {
    if (value !== undefined && typeof value !== "boolean") {
      return res.status(400).json({
        success: false,
        message: `${field} must be a boolean`,
      });
    }
  }

  next();
};
