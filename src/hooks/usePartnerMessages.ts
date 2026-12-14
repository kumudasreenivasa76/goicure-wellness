import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

export interface PartnerMessage {
  id: string;
  organization_id: string;
  retreat_id: string | null;
  sender_id: string | null;
  sender_name: string;
  sender_email: string;
  subject: string | null;
  message: string;
  status: string;
  replied_at: string | null;
  created_at: string;
}

export function usePartnerMessages(organizationId: string) {
  return useQuery({
    queryKey: ['partner-messages', organizationId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('partner_messages')
        .select(`
          *,
          retreats (id, title)
        `)
        .eq('organization_id', organizationId)
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data as (PartnerMessage & { retreats: { id: string; title: string } | null })[];
    },
    enabled: !!organizationId,
  });
}

export function useSendInquiry() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: {
      organization_id: string;
      retreat_id?: string;
      sender_name: string;
      sender_email: string;
      subject?: string;
      message: string;
    }) => {
      const { data: { user } } = await supabase.auth.getUser();

      const { data, error } = await supabase
        .from('partner_messages')
        .insert({
          ...input,
          sender_id: user?.id || null,
        })
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['partner-messages'] });
      toast({ title: 'Message sent successfully' });
    },
    onError: (error: any) => {
      toast({ title: 'Failed to send message', description: error.message, variant: 'destructive' });
    },
  });
}

export function useUpdateMessageStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ messageId, status }: { messageId: string; status: string }) => {
      const updates: any = { status };
      if (status === 'replied') {
        updates.replied_at = new Date().toISOString();
      }

      const { data, error } = await supabase
        .from('partner_messages')
        .update(updates)
        .eq('id', messageId)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['partner-messages'] });
    },
  });
}

export function useUnreadMessageCount(organizationId: string) {
  return useQuery({
    queryKey: ['unread-messages-count', organizationId],
    queryFn: async () => {
      const { count, error } = await supabase
        .from('partner_messages')
        .select('*', { count: 'exact', head: true })
        .eq('organization_id', organizationId)
        .eq('status', 'unread');

      if (error) throw error;
      return count || 0;
    },
    enabled: !!organizationId,
  });
}
