/* Se encarga de hacer la conexión con la base de datos MySQL */
import mysql from "mysql2/promise";
import dotenv from "dotenv"

/* 
    Obtiene la información del archivo ".env" que tiene los datos para
    realizar la conexión con la base de datos
*/
dotenv.config() 

/* Conexión a la base de datos.
    Para ello, inicializamos el cliente.
*/
const client = await mysql.createConnection({
    host: process.env.DB_HOST, //Host
    user: process.env.DB_USER, //Usuario
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE, //Nombre de la base de datos
    port: process.env.DB_PORT // Puerto
})

console.log("Conectado a la base de datos MySQL");

export default client;