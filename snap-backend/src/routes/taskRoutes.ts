// src/routes/taskRoutes.ts
import express from 'express';
import { 
  createTask, 
  getAllTasks, 
  getMyTasks, 
  deleteTask,
  completeTask    // ← add karo
} from '../controllers/taskController';
import authMiddleware from '../middleware/authMiddleware';

const router = express.Router();

router.post('/', authMiddleware, createTask);
router.get('/', getAllTasks);
router.get('/my-tasks', authMiddleware, getMyTasks);
router.delete('/:taskId', authMiddleware, deleteTask);
router.put('/:taskId/complete', authMiddleware, completeTask);  // ← add karo

export default router;