import { useMutation } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

type EmailTemplate = 'booking_confirmation' | 'inquiry_received' | 'welcome' | 'password_reset' | 'partner_welcome';

interface SendEmailInput {
  to: string;
  toName?: string;
  templateType: EmailTemplate;
  data: Record<string, any>;
}

export function useSendEmail() {
  return useMutation({
    mutationFn: async (input: SendEmailInput) => {
      const { data, error } = await supabase.functions.invoke('send-email', {
        body: input,
      });

      if (error) throw error;
      return data;
    },
  });
}

export function useSendBookingConfirmation() {
  const sendEmail = useSendEmail();

  return useMutation({
    mutationFn: async (booking: {
      guestEmail: string;
      guestName: string;
      retreatTitle: string;
      checkInDate: string;
      checkOutDate: string;
      numGuests: number;
      totalAmount: number;
      currency: string;
    }) => {
      return sendEmail.mutateAsync({
        to: booking.guestEmail,
        toName: booking.guestName,
        templateType: 'booking_confirmation',
        data: booking,
      });
    },
  });
}

export function useSendInquiryNotification() {
  const sendEmail = useSendEmail();

  return useMutation({
    mutationFn: async (inquiry: {
      partnerEmail: string;
      partnerName: string;
      retreatTitle: string;
      senderName: string;
      senderEmail: string;
      subject?: string;
      message: string;
    }) => {
      return sendEmail.mutateAsync({
        to: inquiry.partnerEmail,
        toName: inquiry.partnerName,
        templateType: 'inquiry_received',
        data: inquiry,
      });
    },
  });
}

export function useSendWelcomeEmail() {
  const sendEmail = useSendEmail();

  return useMutation({
    mutationFn: async (user: { email: string; name?: string }) => {
      return sendEmail.mutateAsync({
        to: user.email,
        toName: user.name,
        templateType: 'welcome',
        data: { name: user.name },
      });
    },
  });
}

export function useSendPartnerWelcome() {
  const sendEmail = useSendEmail();

  return useMutation({
    mutationFn: async (partner: { email: string; name: string }) => {
      return sendEmail.mutateAsync({
        to: partner.email,
        toName: partner.name,
        templateType: 'partner_welcome',
        data: { name: partner.name },
      });
    },
  });
}
