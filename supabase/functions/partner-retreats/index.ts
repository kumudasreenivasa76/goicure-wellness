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
    const retreatId = url.searchParams.get('retreatId');

    // Get user's organization
    const { data: org } = await supabase
      .from('organizations')
      .select('id')
      .eq('owner_id', user.id)
      .single();

    if (!org && action !== 'list') {
      return new Response(JSON.stringify({ error: 'No organization found' }), {
        status: 404,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    let result;

    switch (req.method) {
      case 'GET':
        if (action === 'list') {
          // List all retreats for organization
          const { data: retreats, error } = await supabase
            .from('retreats')
            .select(`
              *,
              retreat_sessions(id, start_date, end_date, available_spots, price, status),
              retreat_rooms(id, room_name, room_type, base_price, quantity),
              retreat_team(id, name, role, photo_url)
            `)
            .eq('organization_id', org?.id)
            .order('created_at', { ascending: false });

          if (error) throw error;
          result = { retreats };
        } else if (action === 'detail' && retreatId) {
          // Get single retreat with all details
          const { data: retreat, error } = await supabase
            .from('retreats')
            .select(`
              *,
              retreat_sessions(*),
              retreat_rooms(*),
              retreat_team(*),
              retreat_addons(*),
              bookings(id, status, total_amount, created_at, num_guests, user_id),
              reviews(id, rating, comment, created_at, user_id)
            `)
            .eq('id', retreatId)
            .eq('organization_id', org?.id)
            .single();

          if (error) throw error;
          result = { retreat };
        } else if (action === 'stats') {
          // Get retreat statistics
          const { data: retreats } = await supabase
            .from('retreats')
            .select('id, status')
            .eq('organization_id', org?.id);

          const { data: bookings } = await supabase
            .from('bookings')
            .select('id, status, total_amount, retreat_id')
            .in('retreat_id', retreats?.map(r => r.id) || []);

          result = {
            totalRetreats: retreats?.length || 0,
            publishedRetreats: retreats?.filter(r => r.status === 'published').length || 0,
            draftRetreats: retreats?.filter(r => r.status === 'draft').length || 0,
            totalBookings: bookings?.length || 0,
            confirmedBookings: bookings?.filter(b => b.status === 'confirmed').length || 0,
            totalRevenue: bookings?.filter(b => b.status === 'confirmed').reduce((sum, b) => sum + Number(b.total_amount), 0) || 0
          };
        }
        break;

      case 'POST':
        const createData = await req.json();
        const { data: newRetreat, error: createError } = await supabase
          .from('retreats')
          .insert({
            ...createData,
            organization_id: org?.id,
            status: 'draft'
          })
          .select()
          .single();

        if (createError) throw createError;
        result = { retreat: newRetreat };
        console.log(`Retreat created: ${newRetreat.id} by user ${user.id}`);
        break;

      case 'PUT':
      case 'PATCH':
        if (!retreatId) {
          return new Response(JSON.stringify({ error: 'Retreat ID required' }), {
            status: 400,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          });
        }
        
        const updateData = await req.json();
        const { data: updatedRetreat, error: updateError } = await supabase
          .from('retreats')
          .update(updateData)
          .eq('id', retreatId)
          .eq('organization_id', org?.id)
          .select()
          .single();

        if (updateError) throw updateError;
        result = { retreat: updatedRetreat };
        console.log(`Retreat updated: ${retreatId} by user ${user.id}`);
        break;

      case 'DELETE':
        if (!retreatId) {
          return new Response(JSON.stringify({ error: 'Retreat ID required' }), {
            status: 400,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          });
        }

        // Soft delete by setting status to archived
        const { error: deleteError } = await supabase
          .from('retreats')
          .update({ status: 'archived' })
          .eq('id', retreatId)
          .eq('organization_id', org?.id);

        if (deleteError) throw deleteError;
        result = { success: true, message: 'Retreat archived' };
        console.log(`Retreat archived: ${retreatId} by user ${user.id}`);
        break;

      default:
        return new Response(JSON.stringify({ error: 'Method not allowed' }), {
          status: 405,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
    }

    return new Response(JSON.stringify(result), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('Partner retreats error:', error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
