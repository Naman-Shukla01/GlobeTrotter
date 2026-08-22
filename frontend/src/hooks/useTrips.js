import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { tripService } from '@/services/tripService';
import { queryKeys } from '@/lib/queryKeys';

/** Query: list all trips for the current user */
export function useTrips(params) {
  return useQuery({
    queryKey: queryKeys.trips.all(params),
    queryFn: () => tripService.getAll(params),
    enabled: !!localStorage.getItem('gt_token'),
  });
}

/** Query: single trip detail */
export function useTrip(tripId) {
  return useQuery({
    queryKey: queryKeys.trips.detail(tripId),
    queryFn: () => tripService.getById(tripId),
    enabled: !!tripId && !!localStorage.getItem('gt_token'),
  });
}

/** Mutation: create a new trip */
export function useCreateTrip() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: tripService.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.trips.all() });
      queryClient.invalidateQueries({ queryKey: queryKeys.dashboard.summary() });
    },
  });
}

/** Mutation: update an existing trip */
export function useUpdateTrip(tripId) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data) => tripService.update(tripId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.trips.detail(tripId) });
      queryClient.invalidateQueries({ queryKey: queryKeys.trips.all() });
    },
  });
}

/** Mutation: delete a trip */
export function useDeleteTrip() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: tripService.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.trips.all() });
      queryClient.invalidateQueries({ queryKey: queryKeys.dashboard.summary() });
    },
  });
}

/** Mutation: toggle share link on/off */
export function useToggleShare(tripId) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => tripService.toggleShare(tripId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.trips.detail(tripId) });
    },
  });
}
