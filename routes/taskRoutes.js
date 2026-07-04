import express from "express";
import authMiddleware from "../middleware/auth.js";
import {
  createTask,
  getAllTasks,
  getTask,
  updateTask,
  deleteTask,
} from "../controllers/taskController.js";

const router = express.Router();

router.get("/", authMiddleware, getAllTasks);

router.post("/create", authMiddleware, createTask);

router.get("/:id", authMiddleware, getTask);

router.put("/:id", authMiddleware, updateTask);

router.delete("/:id", authMiddleware, deleteTask);

export default router;
