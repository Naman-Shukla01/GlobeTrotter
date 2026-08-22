import express from 'express';
import {
  getCities,
  getCityById,
  searchCities,
  getCityWeather,
} from '../controllers/cityController.js';

const router = express.Router();

// /search MUST come before /:id so Express doesn't interpret "search" as an ID
router.route('/search').get(searchCities);

router.route('/').get(getCities);

router.route('/:id').get(getCityById);
router.route('/:id/weather').get(getCityWeather);

export default router;
