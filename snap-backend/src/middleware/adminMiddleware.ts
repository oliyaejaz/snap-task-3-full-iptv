// src/middleware/adminMiddleware.ts
import { Response, NextFunction } from 'express';
import type { AuthRequest } from './authMiddleware';

const adminMiddleware = (req: AuthRequest, res: Response, next: NextFunction): void => {
  if (!req.user || req.user.role !== 'admin') {
    res.status(403).json({ message: "Access denied. Admin only." });
    return;
  }
  next();
};

export default adminMiddleware;