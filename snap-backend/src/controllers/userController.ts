// src/controllers/userController.ts
import type { Response } from 'express';           // ← Request hata diya
import User from '../models/User';                 // ← { IUser } hata diya
import type { AuthRequest } from '../middleware/authMiddleware';

export const getCurrentUser = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    if (!req.user?.id) {
      res.status(401).json({ message: 'Authentication required' });
      return;
    }

    const user = await User.findById(req.user.id).select('-password');

    if (!user) {
      res.status(404).json({ message: 'User not found' });
      return;
    }

    res.json({
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,           // ← yeh add karo
      isSuspended: user.isSuspended, // ← yeh bhi
      averageRating: user.averageRating,    // ← add karo
      totalRatings: user.totalRatings,      // ← add karo
      completedTasks: user.completedTasks,  // ← add karo
      createdAt: user.createdAt,
    });
  } catch (err: any) {
    console.error('Get current user error:', err);
    res.status(500).json({ message: 'Server error while fetching profile' });
  }
};

export const updateProfile = async (req: AuthRequest, res: Response): Promise<void> => {
  const { name } = req.body;

  try {
    if (!req.user?.id) {
      res.status(401).json({ message: 'Authentication required' });
      return;
    }

    const user = await User.findById(req.user.id);

    if (!user) {
      res.status(404).json({ message: 'User not found' });
      return;
    }

    let updated = false;
    if (name && name !== user.name) {
      user.name = name;
      updated = true;
    }

    if (!updated) {
      res.status(200).json({
        message: 'No changes to update',
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
        },
      });
      return;
    }

    await user.save();

    res.json({
      message: 'Profile updated successfully',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (err: any) {
    console.error('Update profile error:', err);
    res.status(500).json({ message: 'Server error while updating profile' });
  }
};

export const deleteAccount = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    if (!req.user?.id) {
      res.status(401).json({ message: 'Authentication required' });
      return;
    }

    const user = await User.findById(req.user.id);

    if (!user) {
      res.status(404).json({ message: 'User not found' });
      return;
    }

    // Optional: Delete related data (tasks wagera)
    // await Task.deleteMany({ postedBy: req.user.id });

    await User.findByIdAndDelete(req.user.id);

    res.json({ message: 'Account deleted successfully' });
  } catch (err: any) {
    console.error('Delete account error:', err);
    res.status(500).json({ message: 'Server error while deleting account' });
  }
};