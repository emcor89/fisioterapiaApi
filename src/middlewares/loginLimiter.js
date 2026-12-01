import rateLimit from "express-rate-limit";

const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutos
    limit: 5, // Máximo 5 intentos
    standardHeaders: "draft-8",
    legacyHeaders: false,

    message: {
        message: "Demasiados intentos de inicio de sesión. Inténtalo nuevamente en 15 minutos."
    }
});

export default loginLimiter;