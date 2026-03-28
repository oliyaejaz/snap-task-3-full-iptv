// src/routes/taskRoutes.ts
import express from 'express';
import { 
  createTask, 
  getAllTasks, 
  getMyTasks, 
  deleteTask      // ← Yeh import karna zaroori hai
} from '../controllers/taskController';

import authMiddleware from '../middleware/authMiddleware';

const router = express.Router();

router.post('/', authMiddleware, createTask);
router.get('/', getAllTasks);
router.get('/my-tasks', authMiddleware, getMyTasks);

// Delete task route
router.delete('/:taskId', authMiddleware, deleteTask);   // ← Ab sahi hai

export default router;