import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

interface Organization {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  description: string | null;
  logo_url: string | null;
  website: string | null;
  status: string;
  owner_id: string;
  created_at: string;
  profiles: {
    id: string;
    full_name: string | null;
    email: string;
    avatar_url: string | null;
  } | null;
  memberCount: number;
  retreatCount: number;
  publishedRetreatCount: number;
}

interface OrganizationListResponse {
  organizations: Organization[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

interface OrganizationStatsResponse {
  total: number;
  approved: number;
  pending: number;
  suspended: number;
  newThisMonth: number;
}

interface OrganizationDetailResponse {
  organization: Organization & {
    stats: {
      totalRetreats: number;
      publishedRetreats: number;
      totalBookings: number;
      confirmedBookings: number;
      totalRevenue: number;
    };
    retreats: Array<{
      id: string;
      title: string;
      status: string;
      rating: number | null;
      review_count: number;
      created_at: string;
    }>;
    organization_members: Array<{
      id: string;
      user_id: string;
      role: string;
      status: string;
      created_at: string;
    }>;
    onboarding_applications: Array<{
      id: string;
      status: string;
      submitted_at: string | null;
      reviewed_at: string | null;
    }>;
  };
}

export function useAdminOrganizations(params?: {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
}) {
  const { page = 1, limit = 20, search = '', status } = params || {};

  return useQuery({
    queryKey: ['admin-organizations', page, limit, search, status],
    queryFn: async () => {
      const { data: session } = await supabase.auth.getSession();
      if (!session?.session) throw new Error('Not authenticated');

      const queryParams = new URLSearchParams({
        action: 'list',
        page: page.toString(),
        limit: limit.toString(),
      });
      if (search) queryParams.set('search', search);
      if (status && status !== 'all') queryParams.set('status', status);

      const response = await fetch(
        `https://zrgpjylzfqipfsgqczaz.supabase.co/functions/v1/admin-organizations?${queryParams}`,
        {
          headers: {
            Authorization: `Bearer ${session.session.access_token}`,
            'Content-Type': 'application/json',
          },
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to fetch organizations');
      }

      return response.json() as Promise<OrganizationListResponse>;
    },
  });
}

export function useAdminOrganizationDetail(orgId: string | null) {
  return useQuery({
    queryKey: ['admin-organization-detail', orgId],
    queryFn: async () => {
      if (!orgId) throw new Error('Organization ID required');

      const { data: session } = await supabase.auth.getSession();
      if (!session?.session) throw new Error('Not authenticated');

      const response = await fetch(
        `https://zrgpjylzfqipfsgqczaz.supabase.co/functions/v1/admin-organizations?action=detail&orgId=${orgId}`,
        {
          headers: {
            Authorization: `Bearer ${session.session.access_token}`,
            'Content-Type': 'application/json',
          },
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to fetch organization');
      }

      return response.json() as Promise<OrganizationDetailResponse>;
    },
    enabled: !!orgId,
  });
}

export function useAdminOrganizationStats() {
  return useQuery({
    queryKey: ['admin-organization-stats'],
    queryFn: async () => {
      const { data: session } = await supabase.auth.getSession();
      if (!session?.session) throw new Error('Not authenticated');

      const response = await fetch(
        `https://zrgpjylzfqipfsgqczaz.supabase.co/functions/v1/admin-organizations?action=stats`,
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

      return response.json() as Promise<OrganizationStatsResponse>;
    },
  });
}

export function useApproveOrganization() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (orgId: string) => {
      const { data: session } = await supabase.auth.getSession();
      if (!session?.session) throw new Error('Not authenticated');

      const response = await fetch(
        `https://zrgpjylzfqipfsgqczaz.supabase.co/functions/v1/admin-organizations?action=approve&orgId=${orgId}`,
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
        throw new Error(errorData.error || 'Failed to approve organization');
      }

      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-organizations'] });
      queryClient.invalidateQueries({ queryKey: ['admin-organization-stats'] });
    },
  });
}

export function useSuspendOrganization() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ orgId, reason }: { orgId: string; reason?: string }) => {
      const { data: session } = await supabase.auth.getSession();
      if (!session?.session) throw new Error('Not authenticated');

      const response = await fetch(
        `https://zrgpjylzfqipfsgqczaz.supabase.co/functions/v1/admin-organizations?action=suspend&orgId=${orgId}`,
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${session.session.access_token}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ reason }),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to suspend organization');
      }

      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-organizations'] });
      queryClient.invalidateQueries({ queryKey: ['admin-organization-stats'] });
    },
  });
}
