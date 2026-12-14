import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

export interface PartnerAnalytics {
  id: string;
  organization_id: string;
  date: string;
  views: number;
  inquiries: number;
  bookings: number;
  revenue: number;
  created_at: string;
}

export function usePartnerAnalytics(organizationId: string, dateRange?: { start: string; end: string }) {
  return useQuery({
    queryKey: ['partner-analytics', organizationId, dateRange],
    queryFn: async () => {
      let query = supabase
        .from('partner_analytics')
        .select('*')
        .eq('organization_id', organizationId)
        .order('date', { ascending: false });

      if (dateRange) {
        query = query.gte('date', dateRange.start).lte('date', dateRange.end);
      }

      const { data, error } = await query;
      if (error) throw error;
      return data as PartnerAnalytics[];
    },
    enabled: !!organizationId,
  });
}

export function usePartnerAnalyticsSummary(organizationId: string) {
  return useQuery({
    queryKey: ['partner-analytics-summary', organizationId],
    queryFn: async () => {
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

      const { data, error } = await supabase
        .from('partner_analytics')
        .select('views, inquiries, bookings, revenue')
        .eq('organization_id', organizationId)
        .gte('date', thirtyDaysAgo.toISOString().split('T')[0]);

      if (error) throw error;

      const summary = (data || []).reduce(
        (acc, row) => ({
          totalViews: acc.totalViews + (row.views || 0),
          totalInquiries: acc.totalInquiries + (row.inquiries || 0),
          totalBookings: acc.totalBookings + (row.bookings || 0),
          totalRevenue: acc.totalRevenue + Number(row.revenue || 0),
        }),
        { totalViews: 0, totalInquiries: 0, totalBookings: 0, totalRevenue: 0 }
      );

      return summary;
    },
    enabled: !!organizationId,
  });
}

export function useTrackView() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ organizationId }: { organizationId: string }) => {
      const today = new Date().toISOString().split('T')[0];

      // Upsert analytics for today
      const { data: existing } = await supabase
        .from('partner_analytics')
        .select('id, views')
        .eq('organization_id', organizationId)
        .eq('date', today)
        .single();

      if (existing) {
        const { error } = await supabase
          .from('partner_analytics')
          .update({ views: (existing.views || 0) + 1 })
          .eq('id', existing.id);
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from('partner_analytics')
          .insert({ organization_id: organizationId, date: today, views: 1 });
        if (error) throw error;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['partner-analytics'] });
    },
  });
}
