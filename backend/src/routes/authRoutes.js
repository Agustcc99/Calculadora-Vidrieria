// src/routes/authRoutes.js
// ----------------------------------------------------
// Rutas de autenticación:
//  - POST /api/auth/login
//  - POST /api/auth/logout
//  - GET  /api/auth/me (requiere authMiddleware)
// ----------------------------------------------------
const express = require("express");
const { login, logout, getProfile } = require("../controllers/authController");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/login", login);
router.post("/logout", logout);
router.get("/me", authMiddleware, getProfile);

module.exports = router;
