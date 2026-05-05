import express from "express";
import {
  registerUser,
  loginUser,
  getUsers
} from "../controllers/authController.js";

import roleMiddleware from "../middleware/roleMiddleware.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get(
  "/users",
  authMiddleware,          
  roleMiddleware("admin"), 
  getUsers
);

export default router;