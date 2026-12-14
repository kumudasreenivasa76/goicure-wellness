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
    const action = url.searchParams.get('action') || 'create';

    let result;

    switch (action) {
      case 'create':
        // Create a new booking
        const { 
          retreatId, 
          sessionId, 
          numGuests, 
          specialRequests,
          guestName,
          guestEmail,
          guestPhone 
        } = await req.json();

        if (!retreatId || !sessionId || !numGuests) {
          return new Response(JSON.stringify({ error: 'Missing required fields' }), {
            status: 400,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          });
        }

        // Get retreat and session details
        const { data: retreat, error: retreatError } = await supabase
          .from('retreats')
          .select('id, title, price_min, price_max, currency, max_participants')
          .eq('id', retreatId)
          .eq('status', 'published')
          .single();

        if (retreatError || !retreat) {
          return new Response(JSON.stringify({ error: 'Retreat not found' }), {
            status: 404,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          });
        }

        const { data: session, error: sessionError } = await supabase
          .from('retreat_sessions')
          .select('*')
          .eq('id', sessionId)
          .eq('retreat_id', retreatId)
          .single();

        if (sessionError || !session) {
          return new Response(JSON.stringify({ error: 'Session not found' }), {
            status: 404,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          });
        }

        // Check availability
        if (session.available_spots < numGuests) {
          return new Response(JSON.stringify({ error: 'Not enough spots available' }), {
            status: 400,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          });
        }

        // Calculate total amount
        const totalAmount = session.price * numGuests;

        // Create booking
        const { data: booking, error: bookingError } = await supabase
          .from('bookings')
          .insert({
            user_id: user.id,
            retreat_id: retreatId,
            session_id: sessionId,
            num_guests: numGuests,
            special_requests: specialRequests,
            total_amount: totalAmount,
            currency: retreat.currency,
            status: 'pending'
          })
          .select()
          .single();

        if (bookingError) throw bookingError;

        // Decrement available spots
        await supabase.rpc('decrement_session_spots', {
          session_id: sessionId,
          num_spots: numGuests
        });

        // Update user profile if guest info provided
        if (guestName || guestPhone) {
          await supabase
            .from('profiles')
            .update({
              full_name: guestName || undefined,
              phone: guestPhone || undefined
            })
            .eq('id', user.id);
        }

        result = {
          booking,
          retreat: {
            id: retreat.id,
            title: retreat.title,
            currency: retreat.currency
          },
          session: {
            id: session.id,
            startDate: session.start_date,
            endDate: session.end_date
          },
          totalAmount
        };

        console.log(`Booking created: ${booking.id} for user ${user.id}, retreat ${retreatId}`);
        break;

      case 'verify':
        // Verify booking exists and belongs to user
        const { bookingId } = await req.json();
        
        const { data: existingBooking, error: verifyError } = await supabase
          .from('bookings')
          .select(`
            *,
            retreats(id, title, hero_image, location_city, location_country),
            retreat_sessions(start_date, end_date)
          `)
          .eq('id', bookingId)
          .eq('user_id', user.id)
          .single();

        if (verifyError || !existingBooking) {
          return new Response(JSON.stringify({ error: 'Booking not found' }), {
            status: 404,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          });
        }

        result = { booking: existingBooking };
        break;

      case 'cancel':
        // Cancel a pending booking
        const { bookingId: cancelBookingId } = await req.json();

        const { data: bookingToCancel } = await supabase
          .from('bookings')
          .select('*')
          .eq('id', cancelBookingId)
          .eq('user_id', user.id)
          .eq('status', 'pending')
          .single();

        if (!bookingToCancel) {
          return new Response(JSON.stringify({ error: 'Booking not found or cannot be cancelled' }), {
            status: 404,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          });
        }

        // Update booking status
        await supabase
          .from('bookings')
          .update({ status: 'cancelled' })
          .eq('id', cancelBookingId);

        // Restore spots
        await supabase.rpc('increment_session_spots', {
          session_id: bookingToCancel.session_id,
          num_spots: bookingToCancel.num_guests
        });

        result = { success: true, message: 'Booking cancelled' };
        console.log(`Booking cancelled: ${cancelBookingId} by user ${user.id}`);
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
    console.error('Checkout error:', error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
