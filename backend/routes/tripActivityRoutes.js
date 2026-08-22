import express from 'express';
import {
  addTripActivity,
  updateTripActivity,
  deleteTripActivity,
  reorderTripActivities,
} from '../controllers/tripActivityController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router({ mergeParams: true });

router.use(protect);

router.post('/reorder', reorderTripActivities);

router.route('/')
  .post(addTripActivity);

router.route('/:activityId')
  .put(updateTripActivity)
  .delete(deleteTripActivity);

export default router;
