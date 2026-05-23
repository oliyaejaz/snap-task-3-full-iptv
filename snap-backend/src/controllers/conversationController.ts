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
      .populate('posterId', 'name')
      .populate('helperId', 'name')
      .sort({ updatedAt: -1 });

    console.log(`✅ Found ${conversations.length} conversations for user ${userId}`);

    // Detailed logging for debugging
    conversations.forEach((conv: any, index: number) => {
      console.log(`Conversation ${index + 1}:`);
      console.log(`  - Task Title: ${conv.taskId?.title}`);
      console.log(`  - Poster Name: ${conv.posterId?.name}`);
      console.log(`  - Helper Name: ${conv.helperId?.name}`);
      console.log(`  - Helper ID: ${conv.helperId?._id}`);
    });

    const formattedConversations = conversations.map((conv: any) => {
      const isPoster = conv.posterId?._id?.toString() === userId;
      const otherUser = isPoster ? conv.helperId : conv.posterId;

      const otherName = otherUser?.name || "Unknown Helper";

      return {
        id: conv._id.toString(),
        task_id: conv.taskId?._id?.toString() || "",
        poster_id: conv.posterId?._id?.toString() || "",
        helper_id: conv.helperId?._id?.toString() || "",
        task_title: conv.taskId?.title || "Unknown Task",
        other_user_name: otherName,
        last_message: "Chat started after accepting offer",
        last_message_at: conv.updatedAt,
        unread_count: 0,
        created_at: conv.createdAt,
        updated_at: conv.updatedAt,
      };
    });

    res.json(formattedConversations);
  } catch (err: any) {
    console.error('Get conversations error:', err);
    res.status(500).json({ message: "Server error while fetching conversations" });
  }
};

export const getConversationMessages = async (req: AuthRequest, res: Response): Promise<void> => {
  res.json([]); 
};
export const deleteConversation = async (req: AuthRequest, res: Response): Promise<void> => {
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

    // Sirf poster ya helper hi delete kar sakta hai
    const isPoster = conversation.posterId.toString() === userId;
    const isHelper = conversation.helperId.toString() === userId;

    if (!isPoster && !isHelper) {
      res.status(403).json({ message: "Not authorized to delete this conversation" });
      return;
    }

    await Conversation.findByIdAndDelete(conversationId);

    res.json({ message: "Conversation deleted successfully" });
  } catch (err: any) {
    console.error('Delete conversation error:', err);
    res.status(500).json({ message: "Server error while deleting conversation" });
  }
};