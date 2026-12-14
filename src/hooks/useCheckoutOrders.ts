import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

export interface CheckoutOrder {
  id: string;
  user_id: string | null;
  retreat_id: string;
  session_id: string | null;
  room_id: string | null;
  guest_name: string;
  guest_email: string;
  guest_phone: string | null;
  num_guests: number;
  check_in_date: string;
  check_out_date: string;
  subtotal: number;
  discount_amount: number;
  total_amount: number;
  currency: string;
  payment_method: string | null;
  payment_status: string;
  deposit_amount: number | null;
  deposit_paid: boolean;
  special_requests: string | null;
  addons: any[];
  status: string;
  created_at: string;
  updated_at: string;
}

export interface CreateOrderInput {
  retreat_id: string;
  session_id?: string;
  room_id?: string;
  guest_name: string;
  guest_email: string;
  guest_phone?: string;
  num_guests?: number;
  check_in_date: string;
  check_out_date: string;
  subtotal: number;
  discount_amount?: number;
  total_amount: number;
  currency?: string;
  payment_method?: string;
  deposit_amount?: number;
  special_requests?: string;
  addons?: any[];
}

export function useCheckoutOrders() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: orders, isLoading, error } = useQuery({
    queryKey: ['checkout-orders'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('checkout_orders')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      return data as CheckoutOrder[];
    },
  });

  const createOrder = useMutation({
    mutationFn: async (input: CreateOrderInput) => {
      const { data: { user } } = await supabase.auth.getUser();
      
      const { data, error } = await supabase
        .from('checkout_orders')
        .insert({
          ...input,
          user_id: user?.id || null,
        })
        .select()
        .single();
      
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['checkout-orders'] });
      toast({ title: 'Order created successfully' });
    },
    onError: (error: any) => {
      toast({ title: 'Failed to create order', description: error.message, variant: 'destructive' });
    },
  });

  const updateOrderStatus = useMutation({
    mutationFn: async ({ orderId, status, paymentStatus }: { orderId: string; status?: string; paymentStatus?: string }) => {
      const updates: any = { updated_at: new Date().toISOString() };
      if (status) updates.status = status;
      if (paymentStatus) updates.payment_status = paymentStatus;

      const { data, error } = await supabase
        .from('checkout_orders')
        .update(updates)
        .eq('id', orderId)
        .select()
        .single();
      
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['checkout-orders'] });
      toast({ title: 'Order updated successfully' });
    },
    onError: (error: any) => {
      toast({ title: 'Failed to update order', description: error.message, variant: 'destructive' });
    },
  });

  return {
    orders,
    isLoading,
    error,
    createOrder,
    updateOrderStatus,
  };
}

export function useOrderById(orderId: string) {
  return useQuery({
    queryKey: ['checkout-order', orderId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('checkout_orders')
        .select(`
          *,
          retreats (id, title, location, image_url),
          retreat_sessions (id, start_date, end_date, price),
          retreat_rooms (id, room_name, room_type, base_price)
        `)
        .eq('id', orderId)
        .single();
      
      if (error) throw error;
      return data;
    },
    enabled: !!orderId,
  });
}
