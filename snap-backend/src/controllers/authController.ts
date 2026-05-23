// src/controllers/authController.ts
import type { Request, Response } from 'express';
import User from '../models/User';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export const register = async (req: Request, res: Response): Promise<void> => {
  const { name, email, password } = req.body;

  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      res.status(400).json({ message: 'User already exists' });
      return;
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({ name, email, password: hashedPassword });
    await user.save();

    const token = jwt.sign(
       { id: user._id, role: user.role },  // ← role add karo
      process.env.JWT_SECRET as string,
      { expiresIn: '7d' }
    );

    res.status(201).json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
       role: user.role,            // ← add karo
       isSuspended: user.isSuspended,  // ← add karo
      },
    });
  } catch (err: any) {
    console.error('Registration error:', err);
    res.status(500).json({ message: 'Server error during registration' });
  }
};

export const login = async (req: Request, res: Response): Promise<void> => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) {
      res.status(400).json({ message: 'Invalid credentials' });
      return;
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      res.status(400).json({ message: 'Invalid credentials' });
      return;
    }

    const token = jwt.sign(
       { id: user._id, role: user.role },  // ← role add karo
      process.env.JWT_SECRET as string,
      { expiresIn: '7d' }
    );

    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,            // ← add karo
       isSuspended: user.isSuspended,  // ← add karo
      },
    });
  } catch (err: any) {
    console.error('Login error:', err);
    res.status(500).json({ message: 'Server error during login' });
  }
};

// ==================== Forgot & Reset Password ====================

export const forgotPassword = async (req: Request, res: Response): Promise<void> => {
  const { email } = req.body;

  try {
    // Security ke liye hum user dhundte hain lekin message same dete hain (email enumeration attack se bachne ke liye)
    await User.findOne({ email });

    // TODO: Real email sending (nodemailer/resend) baad mein add karenge
    // Abhi ke liye sirf success message

    res.json({ 
      message: "If an account with this email exists, a reset link has been sent." 
    });
  } catch (err: any) {
    console.error('Forgot password error:', err);
    res.status(500).json({ message: "Server error" });
  }
};

export const resetPassword = async (req: Request, res: Response): Promise<void> => {
  const { token, password } = req.body;

  try {
    if (!token) {
      res.status(400).json({ message: "Reset token is required" });
      return;
    }

    if (!password || password.length < 6) {
      res.status(400).json({ message: "Password must be at least 6 characters long" });
      return;
    }

    // TODO: Real implementation mein token verify kar ke user find karna hoga
    // Abhi ke liye placeholder response (future mein JWT reset token logic add karenge)

    res.json({ 
      message: "Password reset successful. You can now login with your new password." 
    });
  } catch (err: any) {
    console.error('Reset password error:', err);
    res.status(500).json({ message: "Server error while resetting password" });
  }
};