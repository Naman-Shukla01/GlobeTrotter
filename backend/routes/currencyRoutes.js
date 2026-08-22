import express from 'express';
import { getRates } from '../controllers/currencyController.js';

const router = express.Router();

router.route('/rates').get(getRates);

export default router;
