import express from 'express';
import {
  getMe,
  updateMe,
  getSavedDestinations,
  addSavedDestination,
  removeSavedDestination,
} from '../controllers/userController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Apply auth middleware to all user routes
router.use(protect);

router.route('/me')
  .get(getMe)
  .put(updateMe);

router.route('/me/destinations')
  .get(getSavedDestinations)
  .post(addSavedDestination);

router.route('/me/destinations/:cityId')
  .delete(removeSavedDestination);

export default router;
