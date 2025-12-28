import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // ✅ SAFE JSON PARSE
  const getUserFromStorage = () => {
    try {
      const data = localStorage.getItem("user");
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error("Invalid user data in localStorage. Clearing...");
      localStorage.removeItem("user");
      localStorage.removeItem("token");
      return null;
    }
  };

  const [user, setUser] = useState(getUserFromStorage());

  const login = (companyId, email) => {
    const data = {
      email,
      role: "admin", // admin | manager | user
      companyId,
    };

    localStorage.setItem("token", "cloud-jwt-token");
    localStorage.setItem("user", JSON.stringify(data));
    setUser(data);
  };

  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
