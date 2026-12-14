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

    const url = new URL(req.url);
    const period = url.searchParams.get('period') || '30'; // days
    const type = url.searchParams.get('type') || 'overview';

    // Get user's organization
    const { data: org } = await supabase
      .from('organizations')
      .select('id, name, created_at')
      .eq('owner_id', user.id)
      .single();

    if (!org) {
      return new Response(JSON.stringify({ error: 'No organization found' }), {
        status: 404,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Get all retreats for this organization
    const { data: retreats } = await supabase
      .from('retreats')
      .select('id, title, status, rating, review_count, created_at')
      .eq('organization_id', org.id);

    const retreatIds = retreats?.map(r => r.id) || [];

    // Calculate date range
    const endDate = new Date();
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - parseInt(period));

    let result;

    switch (type) {
      case 'overview':
        // Get bookings data
        const { data: bookings } = await supabase
          .from('bookings')
          .select('id, status, total_amount, num_guests, created_at')
          .in('retreat_id', retreatIds);

        const periodBookings = bookings?.filter(b => new Date(b.created_at) >= startDate) || [];
        
        // Get reviews
        const { data: reviews } = await supabase
          .from('reviews')
          .select('id, rating, created_at')
          .in('retreat_id', retreatIds);

        const periodReviews = reviews?.filter(r => new Date(r.created_at) >= startDate) || [];

        result = {
          overview: {
            totalRetreats: retreats?.length || 0,
            publishedRetreats: retreats?.filter(r => r.status === 'published').length || 0,
            totalBookings: bookings?.length || 0,
            periodBookings: periodBookings.length,
            totalRevenue: bookings?.filter(b => b.status === 'confirmed').reduce((sum, b) => sum + Number(b.total_amount), 0) || 0,
            periodRevenue: periodBookings.filter(b => b.status === 'confirmed').reduce((sum, b) => sum + Number(b.total_amount), 0),
            totalGuests: bookings?.filter(b => b.status === 'confirmed').reduce((sum, b) => sum + b.num_guests, 0) || 0,
            periodGuests: periodBookings.filter(b => b.status === 'confirmed').reduce((sum, b) => sum + b.num_guests, 0),
            averageRating: retreats?.length ? retreats.reduce((sum, r) => sum + (r.rating || 0), 0) / retreats.length : 0,
            totalReviews: reviews?.length || 0,
            periodReviews: periodReviews.length
          },
          period: parseInt(period)
        };
        break;

      case 'revenue':
        // Revenue breakdown by day
        const { data: revenueBookings } = await supabase
          .from('bookings')
          .select('total_amount, created_at, status')
          .in('retreat_id', retreatIds)
          .gte('created_at', startDate.toISOString())
          .eq('status', 'confirmed');

        const dailyRevenue: Record<string, number> = {};
        revenueBookings?.forEach(b => {
          const date = new Date(b.created_at).toISOString().split('T')[0];
          dailyRevenue[date] = (dailyRevenue[date] || 0) + Number(b.total_amount);
        });

        result = {
          dailyRevenue: Object.entries(dailyRevenue).map(([date, amount]) => ({ date, amount })).sort((a, b) => a.date.localeCompare(b.date)),
          totalRevenue: revenueBookings?.reduce((sum, b) => sum + Number(b.total_amount), 0) || 0
        };
        break;

      case 'bookings':
        // Bookings breakdown
        const { data: bookingStats } = await supabase
          .from('bookings')
          .select('status, created_at, retreat_id')
          .in('retreat_id', retreatIds)
          .gte('created_at', startDate.toISOString());

        const dailyBookings: Record<string, number> = {};
        const statusBreakdown: Record<string, number> = {};
        const retreatBreakdown: Record<string, number> = {};

        bookingStats?.forEach(b => {
          const date = new Date(b.created_at).toISOString().split('T')[0];
          dailyBookings[date] = (dailyBookings[date] || 0) + 1;
          statusBreakdown[b.status] = (statusBreakdown[b.status] || 0) + 1;
          retreatBreakdown[b.retreat_id] = (retreatBreakdown[b.retreat_id] || 0) + 1;
        });

        // Map retreat IDs to names
        const retreatNames: Record<string, string> = {};
        retreats?.forEach(r => { retreatNames[r.id] = r.title; });

        result = {
          dailyBookings: Object.entries(dailyBookings).map(([date, count]) => ({ date, count })).sort((a, b) => a.date.localeCompare(b.date)),
          statusBreakdown: Object.entries(statusBreakdown).map(([status, count]) => ({ status, count })),
          retreatBreakdown: Object.entries(retreatBreakdown).map(([id, count]) => ({ 
            retreatId: id, 
            retreatName: retreatNames[id] || 'Unknown',
            count 
          })).sort((a, b) => b.count - a.count),
          totalBookings: bookingStats?.length || 0
        };
        break;

      case 'retreats':
        // Retreat performance
        const retreatPerformance = await Promise.all(
          (retreats || []).map(async (retreat) => {
            const { data: retreatBookings } = await supabase
              .from('bookings')
              .select('id, status, total_amount, num_guests')
              .eq('retreat_id', retreat.id);

            return {
              id: retreat.id,
              title: retreat.title,
              status: retreat.status,
              rating: retreat.rating,
              reviewCount: retreat.review_count,
              totalBookings: retreatBookings?.length || 0,
              confirmedBookings: retreatBookings?.filter(b => b.status === 'confirmed').length || 0,
              revenue: retreatBookings?.filter(b => b.status === 'confirmed').reduce((sum, b) => sum + Number(b.total_amount), 0) || 0,
              guests: retreatBookings?.filter(b => b.status === 'confirmed').reduce((sum, b) => sum + b.num_guests, 0) || 0
            };
          })
        );

        result = {
          retreats: retreatPerformance.sort((a, b) => b.revenue - a.revenue)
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
    console.error('Partner analytics error:', error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
