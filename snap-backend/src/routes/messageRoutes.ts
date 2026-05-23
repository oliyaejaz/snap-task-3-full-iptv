// src/routes/messageRoutes.ts
import express from 'express';
import { sendMessage, getMessages } from '../controllers/messageController';
import authMiddleware from '../middleware/authMiddleware';

const router = express.Router();

// Send a new message
router.post('/', authMiddleware, sendMessage);

// Get all messages for a conversation
router.get('/:conversationId', authMiddleware, getMessages);

export default router;