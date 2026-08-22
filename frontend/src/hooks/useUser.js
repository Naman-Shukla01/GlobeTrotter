import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { userService } from '@/services/userService';
import { queryKeys } from '@/lib/queryKeys';

/** Query: current user's profile */
export function useUserProfile() {
  return useQuery({
    queryKey: queryKeys.users.detail('me'),
    queryFn: userService.getProfile,
    enabled: !!localStorage.getItem('gt_token'),
  });
}

/** Mutation: update current user's profile */
export function useUpdateProfile() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: userService.updateProfile,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.users.detail('me') });
      queryClient.invalidateQueries({ queryKey: queryKeys.auth.me() });
    },
  });
}

/** Query: current user's saved destinations */
export function useSavedDestinations() {
  return useQuery({
    queryKey: [...queryKeys.users.detail('me'), 'destinations'],
    queryFn: userService.getSavedDestinations,
    enabled: !!localStorage.getItem('gt_token'),
  });
}

/** Mutation: save a destination city */
export function useSaveDestination() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: userService.saveDestination,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [...queryKeys.users.detail('me'), 'destinations'],
      });
    },
  });
}

/** Mutation: remove a saved destination city */
export function useRemoveDestination() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: userService.removeDestination,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [...queryKeys.users.detail('me'), 'destinations'],
      });
    },
  });
}
