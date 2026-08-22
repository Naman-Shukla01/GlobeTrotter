import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { sharingService } from '@/services/sharingService';
import { queryKeys } from '@/lib/queryKeys';

/** Query: fetch a shared trip by its public share token (no auth required) */
export function useSharedTrip(shareToken) {
  return useQuery({
    queryKey: queryKeys.trips.shared(shareToken),
    queryFn: () => sharingService.getSharedTrip(shareToken),
    enabled: !!shareToken,
    staleTime: 5 * 60 * 1000,
    retry: 1,
  });
}

/** Mutation: copy a shared trip into the authenticated user's account */
export function useCopySharedTrip() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: sharingService.copySharedTrip,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.trips.all() });
      queryClient.invalidateQueries({ queryKey: queryKeys.dashboard.summary() });
    },
  });
}
