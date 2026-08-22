import { FRANKFURTER_URL } from '../config/externalApis.js';

const TIMEOUT_MS = 5000;
const CACHE_TTL_MS = 60 * 60 * 1000; // 1 hour

// In-memory cache: key = "BASE-QUOTES", value = { data, expiresAt }
const ratesCache = new Map();

const fetchWithTimeout = (url, ms) => {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), ms);
  return fetch(url, { signal: controller.signal }).finally(() => clearTimeout(timer));
};

/**
 * Returns exchange rates from Frankfurter API.
 * Caches results in memory for 1 hour.
 * @param {string} base - Base currency code (e.g. 'USD')
 * @param {string[]} quotes - Array of target currency codes (e.g. ['INR', 'EUR'])
 * @returns {{ base: string, rates: object, date: string } | null}
 */
export const getExchangeRates = async (base, quotes) => {
  const cacheKey = `${base}-${quotes.sort().join(',')}`;
  const cached = ratesCache.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) {
    return cached.data;
  }

  try {
    const params = new URLSearchParams({ from: base, to: quotes.join(',') });
    const res = await fetchWithTimeout(`${FRANKFURTER_URL}?${params}`, TIMEOUT_MS);
    if (!res.ok) return null;

    const raw = await res.json();

    const result = { base: raw.base, rates: raw.rates, date: raw.date };

    ratesCache.set(cacheKey, { data: result, expiresAt: Date.now() + CACHE_TTL_MS });

    return result;
  } catch {
    return null;
  }
};
