import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { stopService } from '@/services/stopService';
import { queryKeys } from '@/lib/queryKeys';

/** Query: all stops for a trip */
export function useStops(tripId) {
  return useQuery({
    queryKey: queryKeys.stops.byTrip(tripId),
    queryFn: () => stopService.getAll(tripId),
    enabled: !!tripId && !!localStorage.getItem('gt_token'),
  });
}

/** Mutation: add a new stop to a trip */
export function useCreateStop(tripId) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data) => stopService.create(tripId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.stops.byTrip(tripId) });
      queryClient.invalidateQueries({ queryKey: queryKeys.trips.detail(tripId) });
    },
  });
}

/** Mutation: update a stop */
export function useUpdateStop(tripId) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ stopId, data }) => stopService.update(tripId, stopId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.stops.byTrip(tripId) });
    },
  });
}

/** Mutation: delete a stop */
export function useDeleteStop(tripId) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (stopId) => stopService.delete(tripId, stopId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.stops.byTrip(tripId) });
      queryClient.invalidateQueries({ queryKey: queryKeys.trips.detail(tripId) });
    },
  });
}

/** Mutation: reorder stops within a trip */
export function useReorderStops(tripId) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (order) => stopService.reorder(tripId, order),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.stops.byTrip(tripId) });
    },
  });
}
