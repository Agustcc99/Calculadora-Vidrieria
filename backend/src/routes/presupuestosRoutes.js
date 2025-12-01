// src/routes/presupuestosRoutes.js
// ----------------------------------------------------
// Rutas para CRUD de presupuestos.
// Todas están protegidas con authMiddleware.
// ----------------------------------------------------
const express = require("express");
const {
  listarPresupuestos,
  crearPresupuesto,
  eliminarPresupuesto
} = require("../controllers/presupuestosController");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// Protegemos todas las rutas de este router
router.use(authMiddleware);

router.get("/", listarPresupuestos);
router.post("/", crearPresupuesto);
router.delete("/:id", eliminarPresupuesto);

module.exports = router;
