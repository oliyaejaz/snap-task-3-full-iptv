// src/controllers/messageController.ts
import type { Response } from 'express';
import Message from '../models/Message';
import Conversation from '../models/Conversation';
import type { AuthRequest } from '../middleware/authMiddleware';

export const sendMessage = async (req: AuthRequest, res: Response): Promise<void> => {
  const { conversationId, content } = req.body;
  const senderId = req.user?.id;

  try {
    if (!senderId || !conversationId || !content?.trim()) {
      res.status(400).json({ message: "Missing required fields" });
      return;
    }

    // Check if user is part of conversation
    const conversation = await Conversation.findById(conversationId);
    if (!conversation) {
      res.status(404).json({ message: "Conversation not found" });
      return;
    }

    if (conversation.posterId.toString() !== senderId && conversation.helperId.toString() !== senderId) {
      res.status(403).json({ message: "You are not part of this conversation" });
      return;
    }

    const newMessage = new Message({
      conversationId,
      senderId,
      content: content.trim(),
    });

    await newMessage.save();

    res.status(201).json({
      message: "Message sent successfully",
      data: newMessage
    });
  } catch (err: any) {
    console.error('Send message error:', err);
    res.status(500).json({ message: "Server error while sending message" });
  }
};

export const getMessages = async (req: AuthRequest, res: Response): Promise<void> => {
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

    if (conversation.posterId.toString() !== userId && conversation.helperId.toString() !== userId) {
      res.status(403).json({ message: "You are not part of this conversation" });
      return;
    }

    const messages = await Message.find({ conversationId })
      .populate('senderId', 'name')
      .sort({ createdAt: 1 });

    res.json(messages);
  } catch (err: any) {
    console.error('Get messages error:', err);
    res.status(500).json({ message: "Server error while fetching messages" });
  }
};