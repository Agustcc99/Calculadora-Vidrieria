// src/components/LoginForm.jsx
// ----------------------------------------------------
// Formulario de login simple.
// Usa el hook useAuth() para ejecutar login().
// ----------------------------------------------------
import { useState } from "react";
import { useAuth } from "../hooks/useAuth";

function LoginForm() {
  const { login, authError } = useAuth();
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("admin123");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    await login(username, password);
    setLoading(false);
  };

  return (
    <div className="card shadow-sm" style={{ maxWidth: 400, width: "100%" }}>
      <div className="card-body">
        <h2 className="h5 mb-3 text-center">Login Vidriería</h2>
        {authError && (
          <div className="alert alert-danger py-2">{authError}</div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Usuario</label>
            <input
              type="text"
              className="form-control"
              value={username}
              onChange={e => setUsername(e.target.value)}
              autoComplete="username"
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Contraseña</label>
            <input
              type="password"
              className="form-control"
              value={password}
              onChange={e => setPassword(e.target.value)}
              autoComplete="current-password"
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary w-100"
            disabled={loading}
          >
            {loading ? "Ingresando..." : "Ingresar"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default LoginForm;
