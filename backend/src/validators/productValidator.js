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

export const validateUpdateProduct = (req, res, next) => {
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

  const allowedFields = [
    "name",
    "description",
    "price",
    "compareAtPrice",
    "category",
    "images",
    "sizes",
    "colors",
    "stock",
    "isFeatured",
    "isActive",
  ];

  const hasInvalidField = Object.keys(req.body).some(
    (field) => !allowedFields.includes(field),
  );

  if (hasInvalidField) {
    return res.status(400).json({
      success: false,
      message: "Request contains unsupported fields",
    });
  }

  if (Object.keys(req.body).length === 0) {
    return res.status(400).json({
      success: false,
      message: "Please provide at least one field to update",
    });
  }

  if (name !== undefined) {
    if (
      typeof name !== "string" ||
      name.trim().length < 2 ||
      name.trim().length > 100
    ) {
      return res.status(400).json({
        success: false,
        message: "Product name must be between 2 and 100 characters",
      });
    }

    req.body.name = name.trim();
  }

  if (description !== undefined) {
    if (typeof description !== "string" || !description.trim()) {
      return res.status(400).json({
        success: false,
        message: "Description must be a non-empty string",
      });
    }

    req.body.description = description.trim();
  }

  if (category !== undefined) {
    if (typeof category !== "string" || !category.trim()) {
      return res.status(400).json({
        success: false,
        message: "Category must be a non-empty string",
      });
    }

    req.body.category = category.trim();
  }

  if (
    price !== undefined &&
    (typeof price !== "number" || !Number.isFinite(price) || price < 0)
  ) {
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

  // Validate the final price relationship when either price changes.
  const finalPrice = price;
  const finalCompareAtPrice = compareAtPrice;

  if (
    finalPrice !== undefined &&
    finalCompareAtPrice !== undefined &&
    finalCompareAtPrice !== null &&
    finalCompareAtPrice <= finalPrice
  ) {
    return res.status(400).json({
      success: false,
      message: "Compare-at price must be greater than selling price",
    });
  }

  next();
};

export const validateProductQuery = (req, res, next) => {
  const { page, limit, category, minPrice, maxPrice, search, sort } = req.query;

  // Validate pagination.
  if (page !== undefined) {
    if (!/^[1-9]\d*$/.test(page)) {
      return res.status(400).json({
        success: false,
        message: "Page must be a positive integer",
      });
    }
  }

  if (limit !== undefined) {
    if (!/^[1-9]\d*$/.test(limit) || Number(limit) > 50) {
      return res.status(400).json({
        success: false,
        message: "Limit must be between 1 and 50",
      });
    }
  }

  // Validate category and search.
  for (const [field, value] of Object.entries({ category, search })) {
    if (value !== undefined) {
      if (typeof value !== "string" || !value.trim()) {
        return res.status(400).json({
          success: false,
          message: `${field} must be a non-empty string`,
        });
      }
    }
  }

  // Validate prices.
  for (const [field, value] of Object.entries({ minPrice, maxPrice })) {
    if (value !== undefined) {
      const parsedValue = Number(value);

      if (
        typeof value !== "string" ||
        value.trim() === "" ||
        !Number.isFinite(parsedValue) ||
        parsedValue < 0
      ) {
        return res.status(400).json({
          success: false,
          message: `${field} must be a valid non-negative number`,
        });
      }
    }
  }

  if (
    minPrice !== undefined &&
    maxPrice !== undefined &&
    Number(minPrice) > Number(maxPrice)
  ) {
    return res.status(400).json({
      success: false,
      message: "Minimum price cannot exceed maximum price",
    });
  }

  // Validate sorting.
  const allowedSortOptions = [
    "newest",
    "oldest",
    "price_low",
    "price_high",
    "name_asc",
    "name_desc",
  ];

  if (sort !== undefined && !allowedSortOptions.includes(sort)) {
    return res.status(400).json({
      success: false,
      message: "Invalid sort option",
    });
  }

  next();
};
