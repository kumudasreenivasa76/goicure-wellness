import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Tables, TablesInsert, TablesUpdate } from '@/integrations/supabase/types';

type RetreatRoom = Tables<'retreat_rooms'>;
type RetreatRoomInsert = TablesInsert<'retreat_rooms'>;
type RetreatRoomUpdate = TablesUpdate<'retreat_rooms'>;

export const useRetreatRooms = (retreatId?: string) => {
  return useQuery({
    queryKey: ['retreat-rooms', retreatId],
    queryFn: async () => {
      if (!retreatId) return [];
      const { data, error } = await supabase
        .from('retreat_rooms')
        .select('*')
        .eq('retreat_id', retreatId)
        .order('base_price', { ascending: true });
      if (error) throw error;
      return data;
    },
    enabled: !!retreatId,
  });
};

export const useRetreatRoom = (roomId?: string) => {
  return useQuery({
    queryKey: ['retreat-room', roomId],
    queryFn: async () => {
      if (!roomId) return null;
      const { data, error } = await supabase
        .from('retreat_rooms')
        .select('*')
        .eq('id', roomId)
        .maybeSingle();
      if (error) throw error;
      return data;
    },
    enabled: !!roomId,
  });
};

export const useCreateRetreatRoom = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (room: RetreatRoomInsert) => {
      const { data, error } = await supabase
        .from('retreat_rooms')
        .insert(room)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['retreat-rooms', data.retreat_id] });
    },
  });
};

export const useUpdateRetreatRoom = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, ...updates }: RetreatRoomUpdate & { id: string }) => {
      const { data, error } = await supabase
        .from('retreat_rooms')
        .update(updates)
        .eq('id', id)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['retreat-rooms', data.retreat_id] });
      queryClient.invalidateQueries({ queryKey: ['retreat-room', data.id] });
    },
  });
};

export const useDeleteRetreatRoom = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (roomId: string) => {
      const { data, error } = await supabase
        .from('retreat_rooms')
        .delete()
        .eq('id', roomId)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['retreat-rooms', data.retreat_id] });
    },
  });
};
