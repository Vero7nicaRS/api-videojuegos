// Se crean las rutas
import express from "express"; // Para usar el Router
import {validate} from "../middlewares/validate.js";
import { registerSchema, loginSchema } from "../schemas/auth.scheme.js"
import * as authController from "../controllers/auth.controller.js";


const router = express.Router();

// SIGN-UP o REGISTER
router.post("/register", validate(registerSchema), authController.register);

// SIGN-IN o LOGIN
router.post("/login", validate(loginSchema), authController.login);

export default router;