// Se crean las rutas de STUDIOS
import express from "express"; // Para usar el Router
import {validate} from "../middlewares/validate.js";
import { registerSchema, loginSchema } from "../schemas/auth.scheme.js"
import * as authController from "../controllers/auth.controller.js";
import { getStudios, getStudioById, postStudio, putStudio, deleteStudio, studioByGames } from "../controllers/studios.controller.js";
import StudioSchema, { IdParamsSchema, FiltroSchema } from "../schemas/studio.scheme.js";
import { requireAuth } from "../middlewares/requireAuth.js";

/* Observación:
    Hay que poner las rutas más específicas arriba.
*/
const router = express.Router();


// GET /api/studios/ -> Devuelve todos los estudios.
router.get("/", getStudios);

// GET /api/studios/:id/games -> Devuelve todos los videojuegos de un studio concreto.
router.get("/:id/games",  validate(IdParamsSchema, "params"), studioByGames);

// GET /api/studios/:id -> Devuelve un estudio concreto.
router.get("/:id",  validate(IdParamsSchema, "params"), getStudioById);

// POST /api/studios/ -> Agrega un nuevo studio (requiere autenticación).
router.post("/", postStudio, requireAuth );

// PUT /api/studios/:id -> Modifica un studio concreto (requiere autenticación).
router.put("/:id", validate(IdParamsSchema, "params"), putStudio, requireAuth );

// DELETE /api/studios/:id -> Elimina un studio concreto (requiere autenticación).
router.delete("/:id", validate(IdParamsSchema, "params"), deleteStudio , requireAuth);


export default router;