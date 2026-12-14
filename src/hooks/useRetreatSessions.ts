import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Tables, TablesInsert, TablesUpdate } from '@/integrations/supabase/types';

type RetreatSession = Tables<'retreat_sessions'>;
type RetreatSessionInsert = TablesInsert<'retreat_sessions'>;
type RetreatSessionUpdate = TablesUpdate<'retreat_sessions'>;

export const useRetreatSessions = (retreatId?: string) => {
  return useQuery({
    queryKey: ['retreat-sessions', retreatId],
    queryFn: async () => {
      if (!retreatId) return [];
      const { data, error } = await supabase
        .from('retreat_sessions')
        .select('*')
        .eq('retreat_id', retreatId)
        .order('start_date', { ascending: true });
      if (error) throw error;
      return data;
    },
    enabled: !!retreatId,
  });
};

export const useAvailableSessions = (retreatId?: string) => {
  return useQuery({
    queryKey: ['available-sessions', retreatId],
    queryFn: async () => {
      if (!retreatId) return [];
      const { data, error } = await supabase
        .from('retreat_sessions')
        .select('*')
        .eq('retreat_id', retreatId)
        .eq('status', 'available')
        .gt('available_spots', 0)
        .gte('start_date', new Date().toISOString().split('T')[0])
        .order('start_date', { ascending: true });
      if (error) throw error;
      return data;
    },
    enabled: !!retreatId,
  });
};

export const useRetreatSession = (sessionId?: string) => {
  return useQuery({
    queryKey: ['retreat-session', sessionId],
    queryFn: async () => {
      if (!sessionId) return null;
      const { data, error } = await supabase
        .from('retreat_sessions')
        .select('*')
        .eq('id', sessionId)
        .maybeSingle();
      if (error) throw error;
      return data;
    },
    enabled: !!sessionId,
  });
};

export const useCreateRetreatSession = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (session: RetreatSessionInsert) => {
      const { data, error } = await supabase
        .from('retreat_sessions')
        .insert(session)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['retreat-sessions', data.retreat_id] });
      queryClient.invalidateQueries({ queryKey: ['available-sessions', data.retreat_id] });
    },
  });
};

export const useUpdateRetreatSession = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, ...updates }: RetreatSessionUpdate & { id: string }) => {
      const { data, error } = await supabase
        .from('retreat_sessions')
        .update(updates)
        .eq('id', id)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['retreat-sessions', data.retreat_id] });
      queryClient.invalidateQueries({ queryKey: ['available-sessions', data.retreat_id] });
      queryClient.invalidateQueries({ queryKey: ['retreat-session', data.id] });
    },
  });
};

export const useDeleteRetreatSession = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (sessionId: string) => {
      const { data, error } = await supabase
        .from('retreat_sessions')
        .delete()
        .eq('id', sessionId)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['retreat-sessions', data.retreat_id] });
      queryClient.invalidateQueries({ queryKey: ['available-sessions', data.retreat_id] });
    },
  });
};
