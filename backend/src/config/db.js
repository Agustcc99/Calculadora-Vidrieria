// src/config/db.js
// ----------------------------------------------------
// Conexión a MongoDB usando Mongoose.
// Esta función se importa en app.js y se ejecuta al iniciar.
// ----------------------------------------------------
const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("✅ Conectado a MongoDB");
  } catch (error) {
    console.error("❌ Error al conectar con MongoDB:", error.message);
    // Si falla la conexión, cortamos la app
    process.exit(1);
  }
};

module.exports = connectDB;
