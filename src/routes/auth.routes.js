
import express from "express";
import { register, login, changePassword, forgotPassword, resetPassword } from "../controllers/auth.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";
import loginLimiter from "../middlewares/loginLimiter.js";
import recoveryLimiter from "../middlewares/recoveryLimiter.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", loginLimiter, login);
router.post("/recuperar-password", recoveryLimiter, forgotPassword);
router.post("/restablecer-password", recoveryLimiter, resetPassword);

router.put(
    "/cambiar-password",
    authMiddleware,
    changePassword
);

export default router;
