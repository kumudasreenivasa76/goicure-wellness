import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Tables, TablesInsert, TablesUpdate } from '@/integrations/supabase/types';

type Review = Tables<'reviews'>;
type ReviewInsert = TablesInsert<'reviews'>;
type ReviewUpdate = TablesUpdate<'reviews'>;

export const useRetreatReviews = (retreatId?: string) => {
  return useQuery({
    queryKey: ['retreat-reviews', retreatId],
    queryFn: async () => {
      if (!retreatId) return [];
      const { data, error } = await supabase
        .from('reviews')
        .select(`
          *,
          profiles(full_name, avatar_url)
        `)
        .eq('retreat_id', retreatId)
        .order('created_at', { ascending: false });
      if (error) throw error;
      return data;
    },
    enabled: !!retreatId,
  });
};

export const useUserReviews = () => {
  return useQuery({
    queryKey: ['user-reviews'],
    queryFn: async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return [];
      
      const { data, error } = await supabase
        .from('reviews')
        .select(`
          *,
          retreats(title, images)
        `)
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });
      if (error) throw error;
      return data;
    },
  });
};

export const useCreateReview = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (review: Omit<ReviewInsert, 'user_id'>) => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('Not authenticated');
      
      const { data, error } = await supabase
        .from('reviews')
        .insert({ ...review, user_id: user.id })
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['retreat-reviews', data.retreat_id] });
      queryClient.invalidateQueries({ queryKey: ['user-reviews'] });
      queryClient.invalidateQueries({ queryKey: ['retreat', data.retreat_id] });
    },
  });
};

export const useUpdateReview = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, ...updates }: ReviewUpdate & { id: string }) => {
      const { data, error } = await supabase
        .from('reviews')
        .update(updates)
        .eq('id', id)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['retreat-reviews', data.retreat_id] });
      queryClient.invalidateQueries({ queryKey: ['user-reviews'] });
    },
  });
};

export const useDeleteReview = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (reviewId: string) => {
      const { data, error } = await supabase
        .from('reviews')
        .delete()
        .eq('id', reviewId)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['retreat-reviews', data.retreat_id] });
      queryClient.invalidateQueries({ queryKey: ['user-reviews'] });
      queryClient.invalidateQueries({ queryKey: ['retreat', data.retreat_id] });
    },
  });
};
