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
    const supabaseAnonKey = Deno.env.get('SUPABASE_ANON_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseAnonKey);

    const url = new URL(req.url);
    
    // Search parameters
    const query = url.searchParams.get('q') || '';
    const category = url.searchParams.get('category');
    const country = url.searchParams.get('country');
    const city = url.searchParams.get('city');
    const minPrice = url.searchParams.get('minPrice');
    const maxPrice = url.searchParams.get('maxPrice');
    const duration = url.searchParams.get('duration');
    const startDate = url.searchParams.get('startDate');
    const endDate = url.searchParams.get('endDate');
    const featured = url.searchParams.get('featured');
    const sortBy = url.searchParams.get('sortBy') || 'rating';
    const sortOrder = url.searchParams.get('sortOrder') || 'desc';
    const page = parseInt(url.searchParams.get('page') || '1');
    const limit = parseInt(url.searchParams.get('limit') || '12');

    // Build query
    let dbQuery = supabase
      .from('retreats')
      .select(`
        id, title, tagline, description, category, subcategory,
        location_country, location_city, location_address,
        price_min, price_max, currency, duration_days, duration_nights,
        max_participants, min_guests, rating, review_count,
        hero_image, images, highlights, ideal_for,
        featured, status, created_at,
        retreat_sessions(id, start_date, end_date, available_spots, price, status),
        organizations(id, name, logo_url)
      `, { count: 'exact' })
      .eq('status', 'published');

    // Apply filters
    if (query) {
      dbQuery = dbQuery.or(`title.ilike.%${query}%,description.ilike.%${query}%,tagline.ilike.%${query}%,location_city.ilike.%${query}%,location_country.ilike.%${query}%`);
    }

    if (category) {
      dbQuery = dbQuery.eq('category', category);
    }

    if (country) {
      dbQuery = dbQuery.ilike('location_country', `%${country}%`);
    }

    if (city) {
      dbQuery = dbQuery.ilike('location_city', `%${city}%`);
    }

    if (minPrice) {
      dbQuery = dbQuery.gte('price_min', parseFloat(minPrice));
    }

    if (maxPrice) {
      dbQuery = dbQuery.lte('price_max', parseFloat(maxPrice));
    }

    if (duration) {
      const durationNum = parseInt(duration);
      if (duration.includes('+')) {
        dbQuery = dbQuery.gte('duration_days', durationNum);
      } else {
        dbQuery = dbQuery.eq('duration_days', durationNum);
      }
    }

    if (featured === 'true') {
      dbQuery = dbQuery.eq('featured', true);
    }

    // Apply sorting
    const validSortFields = ['rating', 'price_min', 'created_at', 'review_count', 'duration_days'];
    const sortField = validSortFields.includes(sortBy) ? sortBy : 'rating';
    dbQuery = dbQuery.order(sortField, { ascending: sortOrder === 'asc' });

    // Apply pagination
    dbQuery = dbQuery.range((page - 1) * limit, page * limit - 1);

    const { data: retreats, count, error } = await dbQuery;

    if (error) throw error;

    // Filter by date availability if specified
    let filteredRetreats = retreats;
    if (startDate || endDate) {
      filteredRetreats = retreats?.filter(retreat => {
        const availableSessions = retreat.retreat_sessions?.filter(session => {
          if (session.status !== 'available' || session.available_spots <= 0) return false;
          if (startDate && new Date(session.start_date) < new Date(startDate)) return false;
          if (endDate && new Date(session.end_date) > new Date(endDate)) return false;
          return true;
        });
        return availableSessions && availableSessions.length > 0;
      });
    }

    // Get facets for filters
    const { data: allRetreats } = await supabase
      .from('retreats')
      .select('category, location_country, location_city')
      .eq('status', 'published');

    const categories = [...new Set(allRetreats?.map(r => r.category).filter(Boolean))];
    const countries = [...new Set(allRetreats?.map(r => r.location_country).filter(Boolean))];
    const cities = [...new Set(allRetreats?.map(r => r.location_city).filter(Boolean))];

    const result = {
      retreats: filteredRetreats || [],
      pagination: {
        page,
        limit,
        total: count || 0,
        totalPages: Math.ceil((count || 0) / limit)
      },
      facets: {
        categories,
        countries,
        cities
      },
      filters: {
        query, category, country, city, minPrice, maxPrice, duration, startDate, endDate, featured, sortBy, sortOrder
      }
    };

    console.log(`Search executed: ${query || 'all'}, ${count} results found`);

    return new Response(JSON.stringify(result), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('Search retreats error:', error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
