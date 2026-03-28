import express from 'express';
import { register, login } from '../controllers/authController';
import { forgotPassword, resetPassword } from '../controllers/authController';

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
// New routes
router.post('/forgot-password', forgotPassword);
router.post('/reset-password', resetPassword);

export default router;