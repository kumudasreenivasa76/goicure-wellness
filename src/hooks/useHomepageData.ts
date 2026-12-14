import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

export interface FeaturedRetreat {
  id: string;
  title: string;
  location_city: string;
  location_country: string;
  rating: number | null;
  review_count: number | null;
  price_min: number;
  price_max: number;
  hero_image: string | null;
  images: string[] | null;
  duration_days: number;
  duration_nights: number | null;
  category: string;
  categories: string[] | null;
  featured: boolean;
  tagline: string | null;
  badges_style: string[] | null;
}

export interface PopularRetreat {
  id: string;
  title: string;
  location_city: string;
  location_country: string;
  rating: number | null;
  review_count: number | null;
  hero_image: string | null;
  images: string[] | null;
  category: string;
}

// Fetch featured retreats for carousel
export const useFeaturedRetreats = (limit: number = 6) => {
  return useQuery({
    queryKey: ['featured-retreats', limit],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('retreats')
        .select(`
          id,
          title,
          location_city,
          location_country,
          rating,
          review_count,
          price_min,
          price_max,
          hero_image,
          images,
          duration_days,
          duration_nights,
          category,
          categories,
          featured,
          tagline,
          badges_style
        `)
        .eq('status', 'published')
        .eq('featured', true)
        .order('rating', { ascending: false, nullsFirst: false })
        .limit(limit);

      if (error) {
        console.error('Error fetching featured retreats:', error);
        throw error;
      }

      return data as FeaturedRetreat[];
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

// Fetch popular picks (top rated retreats)
export const usePopularRetreats = (limit: number = 6) => {
  return useQuery({
    queryKey: ['popular-retreats', limit],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('retreats')
        .select(`
          id,
          title,
          location_city,
          location_country,
          rating,
          review_count,
          hero_image,
          images,
          category
        `)
        .eq('status', 'published')
        .order('rating', { ascending: false, nullsFirst: false })
        .order('review_count', { ascending: false, nullsFirst: false })
        .limit(limit);

      if (error) {
        console.error('Error fetching popular retreats:', error);
        throw error;
      }

      return data as PopularRetreat[];
    },
    staleTime: 5 * 60 * 1000,
  });
};

// Fetch retreats by category
export const useRetreatsByCategory = (category: string, limit: number = 4) => {
  return useQuery({
    queryKey: ['retreats-by-category', category, limit],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('retreats')
        .select(`
          id,
          title,
          location_city,
          location_country,
          rating,
          review_count,
          price_min,
          hero_image,
          images,
          duration_days,
          category
        `)
        .eq('status', 'published')
        .or(`category.eq.${category},categories.cs.{${category}}`)
        .order('rating', { ascending: false, nullsFirst: false })
        .limit(limit);

      if (error) {
        console.error('Error fetching retreats by category:', error);
        throw error;
      }

      return data;
    },
    enabled: !!category,
    staleTime: 5 * 60 * 1000,
  });
};

// Fetch retreats by location
export const useRetreatsByLocation = (country: string, limit: number = 4) => {
  return useQuery({
    queryKey: ['retreats-by-location', country, limit],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('retreats')
        .select(`
          id,
          title,
          location_city,
          location_country,
          rating,
          review_count,
          price_min,
          hero_image,
          images
        `)
        .eq('status', 'published')
        .ilike('location_country', `%${country}%`)
        .order('rating', { ascending: false, nullsFirst: false })
        .limit(limit);

      if (error) {
        console.error('Error fetching retreats by location:', error);
        throw error;
      }

      return data;
    },
    enabled: !!country,
    staleTime: 5 * 60 * 1000,
  });
};

// Fetch upcoming retreats (with sessions starting soon)
export const useUpcomingRetreats = (limit: number = 4) => {
  return useQuery({
    queryKey: ['upcoming-retreats', limit],
    queryFn: async () => {
      const today = new Date().toISOString().split('T')[0];
      
      const { data, error } = await supabase
        .from('retreat_sessions')
        .select(`
          id,
          start_date,
          end_date,
          price,
          available_spots,
          retreat:retreats!inner(
            id,
            title,
            location_city,
            location_country,
            rating,
            review_count,
            hero_image,
            images,
            category
          )
        `)
        .eq('status', 'available')
        .gte('start_date', today)
        .order('start_date', { ascending: true })
        .limit(limit);

      if (error) {
        console.error('Error fetching upcoming retreats:', error);
        throw error;
      }

      return data;
    },
    staleTime: 5 * 60 * 1000,
  });
};

// Get retreat statistics for trust section
export const useRetreatStats = () => {
  return useQuery({
    queryKey: ['retreat-stats'],
    queryFn: async () => {
      const { count: retreatCount, error: retreatError } = await supabase
        .from('retreats')
        .select('*', { count: 'exact', head: true })
        .eq('status', 'published');

      if (retreatError) {
        console.error('Error fetching retreat count:', retreatError);
      }

      const { count: reviewCount, error: reviewError } = await supabase
        .from('reviews')
        .select('*', { count: 'exact', head: true });

      if (reviewError) {
        console.error('Error fetching review count:', reviewError);
      }

      const { data: avgRating, error: ratingError } = await supabase
        .from('retreats')
        .select('rating')
        .eq('status', 'published')
        .not('rating', 'is', null);

      if (ratingError) {
        console.error('Error fetching avg rating:', ratingError);
      }

      const averageRating = avgRating && avgRating.length > 0
        ? avgRating.reduce((sum, r) => sum + (r.rating || 0), 0) / avgRating.length
        : 0;

      return {
        totalRetreats: retreatCount || 0,
        totalReviews: reviewCount || 0,
        averageRating: Math.round(averageRating * 10) / 10,
      };
    },
    staleTime: 10 * 60 * 1000, // 10 minutes
  });
};
