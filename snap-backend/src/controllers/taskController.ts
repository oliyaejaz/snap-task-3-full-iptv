// src/controllers/taskController.ts
import type { Request, Response } from 'express';
import Task from '../models/Task';
import type { AuthRequest } from '../middleware/authMiddleware';

export const createTask = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    // Make sure user is authenticated (extra safety layer)
    if (!req.user?.id) {
      res.status(401).json({ message: 'User not authenticated' });
      return;
    }

    const task = new Task({
      ...req.body,
      postedBy: req.user.id,
    });

    await task.save();

    // Optional: populate postedBy for better response
    await task.populate('postedBy', 'name email');

    res.status(201).json(task);
  } catch (err: any) {
    console.error('Create task error:', err);
    res.status(500).json({ message: 'Failed to create task', error: err.message });
  }
};

export const getAllTasks = async (_req: Request, res: Response): Promise<void> => {
  try {
    const tasks = await Task.find()
      .populate('postedBy', 'name email')
      .sort({ createdAt: -1 }); // newest first (optional but recommended)

    res.json(tasks);
  } catch (err: any) {
    console.error('Get all tasks error:', err);
    res.status(500).json({ message: 'Failed to fetch tasks', error: err.message });
  }
};

export const getMyTasks = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    if (!req.user?.id) {
      res.status(401).json({ message: 'User not authenticated' });
      return;
    }

    const tasks = await Task.find({ postedBy: req.user.id })
      .populate('postedBy', 'name email')
      .sort({ createdAt: -1 });

    res.json(tasks);
  } catch (err: any) {
    console.error('Get my tasks error:', err);
    res.status(500).json({ message: 'Failed to fetch your tasks', error: err.message });
  }
};

export const deleteTask = async (req: AuthRequest, res: Response): Promise<void> => {
  const { taskId } = req.params;
  const userId = req.user?.id;

  try {
    if (!userId) {
      res.status(401).json({ message: "Authentication required" });
      return;
    }

    const task = await Task.findById(taskId);
    if (!task) {
      res.status(404).json({ message: "Task not found" });
      return;
    }

    // Sirf task ka owner hi delete kar sakta hai
    if (task.postedBy.toString() !== userId) {
      res.status(403).json({ message: "You can only delete your own tasks" });
      return;
    }

    await Task.findByIdAndDelete(taskId);

    res.json({ message: "Task deleted successfully" });
  } catch (err: any) {
    console.error('Delete task error:', err);
    res.status(500).json({ message: "Server error while deleting task" });
  }
};