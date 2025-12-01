// src/controllers/vidriosController.js
// ----------------------------------------------------
// Controlador para CRUD de tipos de vidrio.
// Todas las rutas que usen estas funciones están protegidas
// por el middleware de autenticación.
// ----------------------------------------------------
const Vidrio = require("../models/Vidrio");

// GET /api/vidrios
const listarVidrios = async (req, res) => {
  try {
    const vidrios = await Vidrio.find().sort({ nombre: 1 });
    res.json(vidrios);
  } catch (error) {
    console.error("Error al listar vidrios:", error.message);
    res.status(500).json({ message: "Error al obtener vidrios" });
  }
};

// POST /api/vidrios
const crearVidrio = async (req, res) => {
  try {
    const { nombre, grosor, precioM2 } = req.body;
    if (!nombre || precioM2 == null) {
      return res
        .status(400)
        .json({ message: "Nombre y precioM2 son obligatorios" });
    }

    const nuevo = await Vidrio.create({ nombre, grosor, precioM2 });
    res.status(201).json(nuevo);
  } catch (error) {
    console.error("Error al crear vidrio:", error.message);
    res.status(500).json({ message: "Error al crear vidrio" });
  }
};

// PUT /api/vidrios/:id
const actualizarVidrio = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, grosor, precioM2 } = req.body;

    const actualizado = await Vidrio.findByIdAndUpdate(
      id,
      { nombre, grosor, precioM2 },
      { new: true }
    );

    if (!actualizado) {
      return res.status(404).json({ message: "Vidrio no encontrado" });
    }

    res.json(actualizado);
  } catch (error) {
    console.error("Error al actualizar vidrio:", error.message);
    res.status(500).json({ message: "Error al actualizar vidrio" });
  }
};

// DELETE /api/vidrios/:id
const eliminarVidrio = async (req, res) => {
  try {
    const { id } = req.params;
    const eliminado = await Vidrio.findByIdAndDelete(id);

    if (!eliminado) {
      return res.status(404).json({ message: "Vidrio no encontrado" });
    }

    res.json({ message: "Vidrio eliminado" });
  } catch (error) {
    console.error("Error al eliminar vidrio:", error.message);
    res.status(500).json({ message: "Error al eliminar vidrio" });
  }
};

module.exports = {
  listarVidrios,
  crearVidrio,
  actualizarVidrio,
  eliminarVidrio
};
