// src/models/User.js
// ----------------------------------------------------
// Modelo de Usuario (solo admin).
// Se usa para manejar el login con JWT.
// ----------------------------------------------------
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    unique: true,
    required: true,
    trim: true
  },
  password: {
    type: String,
    required: true // contraseña encriptada con bcrypt
  },
  role: {
    type: String,
    enum: ["admin"],
    default: "admin"
  }
});

module.exports = mongoose.model("User", userSchema);
