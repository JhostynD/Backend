import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import passport from "passport";
import "./src/config/passport.js";

import authRoutes from "./src/router/authRoutes.js"; // <-- CORREGIDO
import taskRoutes from "./src/router/taskRoutes.js"; // <-- CORREGIDO

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(passport.initialize());

app.get("/", (req, res) => {
  res.send("API funcionando correctamente");
});

app.use("/auth", authRouter);
app.use("/tasks", taskRouter);

app.use((req, res) => {
  res.status(404).json({ message: "Ruta no encontrada" });
});

app.listen(3000, () => {
  console.log("Servidor en http://localhost:3000");
});