import { createContext, useContext, useEffect, useState } from "react";
import {
  loginUser as loginUserService,
  registerUser as registerUserService,
  logoutUser as logoutUserService,
  getMyProfile,
} from "../services/authService";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem("nova_user");
    return storedUser ? JSON.parse(storedUser) : null;
  });

  const [token, setToken] = useState(() => localStorage.getItem("nova_token"));

  const [loading, setLoading] = useState(false);

  const [authChecking, setAuthChecking] = useState(true);

  // Login
  const login = async (credentials) => {
    setLoading(true);

    try {
      const response = await loginUserService(credentials);

      const { token: accessToken, user: userData } = response.data;

      localStorage.setItem("nova_token", accessToken);
      localStorage.setItem("nova_user", JSON.stringify(userData));

      setToken(accessToken);
      setUser(userData);

      return { success: true };
    } catch (error) {
      return {
        success: false,
        message:
          error.response?.data?.message || "Login failed. Please try again.",
      };
    } finally {
      setLoading(false);
    }
  };

  // Register
  const register = async (userData) => {
    setLoading(true);

    try {
      await registerUserService(userData);

      return { success: true };
    } catch (error) {
      return {
        success: false,
        message:
          error.response?.data?.message ||
          "Registration failed. Please try again.",
      };
    } finally {
      setLoading(false);
    }
  };

  // Logout
  const logout = async () => {
    try {
      if (token) {
        await logoutUserService();
      }
    } catch (error) {
      console.error("Logout API error:", error);
    } finally {
      localStorage.removeItem("nova_token");
      localStorage.removeItem("nova_user");

      setToken(null);
      setUser(null);
    }
  };

  useEffect(() => {
    const verifySession = async () => {
      const storedToken = localStorage.getItem("nova_token");

      if (!storedToken) {
        setAuthChecking(false);
        return;
      }

      try {
        const response = await getMyProfile();

        setUser(response.data.user);
        setToken(storedToken);

        localStorage.setItem("nova_user", JSON.stringify(response.data.user));
      } catch (error) {
        localStorage.removeItem("nova_token");
        localStorage.removeItem("nova_user");

        setToken(null);
        setUser(null);
      } finally {
        setAuthChecking(false);
      }
    };

    verifySession();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        authChecking,
        isAuthenticated: Boolean(token && user),
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook
export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
};
