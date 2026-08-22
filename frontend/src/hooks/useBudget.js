import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { tripService } from '@/services/tripService';
import { queryKeys } from '@/lib/queryKeys';

/** Query: budget for a trip */
export function useBudget(tripId) {
  return useQuery({
    queryKey: queryKeys.budget.byTrip(tripId),
    queryFn: () => tripService.getBudget(tripId),
    enabled: !!tripId && !!localStorage.getItem('gt_token'),
  });
}

/** Mutation: update trip budget */
export function useUpdateBudget(tripId) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data) => tripService.updateBudget(tripId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.budget.byTrip(tripId) });
      queryClient.invalidateQueries({ queryKey: queryKeys.trips.detail(tripId) });
    },
  });
}
