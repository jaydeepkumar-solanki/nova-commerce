import api from "./api";

// Register a new customer
export const registerUser = async (userData) => {
  const response = await api.post("/auth/register", userData);
  return response.data;
};

// Login an existing customer
export const loginUser = async (credentials) => {
  const response = await api.post("/auth/login", credentials);
  return response.data;
};

// Get the currently authenticated user's profile
export const getMyProfile = async () => {
  const response = await api.get("/users/me");
  return response.data;
};

// Logout the currently authenticated user
export const logoutUser = async () => {
  const response = await api.post("/auth/logout");
  return response.data;
};
