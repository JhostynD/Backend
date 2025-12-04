import express from "express";
import { registerUser, loginUser, getAllUsers } from "../controller/authController.js";

const router = express.Router();

// RUTAS

router.get("/", getAllUsers);

router.post("/", registerUser);

router.post("/login", loginUser);

export default router;
