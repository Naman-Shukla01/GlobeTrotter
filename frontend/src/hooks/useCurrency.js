import { useQuery } from '@tanstack/react-query';
import { currencyService } from '@/services/currencyService';
import { queryKeys } from '@/lib/queryKeys';

/**
 * Query: currency exchange rates.
 *
 * Stale time of 1 hour aligns with the backend's Frankfurter API cache TTL.
 * Retry disabled — stale rates are better than noisy retry toasts for this feature.
 */
export function useCurrencyRates(base = 'USD', quotes = []) {
  return useQuery({
    queryKey: queryKeys.currency.rates(base, quotes),
    queryFn: () => currencyService.getRates(base, quotes),
    enabled: quotes.length > 0,
    staleTime: 60 * 60 * 1000, // 1 hour — mirrors backend Frankfurter cache
    retry: 0,
  });
}
