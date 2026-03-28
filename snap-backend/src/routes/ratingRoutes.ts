// src/routes/ratingRoutes.ts
import express from 'express';
import { createRating, getTaskRatings } from '../controllers/ratingController';
import authMiddleware from '../middleware/authMiddleware';

const router = express.Router();

// Protected routes (login zaroori hai)
router.post('/', authMiddleware, createRating);
router.get('/:taskId', getTaskRatings);

export default router;