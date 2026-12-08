import api from "./api";

// Fetch products for admin management
export const getAdminProducts = async (params = {}) => {
  const response = await api.get("/products", { params });
  return response.data;
};

// Create a product
export const createProduct = async (productData) => {
  const response = await api.post("/products", productData);
  return response.data;
};

// Update a product
export const updateProduct = async (id, productData) => {
  const response = await api.put(`/products/${id}`, productData);
  return response.data;
};

// Delete a product
export const deleteProduct = async (id) => {
  const response = await api.delete(`/products/${id}`);
  return response.data;
};
