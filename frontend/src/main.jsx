// src/main.jsx
// ----------------------------------------------------
// Punto de entrada del frontend.
// Renderiza <App /> dentro de #root y envuelve todo con AuthProvider.
// ----------------------------------------------------
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";

// CSS de Bootstrap global
import "bootstrap/dist/css/bootstrap.min.css";

import { AuthProvider } from "./context/AuthContext.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </React.StrictMode>
);
