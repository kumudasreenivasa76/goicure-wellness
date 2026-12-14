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
    const action = url.searchParams.get('action') || 'list';
    const bookingId = url.searchParams.get('bookingId');
    const status = url.searchParams.get('status');
    const page = parseInt(url.searchParams.get('page') || '1');
    const limit = parseInt(url.searchParams.get('limit') || '20');

    // Get user's organization and retreats
    const { data: org } = await supabase
      .from('organizations')
      .select('id')
      .eq('owner_id', user.id)
      .single();

    if (!org) {
      return new Response(JSON.stringify({ error: 'No organization found' }), {
        status: 404,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Get all retreat IDs for this organization
    const { data: retreats } = await supabase
      .from('retreats')
      .select('id')
      .eq('organization_id', org.id);

    const retreatIds = retreats?.map(r => r.id) || [];

    let result;

    switch (action) {
      case 'list':
        let query = supabase
          .from('bookings')
          .select(`
            *,
            retreats(id, title, hero_image, location_city, location_country),
            retreat_sessions(id, start_date, end_date),
            profiles:user_id(id, full_name, email, phone, avatar_url)
          `, { count: 'exact' })
          .in('retreat_id', retreatIds)
          .order('created_at', { ascending: false })
          .range((page - 1) * limit, page * limit - 1);

        if (status && status !== 'all') {
          query = query.eq('status', status);
        }

        const { data: bookings, count, error } = await query;
        if (error) throw error;

        result = { 
          bookings, 
          pagination: {
            page,
            limit,
            total: count || 0,
            totalPages: Math.ceil((count || 0) / limit)
          }
        };
        break;

      case 'detail':
        if (!bookingId) {
          return new Response(JSON.stringify({ error: 'Booking ID required' }), {
            status: 400,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          });
        }

        const { data: booking, error: detailError } = await supabase
          .from('bookings')
          .select(`
            *,
            retreats(id, title, hero_image, location_city, location_country, description),
            retreat_sessions(*),
            profiles:user_id(id, full_name, email, phone, avatar_url),
            booking_payments(*),
            reviews(id, rating, comment)
          `)
          .eq('id', bookingId)
          .in('retreat_id', retreatIds)
          .single();

        if (detailError) throw detailError;
        result = { booking };
        break;

      case 'stats':
        const { data: allBookings } = await supabase
          .from('bookings')
          .select('id, status, total_amount, created_at')
          .in('retreat_id', retreatIds);

        const now = new Date();
        const thisMonth = new Date(now.getFullYear(), now.getMonth(), 1);
        const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);

        const thisMonthBookings = allBookings?.filter(b => new Date(b.created_at) >= thisMonth) || [];
        const lastMonthBookings = allBookings?.filter(b => 
          new Date(b.created_at) >= lastMonth && new Date(b.created_at) < thisMonth
        ) || [];

        result = {
          total: allBookings?.length || 0,
          pending: allBookings?.filter(b => b.status === 'pending').length || 0,
          confirmed: allBookings?.filter(b => b.status === 'confirmed').length || 0,
          cancelled: allBookings?.filter(b => b.status === 'cancelled').length || 0,
          completed: allBookings?.filter(b => b.status === 'completed').length || 0,
          thisMonthCount: thisMonthBookings.length,
          lastMonthCount: lastMonthBookings.length,
          thisMonthRevenue: thisMonthBookings.filter(b => b.status === 'confirmed').reduce((sum, b) => sum + Number(b.total_amount), 0),
          lastMonthRevenue: lastMonthBookings.filter(b => b.status === 'confirmed').reduce((sum, b) => sum + Number(b.total_amount), 0),
          totalRevenue: allBookings?.filter(b => b.status === 'confirmed').reduce((sum, b) => sum + Number(b.total_amount), 0) || 0
        };
        break;

      case 'update-status':
        if (!bookingId) {
          return new Response(JSON.stringify({ error: 'Booking ID required' }), {
            status: 400,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          });
        }

        const { status: newStatus } = await req.json();
        const validStatuses = ['pending', 'confirmed', 'cancelled', 'completed', 'refunded'];
        
        if (!validStatuses.includes(newStatus)) {
          return new Response(JSON.stringify({ error: 'Invalid status' }), {
            status: 400,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          });
        }

        const { data: updatedBooking, error: updateError } = await supabase
          .from('bookings')
          .update({ status: newStatus })
          .eq('id', bookingId)
          .in('retreat_id', retreatIds)
          .select()
          .single();

        if (updateError) throw updateError;

        // If cancelled, restore spots
        if (newStatus === 'cancelled' && updatedBooking) {
          await supabase.rpc('increment_session_spots', {
            session_id: updatedBooking.session_id,
            num_spots: updatedBooking.num_guests
          });
        }

        result = { booking: updatedBooking };
        console.log(`Booking ${bookingId} status updated to ${newStatus} by user ${user.id}`);
        break;

      default:
        return new Response(JSON.stringify({ error: 'Invalid action' }), {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
    }

    return new Response(JSON.stringify(result), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('Partner bookings error:', error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
