import { getExchangeRates } from '../services/currencyService.js';

// @desc    Get currency exchange rates
// @route   GET /api/currency/rates?base=USD&quotes=INR,EUR,GBP
// @access  Public
export const getRates = async (req, res, next) => {
  try {
    const base = (req.query.base || 'USD').toUpperCase();
    const quotesParam = req.query.quotes;

    if (!quotesParam) {
      return res.status(400).json({ success: false, message: 'Please provide target currencies via the "quotes" param (e.g. quotes=INR,EUR,GBP)' });
    }

    const quotes = quotesParam.toUpperCase().split(',').map(c => c.trim()).filter(Boolean);

    if (quotes.length === 0) {
      return res.status(400).json({ success: false, message: 'At least one target currency is required' });
    }

    const rates = await getExchangeRates(base, quotes);

    if (!rates) {
      return res.status(503).json({ success: false, message: 'Currency exchange service is currently unavailable' });
    }

    res.status(200).json({ success: true, data: rates });
  } catch (error) {
    next(error);
  }
};
