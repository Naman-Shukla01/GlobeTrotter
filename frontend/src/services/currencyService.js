import client from '@/lib/axiosClient';

/**
 * Currency service — maps to /api/currency (public)
 *
 * GET /api/currency/rates?base=USD&quotes=INR,EUR,GBP
 */
export const currencyService = {
  /** Get exchange rates for a set of target currencies */
  getRates: (base = 'USD', quotes = []) =>
    client
      .get('/currency/rates', { params: { base, quotes: quotes.join(',') } })
      .then((r) => r.data),
};
