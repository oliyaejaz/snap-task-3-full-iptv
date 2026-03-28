import express from 'express';
import authRoutes from './authRoutes';
import taskRoutes from './taskRoutes';
import userRoutes from './userRoutes';
import ratingRoutes from './ratingRoutes';
import offerRoutes from './offerRoutes';

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/tasks', taskRoutes);
router.use('/users', userRoutes);
router.use('/ratings', ratingRoutes);
router.use('/offers', offerRoutes);

export default router;