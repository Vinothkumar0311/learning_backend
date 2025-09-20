import express from "express";
import { UserController } from "../controllers/userController.js";

const router = express.Router();

// Register new user
router.post("/register", UserController.register);

// Login user
router.post("/login", UserController.login);

// Get all users (admin only)
router.get("/", UserController.getAll);

export default router;
