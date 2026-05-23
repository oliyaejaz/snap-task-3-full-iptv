// src/controllers/offerController.ts
import type { Response } from 'express';
import Offer from '../models/Offer';
import User from '../models/User';
import Task from '../models/Task';
import Conversation from '../models/Conversation';
import type { AuthRequest } from '../middleware/authMiddleware';

export const createOffer = async (req: AuthRequest, res: Response): Promise<void> => {
  const { taskId, amount, message } = req.body;
  const helperId = req.user?.id;

  try {
    if (!helperId) {
      res.status(401).json({ message: "Authentication required" });
      return;
    }

    if (!taskId || !amount || amount <= 0) {
      res.status(400).json({ message: "Invalid offer data" });
      return;
    }

    const task = await Task.findById(taskId);
    if (!task) {
      res.status(404).json({ message: "Task not found" });
      return;
    }

    if (task.postedBy.toString() === helperId) {
      res.status(400).json({ message: "You cannot make an offer on your own task" });
      return;
    }

    const existingOffer = await Offer.findOne({ taskId, helperId });
    if (existingOffer) {
      res.status(400).json({ message: "You have already made an offer on this task" });
      return;
    }

    const newOffer = new Offer({
      taskId,
      helperId,
      amount,
      message: message?.trim() || null,
      status: 'pending',
    });

    await newOffer.save();

    res.status(201).json({
      message: "Offer submitted successfully",
      offer: newOffer
    });
  } catch (err: any) {
    console.error('Offer creation error:', err);
    res.status(500).json({ message: "Server error while submitting offer" });
  }
};

export const getMyReceivedOffers = async (req: AuthRequest, res: Response): Promise<void> => {
  const userId = req.user?.id;

  try {
    if (!userId) {
      res.status(401).json({ message: "Authentication required" });
      return;
    }

    const myTasks = await Task.find({ postedBy: userId }).select('_id');

    if (myTasks.length === 0) {
      res.json([]);
      return;
    }

    const taskIds = myTasks.map(task => task._id);

    const offers = await Offer.find({ taskId: { $in: taskIds } })
      .populate('helperId', 'name email')
      .populate('taskId', 'title')
      .sort({ createdAt: -1 });

    res.json(offers);
  } catch (err: any) {
    console.error('Get received offers error:', err);
    res.status(500).json({ message: "Server error while fetching received offers" });
  }
};

export const updateOfferStatus = async (req: AuthRequest, res: Response): Promise<void> => {
  const { offerId } = req.params;
  const { status } = req.body;
  const userId = req.user?.id;

  try {
    if (!userId) {
      res.status(401).json({ message: "Authentication required" });
      return;
    }

    if (!['accepted', 'rejected'].includes(status)) {
      res.status(400).json({ message: "Invalid status" });
      return;
    }

    const offer = await Offer.findById(offerId).populate('taskId').populate('helperId');
    if (!offer) {
      res.status(404).json({ message: "Offer not found" });
      return;
    }

    const task = offer.taskId as any;
    if (task.postedBy.toString() !== userId) {
      res.status(403).json({ message: "You can only update offers on your own tasks" });
      return;
    }

    offer.status = status;
    await offer.save();

    if (status === "accepted") {
      let conversation = await Conversation.findOne({
        taskId: task._id,
        posterId: userId,
        helperId: offer.helperId
      });

      if (!conversation) {
        conversation = new Conversation({
          taskId: task._id,
          posterId: userId,
          helperId: offer.helperId
        });
        await conversation.save();
      }
    }

    res.json({ 
      message: `Offer ${status} successfully`, 
      offer 
    });
  } catch (err: any) {
    console.error('Update offer status error:', err);
    res.status(500).json({ message: "Server error while updating offer" });
  }
};

// ====================== NEW FUNCTIONS ======================

// Mark Task as Completed + Submit Rating
export const completeTaskAndRate = async (req: AuthRequest, res: Response): Promise<void> => {
  const { offerId } = req.params;
  const { rating, review } = req.body;
  const userId = req.user?.id;

  try {
    if (!userId) {
      res.status(401).json({ message: "Authentication required" });
      return;
    }

    if (!rating || rating < 1 || rating > 5) {
      res.status(400).json({ message: "Rating must be between 1 and 5" });
      return;
    }

    const offer = await Offer.findById(offerId).populate('taskId');
    if (!offer) {
      res.status(404).json({ message: "Offer not found" });
      return;
    }

    const task = offer.taskId as any;

    if (task.postedBy.toString() !== userId) {
      res.status(403).json({ message: "You can only rate your own tasks" });
      return;
    }

    // Offer update karo
    offer.status = 'completed';
    offer.completedAt = new Date();
    offer.rating = rating;
    if (review) offer.review = review.trim();
    await offer.save();

    // Task complete karo
    await Task.findByIdAndUpdate(task._id, { status: 'completed' });

    // ← Helper ka rating aur completedTasks update karo
    const helper = await User.findById(offer.helperId);
    if (helper) {
      const newTotal = helper.totalRatings + 1;
      const newAverage = ((helper.averageRating * helper.totalRatings) + rating) / newTotal;
      
      helper.averageRating = Math.round(newAverage * 10) / 10; // 1 decimal
      helper.totalRatings = newTotal;
      helper.completedTasks = helper.completedTasks + 1;
      await helper.save();
    }

    res.json({
      message: "Task completed and rated successfully",
      offer
    });
  } catch (err: any) {
    console.error('Complete task error:', err);
    res.status(500).json({ message: "Server error while completing task" });
  }
};
export const getMyOffers = async (req: AuthRequest, res: Response): Promise<void> => {
  const userId = req.user?.id;

  try {
    if (!userId) {
      res.status(401).json({ message: "Authentication required" });
      return;
    }

    const offers = await Offer.find({ helperId: userId })
      .populate('taskId', 'title status')
      .sort({ createdAt: -1 });

    res.json(offers);
  } catch (err: any) {
    console.error('Get my offers error:', err);
    res.status(500).json({ message: "Server error while fetching offers" });
  }
};