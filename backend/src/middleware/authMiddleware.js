// src/middleware/authMiddleware.js
// ----------------------------------------------------
// Middleware para proteger rutas con JWT almacenado en cookie httpOnly.
// Lee la cookie "token", verifica el JWT y, si es válido, adjunta los
// datos del usuario a req.user para que los controladores puedan usarlos.
// ----------------------------------------------------
const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  // La cookie "token" se setea en el login
  const token = req.cookies?.token;

  if (!token) {
    return res.status(401).json({ message: "No autorizado. Falta token." });
  }

  try {
    // Verificamos y decodificamos el token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    // Guardamos info del usuario en la request para usarla en controllers
    req.user = {
      id: decoded.id,
      username: decoded.username,
      role: decoded.role
    };
    next();
  } catch (error) {
    console.error("Error al verificar token:", error.message);
    return res.status(401).json({ message: "Token inválido o expirado." });
  }
};

module.exports = authMiddleware;
