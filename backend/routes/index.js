import express from 'express';

import authRoutes from './authRoutes.js';
import tripRoutes from './tripRoutes.js';
import cityRoutes from './cityRoutes.js';

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/trips', tripRoutes);
router.use('/cities', cityRoutes);

router.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', message: 'GlobeTrotter API is running' });
});

export default router;
