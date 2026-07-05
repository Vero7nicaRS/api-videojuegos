import dotenv from "dotenv";
dotenv.config();
import http from "node:http";
import app from "./app.js";
import client from "./db/bd_mysql.js"; // Se realiza la conexión con la base de datos.

const PORT = process.env.NODE_ENV === "production" ? process.env.PORT : 3000;

// Iniciar el servidor
const server = http.createServer(app);

// Arranca el servidor y está escuchando en el puerto.
server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});