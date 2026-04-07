// src/routes/conversationRoutes.ts
import express from 'express';
import { getMyConversations, getConversationMessages } from '../controllers/conversationController';
import authMiddleware from '../middleware/authMiddleware';

const router = express.Router();

// Get all my conversations
router.get('/', authMiddleware, getMyConversations);

// Get messages for a specific conversation
router.get('/:conversationId/messages', authMiddleware, getConversationMessages);

export default router;