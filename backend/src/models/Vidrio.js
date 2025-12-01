// src/models/Vidrio.js
// ----------------------------------------------------
// Modelo para los tipos de vidrio que maneja la vidriería.
// Cada vidrio tiene un nombre, un grosor opcional y
// un precio por metro cuadrado.
// ----------------------------------------------------
const mongoose = require("mongoose");

const vidrioSchema = new mongoose.Schema(
  {
    nombre: {
      type: String,
      required: true,
      trim: true
    },
    grosor: {
      type: String // opcional: "5mm", "6mm", etc.
    },
    precioM2: {
      type: Number,
      required: true,
      min: 0
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Vidrio", vidrioSchema);
