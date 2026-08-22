import express from 'express';
import { getAnalytics } from '../controllers/adminController.js';
import { protect } from '../middleware/authMiddleware.js';
import { authorizeAdmin } from '../middleware/adminMiddleware.js';

const router = express.Router();

// Apply auth middleware AND admin authorization to all routes in this file
router.use(protect, authorizeAdmin);

router.route('/analytics')
  .get(getAnalytics);

export default router;
