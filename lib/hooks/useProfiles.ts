import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../supabase';
import {
  getProfile,
  getOnlineProfiles,
  createProfile,
  updateProfile,
  toggleOnlineStatus,
} from '../api/profiles';
import { Profile } from '../../types';

export function useProfile(userId: string | undefined) {
  return useQuery<Profile | null>({
    queryKey: ['profile', userId],
    queryFn: () => (userId ? getProfile(userId) : null),
    enabled: !!userId,
  });
}

export function useOnlineProfiles(excludeUserId: string | undefined) {
  return useQuery<Profile[]>({
    queryKey: ['onlineProfiles', excludeUserId],
    queryFn: () => (excludeUserId ? getOnlineProfiles(excludeUserId) : []),
    enabled: !!excludeUserId,
    refetchInterval: 30000, // Refetch every 30 seconds
  });
}

export function useCreateProfile() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createProfile,
    onSuccess: (data) => {
      if (data) {
        queryClient.setQueryData(['profile', data.id], data);
      }
    },
  });
}

export function useUpdateProfile() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ userId, updates }: { userId: string; updates: Partial<Profile> }) =>
      updateProfile(userId, updates),
    onSuccess: (data, variables) => {
      if (data) {
        queryClient.setQueryData(['profile', variables.userId], data);
        queryClient.invalidateQueries({ queryKey: ['onlineProfiles'] });
      }
    },
  });
}

export function useToggleOnlineStatus() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ userId, isOnline }: { userId: string; isOnline: boolean }) =>
      toggleOnlineStatus(userId, isOnline),
    onSuccess: (data, variables) => {
      if (data) {
        queryClient.setQueryData(['profile', variables.userId], data);
        queryClient.invalidateQueries({ queryKey: ['onlineProfiles'] });
      }
    },
  });
}

