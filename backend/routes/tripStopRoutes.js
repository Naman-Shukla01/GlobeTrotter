import express from 'express';
import {
  addTripStop,
  getTripStops,
  updateTripStop,
  deleteTripStop,
} from '../controllers/tripStopController.js';
import { protect } from '../middleware/authMiddleware.js';

// Use mergeParams so we can access :tripId from the parent router
const router = express.Router({ mergeParams: true });

router.use(protect);

router.route('/')
  .post(addTripStop)
  .get(getTripStops);

router.route('/:stopId')
  .put(updateTripStop)
  .delete(deleteTripStop);

export default router;
