import express from 'express';
import {
  getCities,
  getCityById,
} from '../controllers/cityController.js';

const router = express.Router();

router.route('/')
  .get(getCities);

router.route('/:id')
  .get(getCityById);

export default router;
