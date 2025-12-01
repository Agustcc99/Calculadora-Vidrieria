// src/api/httpClient.js
// ----------------------------------------------------
// Wrapper para fetch que:
//  - Preconfigura la URL base de la API
//  - Envía siempre las cookies con credentials: "include"
//  - Maneja los errores devolviendo mensajes claros.
// ----------------------------------------------------
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

export async function apiFetch(path, options = {}) {
  const headers = new Headers(options.headers || {});
  if (!headers.has("Content-Type") && options.body) {
    headers.set("Content-Type", "application/json");
  }

  const config = {
    ...options,
    headers,
    credentials: "include" // 👈 importante para enviar cookies httpOnly
  };

  const res = await fetch(`${API_URL}${path}`, config);

  if (!res.ok) {
    let errorMessage = "Error en la petición";
    try {
      const data = await res.json();
      errorMessage = data.message || errorMessage;
    } catch (e) {
      // ignoramos si no hay JSON
    }
    throw new Error(errorMessage);
  }

  // En algunos casos puede no haber body (ej: 204)
  const text = await res.text();
  return text ? JSON.parse(text) : null;
}
