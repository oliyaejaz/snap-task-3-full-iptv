// src/routes/index.ts
import express from 'express';

import authRoutes from './authRoutes';
import taskRoutes from './taskRoutes';
import userRoutes from './userRoutes';
import ratingRoutes from './ratingRoutes';
import offerRoutes from './offerRoutes';
import conversationRoutes from './conversationRoutes';

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/tasks', taskRoutes);
router.use('/users', userRoutes);
router.use('/ratings', ratingRoutes);
router.use('/offers', offerRoutes);
router.use('/conversations', conversationRoutes);   

export default router;