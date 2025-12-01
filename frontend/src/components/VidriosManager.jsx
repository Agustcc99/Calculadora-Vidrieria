// src/components/VidriosManager.jsx
// ----------------------------------------------------
// Gestor de tipos de vidrio:
//  - Lista todos los vidrios
//  - Permite crear, editar y eliminar
//  - Se integra con la calculadora a través de la API
// ----------------------------------------------------
import { useEffect, useState } from "react";
import { apiFetch } from "../api/httpClient";
import styles from "../styles/Listas.module.css";

function VidriosManager() {
  const [vidrios, setVidrios] = useState([]);
  const [form, setForm] = useState({ nombre: "", grosor: "", precioM2: "" });
  const [editId, setEditId] = useState(null);
  const [mensaje, setMensaje] = useState("");

  const cargarVidrios = async () => {
    try {
      const data = await apiFetch("/api/vidrios");
      setVidrios(data);
    } catch (error) {
      console.error(error);
      setMensaje(error.message);
    }
  };

  useEffect(() => {
    cargarVidrios();
  }, []);

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setMensaje("");

    const body = {
      nombre: form.nombre,
      grosor: form.grosor,
      precioM2: Number(form.precioM2)
    };

    try {
      if (editId) {
        await apiFetch(`/api/vidrios/${editId}`, {
          method: "PUT",
          body: JSON.stringify(body)
        });
        setMensaje("Vidrio actualizado.");
      } else {
        await apiFetch("/api/vidrios", {
          method: "POST",
          body: JSON.stringify(body)
        });
        setMensaje("Vidrio creado.");
      }

      setForm({ nombre: "", grosor: "", precioM2: "" });
      setEditId(null);
      cargarVidrios();
    } catch (error) {
      setMensaje(error.message);
    }
  };

  const handleEditar = v => {
    setEditId(v._id);
    setForm({
      nombre: v.nombre,
      grosor: v.grosor || "",
      precioM2: v.precioM2
    });
  };

  const handleEliminar = async id => {
    if (!confirm("¿Eliminar este tipo de vidrio?")) return;
    try {
      await apiFetch(`/api/vidrios/${id}`, { method: "DELETE" });
      setMensaje("Vidrio eliminado.");
      cargarVidrios();
    } catch (error) {
      setMensaje(error.message);
    }
  };

  return (
    <div className={`card shadow-sm ${styles.card}`}>
      <div className="card-body">
        <h2 className="h5 mb-3">Tipos de Vidrio</h2>

        {mensaje && <div className="alert alert-info py-2">{mensaje}</div>}

        <form className="row g-2 mb-3" onSubmit={handleSubmit}>
          <div className="col-12">
            <label className="form-label">Nombre</label>
            <input
              name="nombre"
              className="form-control"
              value={form.nombre}
              onChange={handleChange}
            />
          </div>

          <div className="col-6">
            <label className="form-label">Grosor (opcional)</label>
            <input
              name="grosor"
              className="form-control"
              value={form.grosor}
              onChange={handleChange}
            />
          </div>

          <div className="col-6">
            <label className="form-label">Precio por m²</label>
            <input
              type="number"
              step="0.01"
              name="precioM2"
              className="form-control"
              value={form.precioM2}
              onChange={handleChange}
            />
          </div>

          <div className="col-12">
            <button type="submit" className="btn btn-primary w-100">
              {editId ? "Actualizar vidrio" : "Crear vidrio"}
            </button>
          </div>
        </form>

        <ul className="list-group">
          {vidrios.map(v => (
            <li
              key={v._id}
              className="list-group-item d-flex justify-content-between align-items-center"
            >
              <div>
                <strong>{v.nombre}</strong>{" "}
                {v.grosor && <span className="text-muted">({v.grosor})</span>}
                <div className="small text-muted">
                  ${v.precioM2} / m²
                </div>
              </div>
              <div className="btn-group btn-group-sm">
                <button
                  className="btn btn-outline-secondary"
                  onClick={() => handleEditar(v)}
                >
                  Editar
                </button>
                <button
                  className="btn btn-outline-danger"
                  onClick={() => handleEliminar(v._id)}
                >
                  Eliminar
                </button>
              </div>
            </li>
          ))}
          {vidrios.length === 0 && (
            <li className="list-group-item text-muted">
              No hay tipos de vidrio cargados.
            </li>
          )}
        </ul>
      </div>
    </div>
  );
}

export default VidriosManager;
