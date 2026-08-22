import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { activityService } from '@/services/activityService';
import { queryKeys } from '@/lib/queryKeys';

/** Query: activities for a specific stop */
export function useActivities(stopId) {
  return useQuery({
    queryKey: queryKeys.activities.byStop(stopId),
    queryFn: () => activityService.getByStop(stopId),
    enabled: !!stopId && !!localStorage.getItem('gt_token'),
  });
}

/** Mutation: create an activity on a stop */
export function useCreateActivity(stopId) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data) => activityService.create(stopId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.activities.byStop(stopId) });
    },
  });
}

/** Mutation: update an activity */
export function useUpdateActivity(stopId) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ activityId, data }) =>
      activityService.update(stopId, activityId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.activities.byStop(stopId) });
    },
  });
}

/** Mutation: delete an activity */
export function useDeleteActivity(stopId) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (activityId) => activityService.delete(stopId, activityId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.activities.byStop(stopId) });
    },
  });
}

/** Mutation: reorder activities within a stop */
export function useReorderActivities(stopId) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (order) => activityService.reorder(stopId, order),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.activities.byStop(stopId) });
    },
  });
}

/** Query: public activity catalog (no auth required) */
export function useActivityCatalog(params) {
  return useQuery({
    queryKey: ['activities', 'catalog', params ?? {}],
    queryFn: () => activityService.getCatalog(params),
  });
}
