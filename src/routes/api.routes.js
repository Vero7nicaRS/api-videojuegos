import express from "express";
import authRouter from "./auth.routes.js";
import studioRouter from "./studios.routes.js";
import gameRouter from "./games.routes.js";


const router = express.Router();

router.use("/auth", authRouter);
router.use("/studios", studioRouter);
router.use("/games", gameRouter);

export default router;