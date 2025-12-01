// src/models/Presupuesto.js
// ----------------------------------------------------
// Modelo de Presupuesto de vidrio.
// Guarda medidas, tipo de vidrio, m², precios y porcentaje de ganancia.
// ----------------------------------------------------
const mongoose = require("mongoose");

const presupuestoSchema = new mongoose.Schema(
  {
    alto: { type: Number, required: true },  // se asume en metros
    ancho: { type: Number, required: true }, // se asume en metros
    tipoVidrio: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Vidrio",
      required: true
    },
    m2: { type: Number, required: true },
    precioCosto: { type: Number, required: true },
    precioCliente: { type: Number, required: true },
    porcentajeGanancia: { type: Number, required: true }, // ej: 1.3 = 30% ganancia
    fecha: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Presupuesto", presupuestoSchema);
