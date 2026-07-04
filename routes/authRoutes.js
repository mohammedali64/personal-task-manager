import express from "express";
import {
  getAllUsers,
  loginUser,
  registerUser,
} from "../controllers/authController.js";

const router = express.Router();

router.post("/register", registerUser);

router.get("/getallusers", getAllUsers);

router.post("/login", loginUser);

export default router;
