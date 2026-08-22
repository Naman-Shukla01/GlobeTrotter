import express from 'express';

import authRoutes from './authRoutes.js';
import tripRoutes from './tripRoutes.js';
import cityRoutes from './cityRoutes.js';
import tripActivityRoutes from './tripActivityRoutes.js';
import activityRoutes from './activityRoutes.js';
import publicRoutes from './publicRoutes.js';
import userRoutes from './userRoutes.js';
import dashboardRoutes from './dashboardRoutes.js';
import adminRoutes from './adminRoutes.js';
import currencyRoutes from './currencyRoutes.js';

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/dashboard', dashboardRoutes);
router.use('/trips', tripRoutes);
router.use('/cities', cityRoutes);
router.use('/stops/:stopId/activities', tripActivityRoutes);
router.use('/activities', activityRoutes);
router.use('/public', publicRoutes);
router.use('/admin', adminRoutes);
router.use('/currency', currencyRoutes);

router.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', message: 'GlobeTrotter API is running' });
});

export default router;
