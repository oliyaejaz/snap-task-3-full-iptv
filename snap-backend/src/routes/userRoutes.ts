// src/routes/userRoutes.ts
import express from 'express';
import { getCurrentUser, updateProfile, deleteAccount } from '../controllers/userController';
import authMiddleware from '../middleware/authMiddleware';

const router = express.Router();

// Protected routes (login zaroori hai)
router.get('/me', authMiddleware, getCurrentUser);
router.put('/profile', authMiddleware, updateProfile);
router.delete('/account', authMiddleware, deleteAccount);

export default router;