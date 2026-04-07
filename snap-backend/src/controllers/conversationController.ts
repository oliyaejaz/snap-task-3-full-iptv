// src/controllers/conversationController.ts
import type { Response } from 'express';
import Conversation from '../models/Conversation';
import type { AuthRequest } from '../middleware/authMiddleware';

export const getMyConversations = async (req: AuthRequest, res: Response): Promise<void> => {
  const userId = req.user?.id;

  try {
    if (!userId) {
      res.status(401).json({ message: "Authentication required" });
      return;
    }

    const conversations = await Conversation.find({
      $or: [
        { posterId: userId },
        { helperId: userId }
      ]
    })
      .populate('taskId', 'title')
      .populate('posterId', 'name email')
      .populate('helperId', 'name email')
      .sort({ updatedAt: -1 });

    res.json(conversations);
  } catch (err: any) {
    console.error('Get conversations error:', err);
    res.status(500).json({ message: "Server error while fetching conversations" });
  }
};

export const getConversationMessages = async (req: AuthRequest, res: Response): Promise<void> => {
  const { conversationId } = req.params;
  const userId = req.user?.id;

  try {
    if (!userId) {
      res.status(401).json({ message: "Authentication required" });
      return;
    }

    const conversation = await Conversation.findById(conversationId);
    if (!conversation) {
      res.status(404).json({ message: "Conversation not found" });
      return;
    }

    // Check if user is part of this conversation
    if (conversation.posterId.toString() !== userId && conversation.helperId.toString() !== userId) {
      res.status(403).json({ message: "You are not part of this conversation" });
      return;
    }

    // Abhi messages fetch nahi kar rahe (placeholder)
    // Future mein Message model bana kar yahan real messages fetch karenge
    res.json([]); 
  } catch (err: any) {
    console.error('Get messages error:', err);
    res.status(500).json({ message: "Server error while fetching messages" });
  }
};