// src/routes/conversationRoutes.ts
import express from 'express';
import { 
  getMyConversations, 
  getConversationMessages,
  deleteConversation    // ← add karo
} from '../controllers/conversationController';
import authMiddleware from '../middleware/authMiddleware';

const router = express.Router();

router.get('/', authMiddleware, getMyConversations);
router.get('/:conversationId/messages', authMiddleware, getConversationMessages);
router.delete('/:conversationId', authMiddleware, deleteConversation);  // ← add karo

export default router;