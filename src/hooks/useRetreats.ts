import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Tables, TablesInsert, TablesUpdate } from '@/integrations/supabase/types';

type Retreat = Tables<'retreats'>;
type RetreatInsert = TablesInsert<'retreats'>;
type RetreatUpdate = TablesUpdate<'retreats'>;

export const useRetreats = (organizationId?: string) => {
  return useQuery({
    queryKey: ['retreats', organizationId],
    queryFn: async () => {
      if (!organizationId) return [];
      const { data, error } = await supabase
        .from('retreats')
        .select('*')
        .eq('organization_id', organizationId)
        .order('created_at', { ascending: false });
      if (error) throw error;
      return data;
    },
    enabled: !!organizationId,
  });
};

export const useRetreat = (retreatId?: string) => {
  return useQuery({
    queryKey: ['retreat', retreatId],
    queryFn: async () => {
      if (!retreatId) return null;
      const { data, error } = await supabase
        .from('retreats')
        .select('*')
        .eq('id', retreatId)
        .maybeSingle();
      if (error) throw error;
      return data;
    },
    enabled: !!retreatId,
  });
};

export const usePublishedRetreats = (filters?: {
  category?: string;
  country?: string;
  city?: string;
  priceMin?: number;
  priceMax?: number;
  durationMin?: number;
  durationMax?: number;
}) => {
  return useQuery({
    queryKey: ['published-retreats', filters],
    queryFn: async () => {
      let query = supabase
        .from('retreats')
        .select('*')
        .eq('status', 'published');
      
      if (filters?.category) {
        query = query.eq('category', filters.category);
      }
      if (filters?.country) {
        query = query.eq('location_country', filters.country);
      }
      if (filters?.city) {
        query = query.eq('location_city', filters.city);
      }
      if (filters?.priceMin) {
        query = query.gte('price_min', filters.priceMin);
      }
      if (filters?.priceMax) {
        query = query.lte('price_max', filters.priceMax);
      }
      if (filters?.durationMin) {
        query = query.gte('duration_days', filters.durationMin);
      }
      if (filters?.durationMax) {
        query = query.lte('duration_days', filters.durationMax);
      }
      
      const { data, error } = await query.order('featured', { ascending: false }).order('rating', { ascending: false });
      if (error) throw error;
      return data;
    },
  });
};

export const useCreateRetreat = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (retreat: RetreatInsert) => {
      const { data, error } = await supabase
        .from('retreats')
        .insert(retreat)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['retreats', data.organization_id] });
    },
  });
};

export const useUpdateRetreat = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, ...updates }: RetreatUpdate & { id: string }) => {
      const { data, error } = await supabase
        .from('retreats')
        .update(updates)
        .eq('id', id)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['retreats', data.organization_id] });
      queryClient.invalidateQueries({ queryKey: ['retreat', data.id] });
    },
  });
};

export const useDeleteRetreat = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (retreatId: string) => {
      const { data, error } = await supabase
        .from('retreats')
        .delete()
        .eq('id', retreatId)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['retreats', data.organization_id] });
    },
  });
};
