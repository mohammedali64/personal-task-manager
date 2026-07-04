import express from "express";
import authMiddleware from "../middleware/auth.js";
import { createTask, getAllTasks } from "../controllers/taskController.js";

const router = express.Router();

router.get("/", authMiddleware, getAllTasks);

router.post("/create", authMiddleware, createTask);

export default router;
