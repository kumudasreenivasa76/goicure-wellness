import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.38.4";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      return new Response(JSON.stringify({ error: 'Unauthorized' }), {
        status: 401,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const token = authHeader.replace('Bearer ', '');
    const { data: { user }, error: authError } = await supabase.auth.getUser(token);
    
    if (authError || !user) {
      return new Response(JSON.stringify({ error: 'Invalid token' }), {
        status: 401,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Check if user is admin
    const { data: userRoles } = await supabase
      .from('user_roles')
      .select('role')
      .eq('user_id', user.id);

    const isAdmin = userRoles?.some(r => r.role === 'admin');
    if (!isAdmin) {
      return new Response(JSON.stringify({ error: 'Admin access required' }), {
        status: 403,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const url = new URL(req.url);
    const type = url.searchParams.get('type') || 'overview';
    const period = parseInt(url.searchParams.get('period') || '30');

    const endDate = new Date();
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - period);

    let result;

    switch (type) {
      case 'overview':
        // Get all key metrics
        const [
          { count: userCount },
          { count: orgCount },
          { count: retreatCount },
          { data: bookings },
          { data: reviews },
          { data: intakes }
        ] = await Promise.all([
          supabase.from('profiles').select('*', { count: 'exact', head: true }),
          supabase.from('organizations').select('*', { count: 'exact', head: true }),
          supabase.from('retreats').select('*', { count: 'exact', head: true }).eq('status', 'published'),
          supabase.from('bookings').select('id, status, total_amount, created_at'),
          supabase.from('reviews').select('id, rating, created_at'),
          supabase.from('guest_intakes').select('id, status, created_at')
        ]);

        const periodBookings = bookings?.filter(b => new Date(b.created_at) >= startDate) || [];
        const periodRevenue = periodBookings.filter(b => b.status === 'confirmed').reduce((sum, b) => sum + Number(b.total_amount), 0);

        result = {
          overview: {
            totalUsers: userCount || 0,
            totalOrganizations: orgCount || 0,
            totalRetreats: retreatCount || 0,
            totalBookings: bookings?.length || 0,
            periodBookings: periodBookings.length,
            totalRevenue: bookings?.filter(b => b.status === 'confirmed').reduce((sum, b) => sum + Number(b.total_amount), 0) || 0,
            periodRevenue,
            averageRating: reviews?.length ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length : 0,
            totalReviews: reviews?.length || 0,
            totalIntakes: intakes?.length || 0,
            completedIntakes: intakes?.filter(i => i.status === 'completed').length || 0
          },
          period
        };
        break;

      case 'revenue':
        const { data: revenueBookings } = await supabase
          .from('bookings')
          .select('total_amount, currency, created_at, status')
          .gte('created_at', startDate.toISOString())
          .eq('status', 'confirmed');

        const dailyRevenue: Record<string, number> = {};
        revenueBookings?.forEach(b => {
          const date = new Date(b.created_at).toISOString().split('T')[0];
          dailyRevenue[date] = (dailyRevenue[date] || 0) + Number(b.total_amount);
        });

        result = {
          dailyRevenue: Object.entries(dailyRevenue).map(([date, amount]) => ({ date, amount })).sort((a, b) => a.date.localeCompare(b.date)),
          totalRevenue: revenueBookings?.reduce((sum, b) => sum + Number(b.total_amount), 0) || 0,
          bookingCount: revenueBookings?.length || 0
        };
        break;

      case 'users':
        const { data: userStats } = await supabase
          .from('profiles')
          .select('id, created_at')
          .gte('created_at', startDate.toISOString());

        const dailySignups: Record<string, number> = {};
        userStats?.forEach(u => {
          const date = new Date(u.created_at).toISOString().split('T')[0];
          dailySignups[date] = (dailySignups[date] || 0) + 1;
        });

        const { data: roleData } = await supabase
          .from('user_roles')
          .select('role');

        result = {
          dailySignups: Object.entries(dailySignups).map(([date, count]) => ({ date, count })).sort((a, b) => a.date.localeCompare(b.date)),
          totalNewUsers: userStats?.length || 0,
          roleDistribution: {
            admin: roleData?.filter(r => r.role === 'admin').length || 0,
            provider: roleData?.filter(r => r.role === 'provider').length || 0,
            patient: roleData?.filter(r => r.role === 'patient').length || 0
          }
        };
        break;

      case 'retreats':
        const { data: retreatStats } = await supabase
          .from('retreats')
          .select('id, category, status, rating, review_count, created_at, location_country');

        const categoryBreakdown: Record<string, number> = {};
        const countryBreakdown: Record<string, number> = {};
        retreatStats?.forEach(r => {
          categoryBreakdown[r.category] = (categoryBreakdown[r.category] || 0) + 1;
          if (r.location_country) {
            countryBreakdown[r.location_country] = (countryBreakdown[r.location_country] || 0) + 1;
          }
        });

        result = {
          total: retreatStats?.length || 0,
          published: retreatStats?.filter(r => r.status === 'published').length || 0,
          draft: retreatStats?.filter(r => r.status === 'draft').length || 0,
          categoryBreakdown: Object.entries(categoryBreakdown).map(([category, count]) => ({ category, count })).sort((a, b) => b.count - a.count),
          countryBreakdown: Object.entries(countryBreakdown).map(([country, count]) => ({ country, count })).sort((a, b) => b.count - a.count).slice(0, 10),
          averageRating: retreatStats?.filter(r => r.rating).reduce((sum, r) => sum + (r.rating || 0), 0) / (retreatStats?.filter(r => r.rating).length || 1)
        };
        break;

      case 'bookings':
        const { data: bookingStats } = await supabase
          .from('bookings')
          .select('id, status, total_amount, num_guests, created_at')
          .gte('created_at', startDate.toISOString());

        const dailyBookings: Record<string, number> = {};
        const statusBreakdown: Record<string, number> = {};
        bookingStats?.forEach(b => {
          const date = new Date(b.created_at).toISOString().split('T')[0];
          dailyBookings[date] = (dailyBookings[date] || 0) + 1;
          statusBreakdown[b.status] = (statusBreakdown[b.status] || 0) + 1;
        });

        result = {
          dailyBookings: Object.entries(dailyBookings).map(([date, count]) => ({ date, count })).sort((a, b) => a.date.localeCompare(b.date)),
          statusBreakdown: Object.entries(statusBreakdown).map(([status, count]) => ({ status, count })),
          totalBookings: bookingStats?.length || 0,
          totalGuests: bookingStats?.reduce((sum, b) => sum + b.num_guests, 0) || 0,
          conversionRate: bookingStats?.length ? (bookingStats.filter(b => b.status === 'confirmed').length / bookingStats.length * 100).toFixed(1) : 0
        };
        break;

      default:
        return new Response(JSON.stringify({ error: 'Invalid analytics type' }), {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
    }

    return new Response(JSON.stringify(result), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('Admin analytics error:', error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
