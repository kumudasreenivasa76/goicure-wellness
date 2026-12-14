import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

interface AdminUser {
  id: string;
  email: string;
  full_name: string | null;
  avatar_url: string | null;
  phone: string | null;
  created_at: string;
  user_roles: { role: string }[];
  organizations: { id: string; name: string; status: string }[];
}

interface UserListResponse {
  users: AdminUser[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

interface UserStatsResponse {
  totalUsers: number;
  newUsersThisMonth: number;
  roleBreakdown: {
    admin: number;
    provider: number;
    patient: number;
  };
  organizations: {
    total: number;
    approved: number;
    pending: number;
  };
}

export function useAdminUsers(params?: {
  page?: number;
  limit?: number;
  search?: string;
  role?: string;
}) {
  const { page = 1, limit = 20, search = '', role } = params || {};

  return useQuery({
    queryKey: ['admin-users', page, limit, search, role],
    queryFn: async () => {
      const { data: session } = await supabase.auth.getSession();
      if (!session?.session) throw new Error('Not authenticated');

      const queryParams = new URLSearchParams({
        action: 'list',
        page: page.toString(),
        limit: limit.toString(),
      });
      if (search) queryParams.set('search', search);
      if (role && role !== 'all') queryParams.set('role', role);

      const { data, error } = await supabase.functions.invoke('admin-users', {
        body: null,
        headers: {
          'Content-Type': 'application/json',
        },
      });

      // Use manual fetch since we need query params
      const response = await fetch(
        `https://zrgpjylzfqipfsgqczaz.supabase.co/functions/v1/admin-users?${queryParams}`,
        {
          headers: {
            Authorization: `Bearer ${session.session.access_token}`,
            'Content-Type': 'application/json',
          },
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to fetch users');
      }

      return response.json() as Promise<UserListResponse>;
    },
  });
}

export function useAdminUserDetail(userId: string | null) {
  return useQuery({
    queryKey: ['admin-user-detail', userId],
    queryFn: async () => {
      if (!userId) throw new Error('User ID required');

      const { data: session } = await supabase.auth.getSession();
      if (!session?.session) throw new Error('Not authenticated');

      const response = await fetch(
        `https://zrgpjylzfqipfsgqczaz.supabase.co/functions/v1/admin-users?action=detail&userId=${userId}`,
        {
          headers: {
            Authorization: `Bearer ${session.session.access_token}`,
            'Content-Type': 'application/json',
          },
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to fetch user');
      }

      return response.json();
    },
    enabled: !!userId,
  });
}

export function useAdminUserStats() {
  return useQuery({
    queryKey: ['admin-user-stats'],
    queryFn: async () => {
      const { data: session } = await supabase.auth.getSession();
      if (!session?.session) throw new Error('Not authenticated');

      const response = await fetch(
        `https://zrgpjylzfqipfsgqczaz.supabase.co/functions/v1/admin-users?action=stats`,
        {
          headers: {
            Authorization: `Bearer ${session.session.access_token}`,
            'Content-Type': 'application/json',
          },
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to fetch stats');
      }

      return response.json() as Promise<UserStatsResponse>;
    },
  });
}

export function useUpdateUserRole() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      userId,
      role,
      action,
    }: {
      userId: string;
      role: string;
      action: 'add' | 'remove';
    }) => {
      const { data: session } = await supabase.auth.getSession();
      if (!session?.session) throw new Error('Not authenticated');

      const response = await fetch(
        `https://zrgpjylzfqipfsgqczaz.supabase.co/functions/v1/admin-users?action=update-role&userId=${userId}`,
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${session.session.access_token}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ role, action }),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to update role');
      }

      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-users'] });
      queryClient.invalidateQueries({ queryKey: ['admin-user-stats'] });
    },
  });
}

export function useSuspendUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (userId: string) => {
      const { data: session } = await supabase.auth.getSession();
      if (!session?.session) throw new Error('Not authenticated');

      const response = await fetch(
        `https://zrgpjylzfqipfsgqczaz.supabase.co/functions/v1/admin-users?action=suspend&userId=${userId}`,
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${session.session.access_token}`,
            'Content-Type': 'application/json',
          },
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to suspend user');
      }

      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-users'] });
    },
  });
}
