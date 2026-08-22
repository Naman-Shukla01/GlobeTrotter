import express from 'express';
import {
  getPublicTrip,
  copyPublicTrip,
} from '../controllers/publicController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Public route to view the itinerary
router.get('/trips/:shareToken', getPublicTrip);

// Protected route to copy the public itinerary to your own account
router.post('/trips/:shareToken/copy', protect, copyPublicTrip);

export default router;
