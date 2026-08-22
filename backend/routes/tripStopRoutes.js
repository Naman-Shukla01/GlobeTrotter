import express from 'express';
import {
  addTripStop,
  getTripStops,
  updateTripStop,
  deleteTripStop,
  reorderTripStops,
} from '../controllers/tripStopController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router({ mergeParams: true });

router.use(protect);

router.post('/reorder', reorderTripStops);

router.route('/')
  .post(addTripStop)
  .get(getTripStops);

router.route('/:stopId')
  .put(updateTripStop)
  .delete(deleteTripStop);

export default router;
