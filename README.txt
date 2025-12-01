Proyecto Vidriería - Calculadora de Presupuestos
================================================

Estructura:
- backend/  -> API en Node.js + Express + Mongoose, autenticación JWT en cookies httpOnly
- frontend/ -> SPA en React + Vite + Bootstrap, consume la API con fetch y credentials: "include"

Instrucciones rápidas
---------------------

1) Backend
----------

cd backend
npm install

Copiá el archivo ".env.ejemplo" a ".env" y ajustá valores si hace falta:

  - MONGODB_URI: URL de tu MongoDB
  - JWT_SECRET: clave secreta segura
  - ADMIN_USERNAME / ADMIN_PASSWORD: usuario admin inicial
  - FRONTEND_ORIGIN: URL del frontend (por defecto http://localhost:5173)

Luego:

npm run dev

El backend va a levantar en http://localhost:4000


2) Frontend
-----------

cd frontend
npm install

Podés crear un archivo .env con:

  VITE_API_URL="http://localhost:4000"

Luego:

npm run dev

Abrí en el navegador la URL que muestre Vite (por defecto http://localhost:5173).


3) Flujo de uso
---------------

- Entrar al frontend.
- Loguearte con el usuario admin (definido en las variables de entorno).
- Cargar algunos tipos de vidrio (nombre, precio/m² y grosor opcional).
- Ir a la calculadora, elegir vidrio, alto, ancho y % de ganancia.
- Calcular -> verás m², precio costo y precio cliente.
- Opcional: guardar el presupuesto (se verá en la lista de presupuestos guardados).
- Desde la calculadora o la lista podés:
    - copiar el texto del presupuesto al portapapeles,
    - enviarlo por WhatsApp usando https://wa.me/?text=...
