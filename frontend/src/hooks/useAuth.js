// src/hooks/useAuth.js
// ----------------------------------------------------
// Hook de conveniencia para consumir el AuthContext.
// En lugar de importar useContext + AuthContext en cada componente,
// importamos directamente useAuth().
// ----------------------------------------------------
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export function useAuth() {
  return useContext(AuthContext);
}
