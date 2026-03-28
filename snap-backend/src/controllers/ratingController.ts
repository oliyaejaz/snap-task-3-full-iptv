// src/controllers/ratingController.ts
import type { Request, Response } from 'express';
import Rating from '../models/Rating';
import Task from '../models/Task';
import type { AuthRequest } from '../middleware/authMiddleware';
import mongoose from 'mongoose';

export const createRating = async (req: AuthRequest, res: Response): Promise<void> => {
  const { taskId, rating, review } = req.body;
  const raterId = req.user?.id;

  try {
    if (!raterId) {
      res.status(401).json({ message: "Authentication required" });
      return;
    }

    if (!taskId || !rating || rating < 1 || rating > 5) {
      res.status(400).json({ message: "Invalid rating data. Rating must be between 1 and 5." });
      return;
    }

    // Check if task exists
    const task = await Task.findById(taskId);
    if (!task) {
      res.status(404).json({ message: "Task not found" });
      return;
    }

    // Check if user already rated this task
    const existingRating = await Rating.findOne({ taskId, raterId });
    if (existingRating) {
      res.status(400).json({ message: "You have already rated this task" });
      return;
    }

    const newRating = new Rating({
      taskId,
      raterId,
      ratedUserId: task.postedBy,
      rating,
      review: review?.trim() || null,
    });

    await newRating.save();

    res.status(201).json({
      message: "Rating submitted successfully",
      rating: newRating
    });
  } catch (err: any) {
    console.error('Rating creation error:', err);
    res.status(500).json({ message: "Server error while submitting rating" });
  }
};

export const getTaskRatings = async (req: Request, res: Response): Promise<void> => {
  const taskId = Array.isArray(req.params.taskId) ? req.params.taskId[0] : req.params.taskId;

  try {
    if (!taskId || !mongoose.Types.ObjectId.isValid(taskId)) {
      res.status(400).json({ message: "Invalid task ID" });
      return;
    }

    const ratings = await Rating.find({ taskId: new mongoose.Types.ObjectId(taskId) })
      .populate('raterId', 'name email')
      .sort({ createdAt: -1 });

    res.json(ratings);
  } catch (err: any) {
    console.error('Get ratings error:', err);
    res.status(500).json({ message: "Server error while fetching ratings" });
  }
};