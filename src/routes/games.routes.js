// Se crean las rutas de STUDIOS
import express from "express"; // Para usar el Router
import {validate} from "../middlewares/validate.js";
import { registerSchema, loginSchema } from "../schemas/auth.scheme.js"
import * as authController from "../controllers/auth.controller.js";
import { getGames, getGameById, postGame, putGame, deleteGame} from "../controllers/games.controller.js";
import StudioSchema, { IdParamsSchema, FiltroSchema } from "../schemas/game.scheme.js";
import { requireAuth } from "../middlewares/requireAuth.js";

/* Observación:
    Hay que poner las rutas más específicas arriba.
*/
const router = express.Router();


// GET /api/games/ -> Devuelve todos los games.
router.get("/", getGames);

// GET /api/games/:id -> Devuelve un game concreto.
router.get("/:id",  validate(IdParamsSchema, "params"), getGameById);

// POST /api/games/ -> Agrega un nuevo game (requiere autenticación).
router.post("/", postGame, requireAuth);

// PUT /api/games/:id -> Modifica un game concreto (requiere autenticación).
router.put("/:id", validate(IdParamsSchema, "params"), putGame, requireAuth );

// DELETE /api/games/:id -> Elimina un game concreto (requiere autenticación).
router.delete("/:id", validate(IdParamsSchema, "params"), deleteGame, requireAuth);


export default router;