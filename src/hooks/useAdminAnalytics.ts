import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

interface OverviewData {
  overview: {
    totalUsers: number;
    totalOrganizations: number;
    totalRetreats: number;
    totalBookings: number;
    periodBookings: number;
    totalRevenue: number;
    periodRevenue: number;
    averageRating: number;
    totalReviews: number;
    totalIntakes: number;
    completedIntakes: number;
  };
  period: number;
}

interface RevenueData {
  dailyRevenue: Array<{ date: string; amount: number }>;
  totalRevenue: number;
  bookingCount: number;
}

interface UserAnalyticsData {
  dailySignups: Array<{ date: string; count: number }>;
  totalNewUsers: number;
  roleDistribution: {
    admin: number;
    provider: number;
    patient: number;
  };
}

interface RetreatAnalyticsData {
  total: number;
  published: number;
  draft: number;
  categoryBreakdown: Array<{ category: string; count: number }>;
  countryBreakdown: Array<{ country: string; count: number }>;
  averageRating: number;
}

interface BookingAnalyticsData {
  dailyBookings: Array<{ date: string; count: number }>;
  statusBreakdown: Array<{ status: string; count: number }>;
  totalBookings: number;
  totalGuests: number;
  conversionRate: string | number;
}

export function useAdminOverview(period: number = 30) {
  return useQuery({
    queryKey: ['admin-analytics-overview', period],
    queryFn: async () => {
      const { data: session } = await supabase.auth.getSession();
      if (!session?.session) throw new Error('Not authenticated');

      const response = await fetch(
        `https://zrgpjylzfqipfsgqczaz.supabase.co/functions/v1/admin-analytics?type=overview&period=${period}`,
        {
          headers: {
            Authorization: `Bearer ${session.session.access_token}`,
            'Content-Type': 'application/json',
          },
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to fetch analytics');
      }

      return response.json() as Promise<OverviewData>;
    },
  });
}

export function useAdminRevenueAnalytics(period: number = 30) {
  return useQuery({
    queryKey: ['admin-analytics-revenue', period],
    queryFn: async () => {
      const { data: session } = await supabase.auth.getSession();
      if (!session?.session) throw new Error('Not authenticated');

      const response = await fetch(
        `https://zrgpjylzfqipfsgqczaz.supabase.co/functions/v1/admin-analytics?type=revenue&period=${period}`,
        {
          headers: {
            Authorization: `Bearer ${session.session.access_token}`,
            'Content-Type': 'application/json',
          },
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to fetch revenue analytics');
      }

      return response.json() as Promise<RevenueData>;
    },
  });
}

export function useAdminUserAnalytics(period: number = 30) {
  return useQuery({
    queryKey: ['admin-analytics-users', period],
    queryFn: async () => {
      const { data: session } = await supabase.auth.getSession();
      if (!session?.session) throw new Error('Not authenticated');

      const response = await fetch(
        `https://zrgpjylzfqipfsgqczaz.supabase.co/functions/v1/admin-analytics?type=users&period=${period}`,
        {
          headers: {
            Authorization: `Bearer ${session.session.access_token}`,
            'Content-Type': 'application/json',
          },
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to fetch user analytics');
      }

      return response.json() as Promise<UserAnalyticsData>;
    },
  });
}

export function useAdminRetreatAnalytics() {
  return useQuery({
    queryKey: ['admin-analytics-retreats'],
    queryFn: async () => {
      const { data: session } = await supabase.auth.getSession();
      if (!session?.session) throw new Error('Not authenticated');

      const response = await fetch(
        `https://zrgpjylzfqipfsgqczaz.supabase.co/functions/v1/admin-analytics?type=retreats`,
        {
          headers: {
            Authorization: `Bearer ${session.session.access_token}`,
            'Content-Type': 'application/json',
          },
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to fetch retreat analytics');
      }

      return response.json() as Promise<RetreatAnalyticsData>;
    },
  });
}

export function useAdminBookingAnalytics(period: number = 30) {
  return useQuery({
    queryKey: ['admin-analytics-bookings', period],
    queryFn: async () => {
      const { data: session } = await supabase.auth.getSession();
      if (!session?.session) throw new Error('Not authenticated');

      const response = await fetch(
        `https://zrgpjylzfqipfsgqczaz.supabase.co/functions/v1/admin-analytics?type=bookings&period=${period}`,
        {
          headers: {
            Authorization: `Bearer ${session.session.access_token}`,
            'Content-Type': 'application/json',
          },
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to fetch booking analytics');
      }

      return response.json() as Promise<BookingAnalyticsData>;
    },
  });
}
