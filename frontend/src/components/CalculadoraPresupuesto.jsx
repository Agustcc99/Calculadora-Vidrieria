// src/components/CalculadoraPresupuesto.jsx
// ----------------------------------------------------
// Componente principal de la calculadora:
//  - Permite ingresar alto, ancho, tipo de vidrio y % de ganancia
//  - Calcula m², precio costo y precio cliente
//  - Permite guardar el presupuesto, copiarlo y enviarlo por WhatsApp
// ----------------------------------------------------
import { useEffect, useState } from "react";
import { apiFetch } from "../api/httpClient";
import styles from "../styles/Calculadora.module.css";

// Genera el texto para copiar al portapapeles
function generarMensajePresupuesto({
  alto,
  ancho,
  vidrioNombre,
  vidrioGrosor,
  m2,
  precioCliente
}) {
  const grosorTexto = vidrioGrosor ? ` ${vidrioGrosor}` : "";
  return `Presupuesto Vidriería Villarroel:
Medidas: ${alto.toFixed(2)}m x ${ancho.toFixed(2)}m
Vidrio: ${vidrioNombre}${grosorTexto}
Metros cuadrados: ${m2.toFixed(2)}
Precio cliente: $${precioCliente.toFixed(2)}`;
}

// Genera el mensaje que se envía por WhatsApp
function generarMensajeWhatsApp(p) {
  return `Hola! Te paso tu presupuesto:

Vidrio: ${p.vidrioNombre}${p.vidrioGrosor ? " " + p.vidrioGrosor : ""}
Medidas: ${p.alto.toFixed(2)}m x ${p.ancho.toFixed(2)}m
m2: ${p.m2.toFixed(2)}
Precio final: $${p.precioCliente.toFixed(2)}

Cualquier consulta estoy a disposición.`;
}

