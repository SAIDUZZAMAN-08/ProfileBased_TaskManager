import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";

import {
  getAllTasks,
  createTask,
  updateTask,
  toggleTaskStatus,
  deleteTask
} from "../controllers/taskController.js";

const router = express.Router();

// All routes protected
router.use(authMiddleware);

router.get("/", getAllTasks);
router.post("/", createTask);
router.put("/:id", updateTask);
router.patch("/:id", toggleTaskStatus);
router.delete("/:id", deleteTask);

export default router;