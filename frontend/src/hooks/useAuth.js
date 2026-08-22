import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { authService } from '@/services/authService';
import { queryKeys } from '@/lib/queryKeys';

/** Query: fetch the authenticated user from the token */
export function useMe(options = {}) {
  return useQuery({
    queryKey: queryKeys.auth.me(),
    queryFn: authService.getMe,
    // Only run if a token exists in storage
    enabled: !!localStorage.getItem('gt_token'),
    staleTime: 5 * 60 * 1000, // user data stays fresh 5 min
    ...options,
  });
}

/** Mutation: register a new account */
export function useRegister() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: authService.register,
    onSuccess: (data) => {
      if (data.token) localStorage.setItem('gt_token', data.token);
      if (data.user) localStorage.setItem('gt_user', JSON.stringify(data.user));
      queryClient.setQueryData(queryKeys.auth.me(), { data: data.user });
    },
  });
}

/** Mutation: log in */
export function useLogin() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: authService.login,
    onSuccess: (data) => {
      if (data.token) localStorage.setItem('gt_token', data.token);
      if (data.user) localStorage.setItem('gt_user', JSON.stringify(data.user));
      queryClient.setQueryData(queryKeys.auth.me(), { data: data.user });
    },
  });
}

/** Mutation: log out (client-side only — clears storage + cache) */
export function useLogout() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      localStorage.removeItem('gt_token');
      localStorage.removeItem('gt_user');
    },
    onSuccess: () => {
      queryClient.clear();
    },
  });
}

/** Mutation: request a password-reset email */
export function useForgotPassword() {
  return useMutation({ mutationFn: authService.forgotPassword });
}

/** Mutation: submit the new password with reset token */
export function useResetPassword() {
  return useMutation({
    mutationFn: ({ token, password }) => authService.resetPassword(token, password),
  });
}
