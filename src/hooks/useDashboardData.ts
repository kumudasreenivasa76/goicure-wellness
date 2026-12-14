import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

// Get dashboard stats for organization owner
export function useOwnerDashboardStats(organizationId: string | undefined) {
  return useQuery({
    queryKey: ['owner-dashboard-stats', organizationId],
    queryFn: async () => {
      if (!organizationId) return null;

      // Get total revenue from bookings
      const { data: bookings } = await supabase
        .from('bookings')
        .select('total_amount, status, retreats!inner(organization_id)')
        .eq('retreats.organization_id', organizationId);

      const totalRevenue = bookings?.reduce((sum, b) => sum + (b.status === 'confirmed' ? Number(b.total_amount) : 0), 0) || 0;
      const activeBookings = bookings?.filter(b => b.status === 'confirmed' || b.status === 'pending').length || 0;
      const pendingBookings = bookings?.filter(b => b.status === 'pending').length || 0;

      // Get team member count
      const { count: teamCount } = await supabase
        .from('organization_members')
        .select('*', { count: 'exact', head: true })
        .eq('organization_id', organizationId);

      // Get retreats count
      const { count: retreatsCount } = await supabase
        .from('retreats')
        .select('*', { count: 'exact', head: true })
        .eq('organization_id', organizationId);

      return {
        totalRevenue,
        activeBookings,
        pendingBookings,
        teamMembers: teamCount || 0,
        retreatsCount: retreatsCount || 0
      };
    },
    enabled: !!organizationId
  });
}

// Get recent bookings for dashboard
export function useRecentBookings(organizationId: string | undefined, limit = 5) {
  return useQuery({
    queryKey: ['recent-bookings', organizationId, limit],
    queryFn: async () => {
      if (!organizationId) return [];

      const { data, error } = await supabase
        .from('bookings')
        .select(`
          *,
          retreats!inner(title, organization_id),
          profiles:user_id(full_name, email)
        `)
        .eq('retreats.organization_id', organizationId)
        .order('created_at', { ascending: false })
        .limit(limit);

      if (error) throw error;
      return data;
    },
    enabled: !!organizationId
  });
}

// Get retreat manager stats
export function useManagerDashboardStats(organizationId: string | undefined) {
  return useQuery({
    queryKey: ['manager-dashboard-stats', organizationId],
    queryFn: async () => {
      if (!organizationId) return null;

      // Get today's check-ins
      const today = new Date().toISOString().split('T')[0];
      const { data: todaySessions } = await supabase
        .from('retreat_sessions')
        .select('*, retreats!inner(organization_id)')
        .eq('retreats.organization_id', organizationId)
        .eq('start_date', today);

      // Get upcoming sessions
      const { data: upcomingSessions } = await supabase
        .from('retreat_sessions')
        .select('*, retreats!inner(title, organization_id)')
        .eq('retreats.organization_id', organizationId)
        .gte('start_date', today)
        .order('start_date', { ascending: true })
        .limit(10);

      // Get pending bookings
      const { data: pendingBookings } = await supabase
        .from('bookings')
        .select('*, retreats!inner(organization_id)')
        .eq('retreats.organization_id', organizationId)
        .eq('status', 'pending');

      return {
        todayCheckins: todaySessions?.length || 0,
        upcomingSessions: upcomingSessions || [],
        pendingBookings: pendingBookings?.length || 0
      };
    },
    enabled: !!organizationId
  });
}

// Get finance dashboard stats
export function useFinanceDashboardStats(organizationId: string | undefined) {
  return useQuery({
    queryKey: ['finance-dashboard-stats', organizationId],
    queryFn: async () => {
      if (!organizationId) return null;

      const now = new Date();
      const thisMonthStart = new Date(now.getFullYear(), now.getMonth(), 1).toISOString();
      const lastMonthStart = new Date(now.getFullYear(), now.getMonth() - 1, 1).toISOString();
      const lastMonthEnd = new Date(now.getFullYear(), now.getMonth(), 0).toISOString();

      // Get this month's revenue
      const { data: thisMonthBookings } = await supabase
        .from('bookings')
        .select('total_amount, retreats!inner(organization_id)')
        .eq('retreats.organization_id', organizationId)
        .eq('status', 'confirmed')
        .gte('created_at', thisMonthStart);

      // Get last month's revenue
      const { data: lastMonthBookings } = await supabase
        .from('bookings')
        .select('total_amount, retreats!inner(organization_id)')
        .eq('retreats.organization_id', organizationId)
        .eq('status', 'confirmed')
        .gte('created_at', lastMonthStart)
        .lt('created_at', lastMonthEnd);

      const thisMonthRevenue = thisMonthBookings?.reduce((sum, b) => sum + Number(b.total_amount), 0) || 0;
      const lastMonthRevenue = lastMonthBookings?.reduce((sum, b) => sum + Number(b.total_amount), 0) || 0;

      const growthPercent = lastMonthRevenue > 0 
        ? ((thisMonthRevenue - lastMonthRevenue) / lastMonthRevenue * 100).toFixed(1)
        : '0';

      return {
        thisMonthRevenue,
        lastMonthRevenue,
        growthPercent,
        totalBookings: thisMonthBookings?.length || 0
      };
    },
    enabled: !!organizationId
  });
}

// Find user by email (for invitations)
export function useFindUserByEmail(email: string) {
  return useQuery({
    queryKey: ['find-user', email],
    queryFn: async () => {
      if (!email || email.length < 5) return null;

      const { data, error } = await supabase
        .from('profiles')
        .select('id, full_name, email, avatar_url')
        .eq('email', email.toLowerCase())
        .maybeSingle();

      if (error) throw error;
      return data;
    },
    enabled: email.length >= 5 && email.includes('@')
  });
}

// Get facilitator's assigned sessions
export function useFacilitatorSessions(userId: string | undefined) {
  return useQuery({
    queryKey: ['facilitator-sessions', userId],
    queryFn: async () => {
      if (!userId) return [];

      const { data, error } = await supabase
        .from('instructor_session_assignments')
        .select(`
          *,
          retreat_sessions(*),
          instructors(*)
        `)
        .eq('instructors.organization_id', userId);

      if (error) throw error;
      return data || [];
    },
    enabled: !!userId
  });
}

// Get content editor stats
export function useContentEditorStats(organizationId: string | undefined) {
  return useQuery({
    queryKey: ['content-editor-stats', organizationId],
    queryFn: async () => {
      if (!organizationId) return null;

      const { data: retreats } = await supabase
        .from('retreats')
        .select('id, status, updated_at')
        .eq('organization_id', organizationId);

      const draftCount = retreats?.filter(r => r.status === 'draft').length || 0;
      const publishedCount = retreats?.filter(r => r.status === 'published').length || 0;

      return {
        draftRetreats: draftCount,
        publishedRetreats: publishedCount,
        totalRetreats: retreats?.length || 0
      };
    },
    enabled: !!organizationId
  });
}
