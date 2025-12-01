// src/server.js
// ----------------------------------------------------
// Punto de entrada del backend.
// Levanta el servidor Express en el puerto configurado.
// ----------------------------------------------------
require("dotenv").config();
const app = require("./app");

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`🚀 Servidor escuchando en http://localhost:${PORT}`);
});
