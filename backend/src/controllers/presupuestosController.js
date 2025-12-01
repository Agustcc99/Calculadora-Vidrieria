// src/controllers/presupuestosController.js
// ----------------------------------------------------
// Controlador para CRUD de Presupuestos.
// Usa el modelo Vidrio para poder calcular precio costo y precio final.
// ----------------------------------------------------
const Presupuesto = require("../models/Presupuesto");
const Vidrio = require("../models/Vidrio");

/**
 * Calcula los datos a partir de alto, ancho, precio del vidrio y porcentaje.
 * Devuelve { m2, precioCosto, precioCliente }.
 * porcentajeGanancia se espera como multiplicador (ej: 1.3 = 30%).
 */
const calcularValores = (alto, ancho, precioM2, porcentajeGanancia) => {
  const m2 = alto * ancho;
  const precioCosto = m2 * precioM2;
  const precioCliente = precioCosto * porcentajeGanancia;
  return { m2, precioCosto, precioCliente };
};

// GET /api/presupuestos
const listarPresupuestos = async (req, res) => {
  try {
    const presupuestos = await Presupuesto.find()
      .populate("tipoVidrio")
      .sort({ fecha: -1, createdAt: -1 });

    res.json(presupuestos);
  } catch (error) {
    console.error("Error al listar presupuestos:", error.message);
    res.status(500).json({ message: "Error al obtener presupuestos" });
  }
};

// POST /api/presupuestos
// Body esperado: { alto, ancho, tipoVidrioId, porcentajeGanancia }
const crearPresupuesto = async (req, res) => {
  try {
    const { alto, ancho, tipoVidrioId, porcentajeGanancia } = req.body;

    if (!alto || !ancho || !tipoVidrioId || !porcentajeGanancia) {
      return res.status(400).json({
        message:
          "alto, ancho, tipoVidrioId y porcentajeGanancia son obligatorios"
      });
    }

    const vidrio = await Vidrio.findById(tipoVidrioId);
    if (!vidrio) {
      return res.status(404).json({ message: "Tipo de vidrio no encontrado" });
    }

    const { m2, precioCosto, precioCliente } = calcularValores(
      alto,
      ancho,
      vidrio.precioM2,
      porcentajeGanancia
    );

    const nuevo = await Presupuesto.create({
      alto,
      ancho,
      tipoVidrio: vidrio._id,
      m2,
      precioCosto,
      precioCliente,
      porcentajeGanancia
    });

    const poblado = await nuevo.populate("tipoVidrio");

    res.status(201).json(poblado);
  } catch (error) {
    console.error("Error al crear presupuesto:", error.message);
    res.status(500).json({ message: "Error al crear presupuesto" });
  }
};

// DELETE /api/presupuestos/:id
const eliminarPresupuesto = async (req, res) => {
  try {
    const { id } = req.params;
    const eliminado = await Presupuesto.findByIdAndDelete(id);
    if (!eliminado) {
      return res.status(404).json({ message: "Presupuesto no encontrado" });
    }
    res.json({ message: "Presupuesto eliminado" });
  } catch (error) {
    console.error("Error al eliminar presupuesto:", error.message);
    res.status(500).json({ message: "Error al eliminar presupuesto" });
  }
};

module.exports = {
  listarPresupuestos,
  crearPresupuesto,
  eliminarPresupuesto
};
