import express from 'express';
import {
  createTrip,
  getTrips,
  getTripById,
  updateTrip,
  deleteTrip,
  toggleShare,
} from '../controllers/tripController.js';
import { protect } from '../middleware/authMiddleware.js';
import { getTripBudget, updateTripBudget } from '../controllers/budgetController.js';

import tripStopRoutes from './tripStopRoutes.js';

const router = express.Router();

// Mount nested trip stops router
router.use('/:tripId/stops', tripStopRoutes);

// Apply 'protect' middleware to all trip routes
router.use(protect);

router.route('/:tripId/budget')
  .get(getTripBudget)
  .put(updateTripBudget);

router.route('/')
  .post(createTrip)
  .get(getTrips);

router.route('/:id')
  .get(getTripById)
  .put(updateTrip)
  .delete(deleteTrip);

router.post('/:id/share', toggleShare);

export default router;
