import  Router  from "express";
import passport from "passport";
import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} from "../controller/taskcontroller.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = Router();

// Middleware combinado para no repetir
const requireAuth = [
  passport.authenticate("jwt", { session: false }),
  authMiddleware,
];

// Rutas
router.get("/", requireAuth, getTasks);
router.post("/", requireAuth, createTask);
router.put("/:id", requireAuth, updateTask);
router.delete("/:id", requireAuth, deleteTask);

export default router;
