import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

export interface SearchFilters {
  query?: string;
  location?: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  startDate?: string;
  endDate?: string;
  duration?: string;
  amenities?: string[];
  rating?: number;
  sortBy?: 'price_asc' | 'price_desc' | 'rating' | 'newest';
}

export interface SearchResult {
  id: string;
  title: string;
  description: string;
  location_city: string;
  location_country: string;
  price_min: number;
  price_max: number;
  currency: string;
  duration_days: number;
  rating: number | null;
  review_count: number | null;
  hero_image: string | null;
  category: string;
  highlights: string[] | null;
  organization_id: string;
}

export function useAdvancedSearch(filters: SearchFilters) {
  return useQuery({
    queryKey: ['advanced-search', filters],
    queryFn: async () => {
      let query = supabase
        .from('retreats')
        .select(`
          id, title, description, location_city, location_country, price_min, price_max, currency,
          duration_days, rating, review_count, hero_image, category,
          highlights, organization_id
        `)
        .eq('status', 'published');

      // Text search
      if (filters.query) {
        query = query.or(`title.ilike.%${filters.query}%,description.ilike.%${filters.query}%,location_city.ilike.%${filters.query}%`);
      }

      // Location filter
      if (filters.location) {
        query = query.or(`location_city.ilike.%${filters.location}%,location_country.ilike.%${filters.location}%`);
      }

      // Category filter
      if (filters.category) {
        query = query.eq('category', filters.category);
      }

      // Price range
      if (filters.minPrice !== undefined) {
        query = query.gte('price_min', filters.minPrice);
      }
      if (filters.maxPrice !== undefined) {
        query = query.lte('price_max', filters.maxPrice);
      }

      // Rating filter
      if (filters.rating) {
        query = query.gte('rating', filters.rating);
      }

      // Duration filter
      if (filters.duration) {
        const [min, max] = filters.duration.split('-').map(Number);
        if (min) query = query.gte('duration_days', min);
        if (max) query = query.lte('duration_days', max);
      }

      // Sorting
      switch (filters.sortBy) {
        case 'price_asc':
          query = query.order('price_min', { ascending: true });
          break;
        case 'price_desc':
          query = query.order('price_min', { ascending: false });
          break;
        case 'rating':
          query = query.order('rating', { ascending: false, nullsFirst: false });
          break;
        case 'newest':
        default:
          query = query.order('created_at', { ascending: false });
      }

      const { data, error } = await query.limit(50);
      if (error) throw error;

      // Log search for analytics
      await logSearch(filters, data?.length || 0);

      return data as SearchResult[];
    },
    enabled: true,
  });
}

async function logSearch(filters: SearchFilters, resultsCount: number) {
  try {
    const { data: { user } } = await supabase.auth.getUser();
    const sessionId = sessionStorage.getItem('session_id') || crypto.randomUUID();
    sessionStorage.setItem('session_id', sessionId);

    await supabase.from('search_history').insert({
      user_id: user?.id || null,
      session_id: sessionId,
      query: filters.query || null,
      filters: filters as any,
      results_count: resultsCount,
    });
  } catch (e) {
    console.error('Failed to log search:', e);
  }
}

export function useSearchSuggestions(query: string) {
  return useQuery({
    queryKey: ['search-suggestions', query],
    queryFn: async () => {
      if (!query || query.length < 2) return [];

      const { data, error } = await supabase
        .from('retreats')
        .select('title, location_city, category')
        .eq('status', 'published')
        .or(`title.ilike.%${query}%,location_city.ilike.%${query}%`)
        .limit(10);

      if (error) throw error;

      const suggestions = new Set<string>();
      data?.forEach(item => {
        if (item.title?.toLowerCase().includes(query.toLowerCase())) {
          suggestions.add(item.title);
        }
        if (item.location_city?.toLowerCase().includes(query.toLowerCase())) {
          suggestions.add(item.location_city);
        }
      });

      return Array.from(suggestions).slice(0, 5);
    },
    enabled: query.length >= 2,
  });
}

export function usePopularSearches() {
  return useQuery({
    queryKey: ['popular-searches'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('search_history')
        .select('query')
        .not('query', 'is', null)
        .order('created_at', { ascending: false })
        .limit(100);

      if (error) throw error;

      // Count frequency
      const counts: Record<string, number> = {};
      data?.forEach(item => {
        if (item.query) {
          counts[item.query] = (counts[item.query] || 0) + 1;
        }
      });

      return Object.entries(counts)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 10)
        .map(([query]) => query);
    },
  });
}
