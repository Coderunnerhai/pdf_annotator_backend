import express from "express";
import { register, login, verify } from "../Controllers/Auth.controller.js";
import authMiddleware from "../Middleware/auth.middleware.js";

const router = express.Router();
router.post("/register", register);
router.post("/login", login);
router.get("/verify", authMiddleware, verify);

export default router;