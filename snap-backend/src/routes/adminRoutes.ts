// src/routes/adminRoutes.ts
import express from 'express';
import { getAllUsers, suspendUser } from '../controllers/adminController';
import authMiddleware from '../middleware/authMiddleware';
import adminMiddleware from '../middleware/adminMiddleware';   // We'll create this

const router = express.Router();

// All routes protected by auth + admin check
router.get('/users', authMiddleware, adminMiddleware, getAllUsers);
router.put('/users/:userId/suspend', authMiddleware, adminMiddleware, suspendUser);

export default router;