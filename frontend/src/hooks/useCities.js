import { useQuery } from '@tanstack/react-query';
import { cityService } from '@/services/cityService';
import { queryKeys } from '@/lib/queryKeys';
import { useDebounce } from '@/hooks/useUtils';

/** Query: paginated city list with optional filters */
export function useCities(params) {
  return useQuery({
    queryKey: queryKeys.cities.all(params),
    queryFn: () => cityService.getAll(params),
  });
}

/**
 * Query: debounced city search.
 * Automatically debounces the query string so typing doesn't hammer the API.
 * Requires at least 2 characters before fetching.
 */
export function useCitySearch(query, params, debounceMs = 350) {
  const debouncedQuery = useDebounce(query, debounceMs);
  return useQuery({
    queryKey: queryKeys.cities.search(debouncedQuery),
    queryFn: () => cityService.search(debouncedQuery, params),
    enabled: debouncedQuery?.trim().length >= 2,
    staleTime: 30 * 1000, // search results cached 30s
  });
}

/** Query: single city detail with coordinates and map info */
export function useCity(cityId) {
  return useQuery({
    queryKey: queryKeys.cities.detail(cityId),
    queryFn: () => cityService.getById(cityId),
    enabled: !!cityId,
    staleTime: 10 * 60 * 1000, // city details stable for 10 min
  });
}

/** Query: live weather for a city (15-min cache matches backend TTL) */
export function useCityWeather(cityId) {
  return useQuery({
    queryKey: queryKeys.cities.weather(cityId),
    queryFn: () => cityService.getWeather(cityId),
    enabled: !!cityId,
    staleTime: 15 * 60 * 1000, // mirrors backend 15-min in-memory cache
    retry: 1,
  });
}
