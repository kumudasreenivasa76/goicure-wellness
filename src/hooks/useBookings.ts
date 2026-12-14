import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Tables, TablesInsert, TablesUpdate } from '@/integrations/supabase/types';

type Booking = Tables<'bookings'>;
type BookingInsert = TablesInsert<'bookings'>;
type BookingUpdate = TablesUpdate<'bookings'>;

export const useUserBookings = () => {
  return useQuery({
    queryKey: ['user-bookings'],
    queryFn: async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return [];
      
      const { data, error } = await supabase
        .from('bookings')
        .select(`
          *,
          retreats(*),
          retreat_sessions(*)
        `)
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });
      if (error) throw error;
      return data;
    },
  });
};

export const useBooking = (bookingId?: string) => {
  return useQuery({
    queryKey: ['booking', bookingId],
    queryFn: async () => {
      if (!bookingId) return null;
      const { data, error } = await supabase
        .from('bookings')
        .select(`
          *,
          retreats(*),
          retreat_sessions(*)
        `)
        .eq('id', bookingId)
        .maybeSingle();
      if (error) throw error;
      return data;
    },
    enabled: !!bookingId,
  });
};

export const useOrganizationBookings = (organizationId?: string) => {
  return useQuery({
    queryKey: ['organization-bookings', organizationId],
    queryFn: async () => {
      if (!organizationId) return [];
      
      const { data, error } = await supabase
        .from('bookings')
        .select(`
          *,
          retreats!inner(*),
          retreat_sessions(*)
        `)
        .eq('retreats.organization_id', organizationId)
        .order('created_at', { ascending: false });
      if (error) throw error;
      return data;
    },
    enabled: !!organizationId,
  });
};

export const useCreateBooking = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (booking: Omit<BookingInsert, 'user_id'>) => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('Not authenticated');
      
      const { data, error } = await supabase
        .from('bookings')
        .insert({ ...booking, user_id: user.id })
        .select()
        .single();
      if (error) throw error;
      
      // Decrement available spots on the session
      if (booking.session_id) {
        const numGuests = booking.num_guests || 1;
        const { data: session } = await supabase
          .from('retreat_sessions')
          .select('available_spots')
          .eq('id', booking.session_id)
          .single();
        
        if (session) {
          const newSpots = Math.max(0, session.available_spots - numGuests);
          await supabase
            .from('retreat_sessions')
            .update({ 
              available_spots: newSpots,
              status: newSpots <= 0 ? 'sold_out' : 'available'
            })
            .eq('id', booking.session_id);
        }
      }
      
      return data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['user-bookings'] });
      queryClient.invalidateQueries({ queryKey: ['available-sessions', data.retreat_id] });
    },
  });
};

export const useUpdateBooking = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, ...updates }: BookingUpdate & { id: string }) => {
      const { data, error } = await supabase
        .from('bookings')
        .update(updates)
        .eq('id', id)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['booking', data.id] });
      queryClient.invalidateQueries({ queryKey: ['user-bookings'] });
      queryClient.invalidateQueries({ queryKey: ['organization-bookings'] });
    },
  });
};

export const useCancelBooking = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (bookingId: string) => {
      const { data, error } = await supabase
        .from('bookings')
        .update({ status: 'cancelled' })
        .eq('id', bookingId)
        .select()
        .single();
      if (error) throw error;
      
      // Restore available spots on the session
      if (data.session_id) {
        const numGuests = data.num_guests || 1;
        const { data: session } = await supabase
          .from('retreat_sessions')
          .select('available_spots')
          .eq('id', data.session_id)
          .single();
        
        if (session) {
          await supabase
            .from('retreat_sessions')
            .update({ 
              available_spots: session.available_spots + numGuests,
              status: 'available'
            })
            .eq('id', data.session_id);
        }
      }
      
      return data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['booking', data.id] });
      queryClient.invalidateQueries({ queryKey: ['user-bookings'] });
      queryClient.invalidateQueries({ queryKey: ['available-sessions', data.retreat_id] });
    },
  });
};
