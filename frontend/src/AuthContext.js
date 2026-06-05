import React, { createContext, useContext, useState, useEffect } from "react";
import { fetchProfile } from "./api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("popx_token");
    if (token) {
      fetchProfile()
        .then((res) => setUser(res.data))
        .catch(() => localStorage.removeItem("popx_token"))
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  const login = (token, userData) => {
    localStorage.setItem("popx_token", token);
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem("popx_token");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
