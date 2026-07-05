import rateLimit from "express-rate-limit";

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutos
    max: 5, // Limite de 100 solicitudes por IP
    message: { error: "Demasiadas solicitudes, por favor intente nuevamente más tarde." }
});

export default limiter;