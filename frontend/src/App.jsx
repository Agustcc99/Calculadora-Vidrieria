// src/App.jsx
// ----------------------------------------------------
// Layout principal de la SPA.
// Si el usuario NO está autenticado -> muestra LoginForm.
// Si está autenticado -> muestra el panel con:
//   - Calculadora de presupuestos
//   - Gestor de tipos de vidrio
//   - Lista de presupuestos guardados
// ----------------------------------------------------
import { useAuth } from "./hooks/useAuth";
import LoginForm from "./components/LoginForm";
import CalculadoraPresupuesto from "./components/CalculadoraPresupuesto";
import VidriosManager from "./components/VidriosManager";
import PresupuestosList from "./components/PresupuestosList";
import styles from "./styles/Layout.module.css";

function App() {
  const { user, loading, logout } = useAuth();

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border" role="status" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className={styles.authContainer}>
        <LoginForm />
      </div>
    );
  }

  return (
    <div className={styles.appContainer}>
      <header className="d-flex justify-content-between align-items-center p-3 border-bottom bg-light">
        <h1 className="h4 m-0">Panel Vidriería</h1>
        <div>
          <span className="me-3 text-muted">Hola, {user.username}</span>
          <button className="btn btn-outline-danger btn-sm" onClick={logout}>
            Cerrar sesión
          </button>
        </div>
      </header>

      <main className="container py-4">
        <div className="row g-4">
          <div className="col-lg-6">
            <CalculadoraPresupuesto />
          </div>
          <div className="col-lg-6">
            <VidriosManager />
          </div>
        </div>

        <hr className="my-4" />

        <PresupuestosList />
      </main>
    </div>
  );
}

export default App;
