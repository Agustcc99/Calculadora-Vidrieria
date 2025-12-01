// src/controllers/authController.js
// ----------------------------------------------------
// Controlador de autenticación:
//  - seedAdminUser: crea el usuario admin inicial (si no existe)
//  - login: genera un JWT y lo guarda en cookie httpOnly
//  - logout: limpia la cookie
//  - getProfile: devuelve datos del usuario autenticado
// ----------------------------------------------------
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

/**
 * Crea el usuario admin si no existe, usando las variables de entorno.
 * Se llama una sola vez al iniciar el servidor.
 */
const seedAdminUser = async () => {
  try {
    const username = process.env.ADMIN_USERNAME || "admin";
    const plainPassword = process.env.ADMIN_PASSWORD || "admin123";

    const existing = await User.findOne({ username });
    if (existing) {
      console.log("👤 Usuario admin ya existe");
      return;
    }

    const hashed = await bcrypt.hash(plainPassword, 10);
    await User.create({ username, password: hashed, role: "admin" });
    console.log("✅ Usuario admin creado:", username);
  } catch (error) {
    console.error("Error al crear usuario admin:", error.message);
  }
};

/**
 * POST /api/auth/login
 * Body: { username, password }
 * Si ok -> setea cookie httpOnly con el JWT.
 */
const login = async (req, res) => {
  const { username, password } = req.body;

  try {
    // Buscamos el usuario por username
    const user = await User.findOne({ username });
    if (!user) {
      return res
        .status(401)
        .json({ message: "Credenciales inválidas (usuario)." });
    }

    // Comparamos contraseña plana con el hash guardado
    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res
        .status(401)
        .json({ message: "Credenciales inválidas (contraseña)." });
    }

    // Payload que va dentro del JWT
    const payload = {
      id: user._id,
      username: user.username,
      role: user.role
    };

    // Firmamos el token
    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: "8h"
    });

    const isProd = process.env.NODE_ENV === "production";

    // Guardamos token en cookie httpOnly (no accesible desde JS)
    res.cookie("token", token, {
      httpOnly: true,
      secure: isProd ? true : false, // en desarrollo puede ir false
      sameSite: "strict",
      maxAge: 8 * 60 * 60 * 1000 // 8 horas
    });

    return res.json({
      message: "Login correcto",
      user: payload
    });
  } catch (error) {
    console.error("Error en login:", error.message);
    return res.status(500).json({ message: "Error interno en login" });
  }
};

/**
 * POST /api/auth/logout
 * Limpia la cookie y "cierra sesión".
 */
const logout = (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production"
  });
  return res.json({ message: "Logout correcto" });
};

/**
 * GET /api/auth/me
 * Devuelve los datos del usuario si el token es válido.
 * Esta ruta está protegida con authMiddleware (en las rutas).
 */
const getProfile = async (req, res) => {
  return res.json({
    id: req.user.id,
    username: req.user.username,
    role: req.user.role
  });
};

module.exports = {
  seedAdminUser,
  login,
  logout,
  getProfile
};
