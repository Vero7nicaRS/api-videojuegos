/*
------------------------------------------------------------------------------------------------------
                                                APP.JS
                                                ------
    - Se encarga de realizar la configuración de la aplicación ("use") y de gestionar las rutas.
------------------------------------------------------------------------------------------------------
*/

import express from "express";
import logger from "morgan";
import helmet from "helmet";
import cors from "cors";
import limiter from "./middlewares/rateLimit.js";
import { errorHandler } from "./middlewares/error.js";
import api_routes from "./routes/api.routes.js";

const app = express();

// Middlewares
app.use(helmet());
app.use(cors());
app.use(limiter);
app.use(logger("default", {}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rutas
app.get("/", (req, res) => {
    res.send({ health: "ok" });
});

app.use("/api/", api_routes); // Contiene la ruta de studios


app.get("/*splat", (req, res) => {
    res.status(404).send({ error: "Endpoint no encontrado" });
});

app.use(errorHandler);

export default app;
