import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Tables } from '@/integrations/supabase/types';

type Retreat = Tables<'retreats'>;

export interface SearchFilters {
  query?: string;
  category?: string;
  subcategory?: string;
  location?: string;
  country?: string;
  city?: string;
  setting?: string;
  priceMin?: number;
  priceMax?: number;
  durationMin?: number;
  durationMax?: number;
  dateFrom?: string;
  dateTo?: string;
  roomTypes?: string[];
  foodPreferences?: string[];
  amenities?: string[];
  languages?: string[];
  ageGroup?: string;
  featured?: boolean;
  sortBy?: 'relevance' | 'price-low' | 'price-high' | 'rating' | 'reviews' | 'newest';
  limit?: number;
  offset?: number;
}

export interface CategoryCount {
  category: string;
  count: number;
}

export interface LocationCount {
  country: string;
  city: string;
  count: number;
}

// Fetch retreats with comprehensive filtering
export const useSearchRetreats = (filters: SearchFilters = {}) => {
  return useQuery({
    queryKey: ['search-retreats', filters],
    queryFn: async () => {
      let query = supabase
        .from('retreats')
        .select('*')
        .eq('status', 'published');

      // Text search
      if (filters.query) {
        query = query.or(`title.ilike.%${filters.query}%,description.ilike.%${filters.query}%,location_city.ilike.%${filters.query}%,location_country.ilike.%${filters.query}%`);
      }

      // Category filter
      if (filters.category && filters.category !== 'all') {
        query = query.eq('category', filters.category);
      }

      // Subcategory filter (using categories array)
      if (filters.subcategory) {
        query = query.contains('categories', [filters.subcategory]);
      }

      // Location filters
      if (filters.country && filters.country !== 'all') {
        query = query.ilike('location_country', `%${filters.country}%`);
      }
      if (filters.city) {
        query = query.ilike('location_city', `%${filters.city}%`);
      }

      // Setting/Environment filter
      if (filters.setting && filters.setting !== 'all') {
        query = query.contains('environment', [filters.setting]);
      }

      // Price filters
      if (filters.priceMin !== undefined) {
        query = query.gte('price_min', filters.priceMin);
      }
      if (filters.priceMax !== undefined) {
        query = query.lte('price_max', filters.priceMax);
      }

      // Duration filters
      if (filters.durationMin !== undefined) {
        query = query.gte('duration_days', filters.durationMin);
      }
      if (filters.durationMax !== undefined) {
        query = query.lte('duration_days', filters.durationMax);
      }

      // Room type filter
      if (filters.roomTypes && filters.roomTypes.length > 0) {
        // This would need retreat_rooms join, for now filter on amenities
      }

      // Food preferences filter
      if (filters.foodPreferences && filters.foodPreferences.length > 0) {
        query = query.overlaps('meals_included', filters.foodPreferences);
      }

      // Languages filter
      if (filters.languages && filters.languages.length > 0) {
        query = query.overlaps('languages', filters.languages);
      }

      // Featured filter
      if (filters.featured) {
        query = query.eq('featured', true);
      }

      // Sorting
      switch (filters.sortBy) {
        case 'price-low':
          query = query.order('price_min', { ascending: true });
          break;
        case 'price-high':
          query = query.order('price_max', { ascending: false });
          break;
        case 'rating':
          query = query.order('rating', { ascending: false, nullsFirst: false });
          break;
        case 'reviews':
          query = query.order('review_count', { ascending: false, nullsFirst: false });
          break;
        case 'newest':
          query = query.order('created_at', { ascending: false });
          break;
        default:
          // relevance - featured first, then by rating
          query = query.order('featured', { ascending: false }).order('rating', { ascending: false, nullsFirst: false });
      }

      // Pagination
      if (filters.limit) {
        query = query.limit(filters.limit);
      }
      if (filters.offset) {
        query = query.range(filters.offset, filters.offset + (filters.limit || 20) - 1);
      }

      const { data, error } = await query;
      if (error) throw error;
      return data as Retreat[];
    },
  });
};

// Get retreat counts by category
export const useCategoryCounts = () => {
  return useQuery({
    queryKey: ['category-counts'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('retreats')
        .select('category')
        .eq('status', 'published');

      if (error) throw error;

      // Count by category
      const counts: Record<string, number> = {};
      data?.forEach((retreat) => {
        if (retreat.category) {
          counts[retreat.category] = (counts[retreat.category] || 0) + 1;
        }
      });

      return counts;
    },
  });
};

// Get retreat counts by location
export const useLocationCounts = () => {
  return useQuery({
    queryKey: ['location-counts'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('retreats')
        .select('location_country, location_city')
        .eq('status', 'published');

      if (error) throw error;

      // Count by country
      const countryCounts: Record<string, number> = {};
      const cityCounts: Record<string, number> = {};
      
      data?.forEach((retreat) => {
        if (retreat.location_country) {
          countryCounts[retreat.location_country] = (countryCounts[retreat.location_country] || 0) + 1;
        }
        if (retreat.location_city) {
          const key = `${retreat.location_city}, ${retreat.location_country}`;
          cityCounts[key] = (cityCounts[key] || 0) + 1;
        }
      });

      return { countryCounts, cityCounts };
    },
  });
};

// Get total retreat count
export const useTotalRetreatCount = () => {
  return useQuery({
    queryKey: ['total-retreat-count'],
    queryFn: async () => {
      const { count, error } = await supabase
        .from('retreats')
        .select('*', { count: 'exact', head: true })
        .eq('status', 'published');

      if (error) throw error;
      return count || 0;
    },
  });
};

// Get featured retreats
export const useFeaturedRetreats = (limit: number = 6) => {
  return useQuery({
    queryKey: ['featured-retreats', limit],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('retreats')
        .select('*')
        .eq('status', 'published')
        .eq('featured', true)
        .order('rating', { ascending: false })
        .limit(limit);

      if (error) throw error;
      return data as Retreat[];
    },
  });
};

// Get filter options (distinct values from database)
export const useFilterOptions = () => {
  return useQuery({
    queryKey: ['filter-options'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('retreats')
        .select('category, location_country, location_city, languages, meals_included, environment, meal_type')
        .eq('status', 'published');

      if (error) throw error;

      // Extract unique values
      const categories = new Set<string>();
      const countries = new Set<string>();
      const cities = new Set<string>();
      const languages = new Set<string>();
      const foodTypes = new Set<string>();
      const environments = new Set<string>();

      data?.forEach((retreat) => {
        if (retreat.category) categories.add(retreat.category);
        if (retreat.location_country) countries.add(retreat.location_country);
        if (retreat.location_city) cities.add(retreat.location_city);
        retreat.languages?.forEach((lang) => languages.add(lang));
        retreat.meals_included?.forEach((meal) => foodTypes.add(meal));
        retreat.environment?.forEach((env) => environments.add(env));
        if (retreat.meal_type) foodTypes.add(retreat.meal_type);
      });

      return {
        categories: Array.from(categories).sort(),
        countries: Array.from(countries).sort(),
        cities: Array.from(cities).sort(),
        languages: Array.from(languages).sort(),
        foodTypes: Array.from(foodTypes).sort(),
        environments: Array.from(environments).sort(),
      };
    },
  });
};
