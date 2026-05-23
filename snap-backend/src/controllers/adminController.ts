// src/controllers/adminController.ts
import { Response } from 'express';
import User from '../models/User';
import type { AuthRequest } from '../middleware/authMiddleware';

export const getAllUsers = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const users = await User.find()
      .select('-password')
      .sort({ createdAt: -1 });
    
    res.json(users);
  } catch (err: any) {
    console.error(err);
    res.status(500).json({ message: "Server error while fetching users" });
  }
};

export const suspendUser = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { userId } = req.params;

    const user = await User.findById(userId);
    if (!user) {
      res.status(404).json({ message: "User not found" });
      return;
    }

    user.isSuspended = !user.isSuspended;
    await user.save();

    res.json({
      message: `User ${user.isSuspended ? 'suspended' : 'unsuspended'} successfully`,
      user
    });
  } catch (err: any) {
    console.error(err);
    res.status(500).json({ message: "Server error while updating user" });
  }
};