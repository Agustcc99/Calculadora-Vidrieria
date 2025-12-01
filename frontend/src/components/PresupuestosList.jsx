// src/components/PresupuestosList.jsx
// ----------------------------------------------------
// Lista de presupuestos guardados en MongoDB.
// Permite:
//  - ver fecha, tipo de vidrio, medidas, m² y precio final
//  - copiar el presupuesto al portapapeles
//  - reenviar por WhatsApp
//  - eliminar presupuesto
// ----------------------------------------------------
import { useEffect, useState } from "react";
import { apiFetch } from "../api/httpClient";
import styles from "../styles/Listas.module.css";

// Texto que se copia al portapapeles
function generarTextoDesdePresupuesto(p) {
  const vidrio = p.tipoVidrio;
  const grosorTexto = vidrio.grosor ? ` ${vidrio.grosor}` : "";

  return `Presupuesto Vidriería Villarroel:
Medidas: ${p.alto.toFixed(2)}m x ${p.ancho.toFixed(2)}m
Vidrio: ${vidrio.nombre}${grosorTexto}
Metros cuadrados: ${p.m2.toFixed(2)}
Precio cliente: $${p.precioCliente.toFixed(2)}`;
}

// Texto que se envía por WhatsApp
function generarWhatsAppDesdePresupuesto(p) {
  const vidrio = p.tipoVidrio;
  const grosorTexto = vidrio.grosor ? ` ${vidrio.grosor}` : "";

  return `Hola! Te paso tu presupuesto:

Vidrio: ${vidrio.nombre}${grosorTexto}
Medidas: ${p.alto.toFixed(2)}m x ${p.ancho.toFixed(2)}m
m2: ${p.m2.toFixed(2)}
Precio final: $${p.precioCliente.toFixed(2)}

Cualquier consulta estoy a disposición.`;
}

function PresupuestosList() {
  const [presupuestos, setPresupuestos] = useState([]);
  const [mensaje, setMensaje] = useState("");

  const cargarPresupuestos = async () => {
    try {
      const data = await apiFetch("/api/presupuestos");
      setPresupuestos(data);
    } catch (error) {
      console.error(error);
      setMensaje(error.message);
    }
  };

  useEffect(() => {
    cargarPresupuestos();

    // Cuando se dispara el evento "presupuesto:creado" refrescamos la lista
    const handler = () => {
      cargarPresupuestos();
    };

    window.addEventListener("presupuesto:creado", handler);

    return () => {
      window.removeEventListener("presupuesto:creado", handler);
    };
  }, []);

  const handleCopiar = async p => {
    try {
      await navigator.clipboard.writeText(generarTextoDesdePresupuesto(p));
      setMensaje("Presupuesto copiado al portapapeles.");
    } catch (error) {
      setMensaje("No se pudo copiar.");
    }
  };

  const handleWhatsApp = p => {
    const mensaje = generarWhatsAppDesdePresupuesto(p);
    const url = `https://wa.me/?text=${encodeURIComponent(mensaje)}`;
    window.open(url, "_blank");
  };

  const handleEliminar = async id => {
    if (!confirm("¿Eliminar este presupuesto?")) return;
    try {
      await apiFetch(`/api/presupuestos/${id}`, { method: "DELETE" });
      setMensaje("Presupuesto eliminado.");
      cargarPresupuestos();
    } catch (error) {
      setMensaje(error.message);
    }
  };

  return (
    <div className={`card shadow-sm ${styles.card}`}>
      <div className="card-body">
        <h2 className="h5 mb-3">Presupuestos guardados</h2>

        {mensaje && <div className="alert alert-info py-2">{mensaje}</div>}

        <div className="table-responsive">
          <table className="table table-sm align-middle">
            <thead>
              <tr>
                <th>Fecha</th>
                <th>Vidrio</th>
                <th>Medidas</th>
                <th>m²</th>
                <th>Precio cliente</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {presupuestos.map(p => (
                <tr key={p._id}>
                  <td>
                    {new Date(p.fecha || p.createdAt).toLocaleDateString()}
                  </td>
                  <td>
                    {p.tipoVidrio?.nombre}{" "}
                    {p.tipoVidrio?.grosor && (
                      <span className="text-muted">
                        ({p.tipoVidrio.grosor})
                      </span>
                    )}
                  </td>
                  <td>
                    {p.alto.toFixed(2)}m x {p.ancho.toFixed(2)}m
                  </td>
                  <td>{p.m2.toFixed(2)}</td>
                  <td>${p.precioCliente.toFixed(2)}</td>
                  <td>
                    <div className="btn-group btn-group-sm">
                      <button
                        className="btn btn-outline-secondary"
                        onClick={() => handleCopiar(p)}
                      >
                        Copiar
                      </button>
                      <button
                        className="btn btn-outline-success"
                        onClick={() => handleWhatsApp(p)}
                      >
                        WhatsApp
                      </button>
                      <button
                        className="btn btn-outline-danger"
                        onClick={() => handleEliminar(p._id)}
                      >
                        Eliminar
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {presupuestos.length === 0 && (
                <tr>
                  <td colSpan="6" className="text-muted">
                    No hay presupuestos guardados.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default PresupuestosList;
