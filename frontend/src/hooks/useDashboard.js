import { useQuery } from '@tanstack/react-query';
import { dashboardService } from '@/services/dashboardService';
import { queryKeys } from '@/lib/queryKeys';

/** Query: aggregated dashboard data (stats, upcoming trips, recent activity) */
export function useDashboard() {
  return useQuery({
    queryKey: queryKeys.dashboard.summary(),
    queryFn: dashboardService.getSummary,
    enabled: !!localStorage.getItem('gt_token'),
    staleTime: 2 * 60 * 1000, // dashboard refreshes every 2 min
  });
}
