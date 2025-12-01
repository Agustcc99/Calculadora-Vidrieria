// src/routes/vidriosRoutes.js
// ----------------------------------------------------
// Rutas para CRUD de tipos de vidrio.
// Todas las rutas están protegidas con authMiddleware.
// ----------------------------------------------------
const express = require("express");
const {
  listarVidrios,
  crearVidrio,
  actualizarVidrio,
  eliminarVidrio
} = require("../controllers/vidriosController");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// Aplicamos el middleware a todas las rutas de este router
router.use(authMiddleware);

router.get("/", listarVidrios);
router.post("/", crearVidrio);
router.put("/:id", actualizarVidrio);
router.delete("/:id", eliminarVidrio);

module.exports = router;
