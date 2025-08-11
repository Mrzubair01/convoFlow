import express from "express";
import { signup, login, logout } from "../controllers/auth.controller.js";
import { validField, validLogin } from "../middlewares/valid.middleware.js";
const router = express.Router();

router.post("/signup", validField, signup);
router.post("/login", validLogin, login);
router.post("/logout", logout);

export default router;