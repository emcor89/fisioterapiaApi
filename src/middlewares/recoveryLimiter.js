import rateLimit from "express-rate-limit";

const recoveryLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutos
    limit: 3, // Máximo 3 solicitudes
    standardHeaders: "draft-8",
    legacyHeaders: false,

    message: {
        message: "Demasiadas solicitudes de recuperación. Inténtalo nuevamente en 15 minutos."
    }
});

export default recoveryLimiter;