function CalculadoraPresupuesto() {
  const [vidrios, setVidrios] = useState([]);
  const [alto, setAlto] = useState("");
  const [ancho, setAncho] = useState("");
  const [tipoVidrioId, setTipoVidrioId] = useState("");
  const [porcentajeGanancia, setPorcentajeGanancia] = useState("30"); // porcentaje
  const [resultado, setResultado] = useState(null);
  const [guardando, setGuardando] = useState(false);
  const [mensaje, setMensaje] = useState("");

  // Traemos la lista de vidrios al montar el componente
  useEffect(() => {
    const cargarVidrios = async () => {
      try {
        const data = await apiFetch("/api/vidrios");
        setVidrios(data);
      } catch (error) {
        console.error(error);
      }
    };
    cargarVidrios();
  }, []);

  const vidrioSeleccionado = vidrios.find(v => v._id === tipoVidrioId);
  const precioM2 = vidrioSeleccionado?.precioM2 || 0;

  // Cuando se hace clic en "Calcular"
  const handleCalcular = e => {
    e.preventDefault();
    setMensaje("");

    const altoNum = parseFloat(alto);
    const anchoNum = parseFloat(ancho);
    const porcentajeNum = parseFloat(porcentajeGanancia);

    if (!altoNum || !anchoNum || !vidrioSeleccionado || !porcentajeNum) {
      setMensaje("Completa alto, ancho, tipo de vidrio y ganancia.");
      return;
    }

    const m2 = altoNum * anchoNum;
    const precioCosto = m2 * precioM2;
    const multiplicadorGanancia = 1 + porcentajeNum / 100;
    const precioCliente = precioCosto * multiplicadorGanancia;

    setResultado({
      alto: altoNum,
      ancho: anchoNum,
      vidrioId: vidrioSeleccionado._id,
      vidrioNombre: vidrioSeleccionado.nombre,
      vidrioGrosor: vidrioSeleccionado.grosor,
      m2,
      precioCosto,
      precioCliente,
      multiplicadorGanancia
    });
  };

  // Guarda el presupuesto en MongoDB
  const handleGuardar = async () => {
    if (!resultado) return;
    setGuardando(true);
    setMensaje("");

    try {
      const body = {
        alto: resultado.alto,
        ancho: resultado.ancho,
        tipoVidrioId: resultado.vidrioId,
        porcentajeGanancia: resultado.multiplicadorGanancia
      };

      const nuevo = await apiFetch("/api/presupuestos", {
        method: "POST",
        body: JSON.stringify(body)
      });

      setMensaje("Presupuesto guardado correctamente.");

      // Disparamos un evento global para que la lista se refresque
      window.dispatchEvent(
        new CustomEvent("presupuesto:creado", { detail: nuevo })
      );
    } catch (error) {
      setMensaje(error.message);
    } finally {
      setGuardando(false);
    }
  };

  // Copia al portapapeles el texto con los datos del presupuesto
  const handleCopiar = async () => {
    if (!resultado) return;

    const texto = generarMensajePresupuesto({
      alto: resultado.alto,
      ancho: resultado.ancho,
      vidrioNombre: resultado.vidrioNombre,
      vidrioGrosor: resultado.vidrioGrosor,
      m2: resultado.m2,
      precioCliente: resultado.precioCliente
    });

    try {
      await navigator.clipboard.writeText(texto);
      setMensaje("Presupuesto copiado al portapapeles.");
    } catch (error) {
      setMensaje("No se pudo copiar al portapapeles.");
    }
  };

  // Abre WhatsApp con el mensaje prearmado
  const handleWhatsApp = () => {
    if (!resultado) return;

    const mensaje = generarMensajeWhatsApp({
      alto: resultado.alto,
      ancho: resultado.ancho,
      vidrioNombre: resultado.vidrioNombre,
      vidrioGrosor: resultado.vidrioGrosor,
      m2: resultado.m2,
      precioCliente: resultado.precioCliente
    });

    const url = `https://wa.me/?text=${encodeURIComponent(mensaje)}`;
    window.open(url, "_blank");
  };

  return (
    <div className={`card shadow-sm ${styles.card}`}>
      <div className="card-body">
        <h2 className="h5 mb-3">Calculadora de Presupuestos</h2>

        <form className="row g-3" onSubmit={handleCalcular}>
          <div className="col-6">
            <label className="form-label">Alto (m)</label>
            <input
              type="number"
              step="0.01"
              className="form-control"
              value={alto}
              onChange={e => setAlto(e.target.value)}
            />
          </div>

          <div className="col-6">
            <label className="form-label">Ancho (m)</label>
            <input
              type="number"
              step="0.01"
              className="form-control"
              value={ancho}
              onChange={e => setAncho(e.target.value)}
            />
          </div>

          <div className="col-12">
            <label className="form-label">Tipo de vidrio</label>
            <select
              className="form-select"
              value={tipoVidrioId}
              onChange={e => setTipoVidrioId(e.target.value)}
            >
              <option value="">Seleccionar...</option>
              {vidrios.map(v => (
                <option key={v._id} value={v._id}>
                  {v.nombre} {v.grosor ? `(${v.grosor})` : ""} - ${v.precioM2} /m²
                </option>
              ))}
            </select>
          </div>

          <div className="col-6">
            <label className="form-label">Precio por m²</label>
            <input
              type="number"
              className="form-control"
              value={precioM2}
              disabled
            />
          </div>

          <div className="col-6">
            <label className="form-label">% Ganancia</label>
            <input
              type="number"
              className="form-control"
              value={porcentajeGanancia}
              onChange={e => setPorcentajeGanancia(e.target.value)}
            />
          </div>

          <div className="col-12">
            <button type="submit" className="btn btn-primary w-100">
              Calcular
            </button>
          </div>
        </form>

        {resultado && (
          <div className="mt-3">
            <h3 className="h6">Resultado</h3>
            <ul className="list-group mb-3">
              <li className="list-group-item">
                m² totales: <strong>{resultado.m2.toFixed(2)}</strong>
              </li>
              <li className="list-group-item">
                Precio costo: <strong>${resultado.precioCosto.toFixed(2)}</strong>
              </li>
              <li className="list-group-item">
                Precio cliente:{" "}
                <strong>${resultado.precioCliente.toFixed(2)}</strong>
              </li>
            </ul>

            <div className="d-flex gap-2">
              <button
                className="btn btn-success flex-fill"
                onClick={handleGuardar}
                disabled={guardando}
              >
                {guardando ? "Guardando..." : "Guardar presupuesto"}
              </button>
              <button
                className="btn btn-outline-secondary flex-fill"
                onClick={handleCopiar}
              >
                Copiar
              </button>
              <button
                className="btn btn-outline-success flex-fill"
                onClick={handleWhatsApp}
              >
                WhatsApp
              </button>
            </div>
          </div>
        )}

        {mensaje && <div className="alert alert-info mt-3">{mensaje}</div>}
      </div>
    </div>
  );
}

export default CalculadoraPresupuesto;
