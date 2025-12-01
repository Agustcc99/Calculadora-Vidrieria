// src/app.js
// ----------------------------------------------------
// Configuración principal de la aplicación Express.
// - Conecta a la base de datos
// - Aplica middlewares globales (JSON, cookies, CORS)
// - Monta las rutas de la API
// ----------------------------------------------------
const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const vidriosRoutes = require("./routes/vidriosRoutes");
const presupuestosRoutes = require("./routes/presupuestosRoutes");
const { seedAdminUser } = require("./controllers/authController");

const app = express();

// Conexión a la base de datos y creación de usuario admin
connectDB().then(seedAdminUser);

// Middlewares globales
app.use(express.json());
app.use(cookieParser());

// Configuración de CORS para permitir credenciales (cookies)
const FRONTEND_ORIGIN = process.env.FRONTEND_ORIGIN || "http://localhost:5173";

app.use(
  cors({
    origin: FRONTEND_ORIGIN,
    credentials: true
  })
);

// Rutas de la API
app.use("/api/auth", authRoutes);
app.use("/api/vidrios", vidriosRoutes);
app.use("/api/presupuestos", presupuestosRoutes);

// Ruta simple para comprobar que la API responde
app.get("/", (req, res) => {
  res.send("API Vidriería funcionando");
});

module.exports = app;
