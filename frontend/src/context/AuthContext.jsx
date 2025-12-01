// src/context/AuthContext.jsx
// ----------------------------------------------------
// Contexto global de autenticación.
// Maneja:
//  - user: datos del usuario autenticado
//  - loading: estado inicial mientras se verifica la sesión
//  - authError: errores de login
//  - login(): realiza el POST /api/auth/login
//  - logout(): realiza el POST /api/auth/logout
// ----------------------------------------------------
import { createContext, useEffect, useState } from "react";
import { apiFetch } from "../api/httpClient";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null); // { id, username, role }
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState("");

  // Verifica si hay sesión activa al cargar la app
  useEffect(() => {
    const checkSession = async () => {
      try {
        const data = await apiFetch("/api/auth/me");
        setUser(data);
      } catch (error) {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    checkSession();
  }, []);

  const login = async (username, password) => {
    setAuthError("");
    try {
      const data = await apiFetch("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ username, password })
      });
      setUser(data.user);
      return true;
    } catch (error) {
      setAuthError(error.message);
      return false;
    }
  };

  const logout = async () => {
    try {
      await apiFetch("/api/auth/logout", { method: "POST" });
    } catch (e) {
      // aunque falle el llamado, limpiamos igual el estado local
    }
    setUser(null);
  };

  const value = {
    user,
    loading,
    authError,
    login,
    logout
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
