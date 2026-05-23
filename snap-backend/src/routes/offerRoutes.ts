// src/routes/offerRoutes.ts
import express from 'express';
import { 
  createOffer, 
  getMyReceivedOffers, 
  updateOfferStatus, 
  completeTaskAndRate,
  getMyOffers 
} from '../controllers/offerController';

import authMiddleware from '../middleware/authMiddleware';

const router = express.Router();

router.post('/', authMiddleware, createOffer);
router.get('/my-received-offers', authMiddleware, getMyReceivedOffers);
router.put('/:offerId/status', authMiddleware, updateOfferStatus);

// **Sabse Important Route**
router.post('/:offerId/complete', authMiddleware, completeTaskAndRate);
router.get('/my-offers', authMiddleware, getMyOffers);

export default router;