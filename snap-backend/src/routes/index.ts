// src/routes/index.ts
import express from 'express';

import authRoutes from './authRoutes';
import taskRoutes from './taskRoutes';
import userRoutes from './userRoutes';
import ratingRoutes from './ratingRoutes';
import offerRoutes from './offerRoutes';
import conversationRoutes from './conversationRoutes';
import messageRoutes from './messageRoutes'; 
import adminRoutes from './adminRoutes';   // ← Ye line add karo


const router = express.Router();

router.use('/auth', authRoutes);
router.use('/tasks', taskRoutes);
router.use('/users', userRoutes);
router.use('/ratings', ratingRoutes);
router.use('/offers', offerRoutes);
router.use('/conversations', conversationRoutes);  
router.use('/messages', messageRoutes);  
router.use('/admin', adminRoutes);   // ← Ye line add kar do
   

export default router;