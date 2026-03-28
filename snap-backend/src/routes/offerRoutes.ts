// src/routes/offerRoutes.ts
import express from 'express';
import { 
  createOffer, 
  getMyReceivedOffers, 
  updateOfferStatus 
} from '../controllers/offerController';
import authMiddleware from '../middleware/authMiddleware';

const router = express.Router();

// Make an offer
router.post('/', authMiddleware, createOffer);

// Get offers received by me (for Dashboard)
router.get('/my-received-offers', authMiddleware, getMyReceivedOffers);

// Accept or Reject offer
router.put('/:offerId/status', authMiddleware, updateOfferStatus);

export default router;