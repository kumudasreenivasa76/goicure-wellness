import { useMutation } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

// Newsletter subscription
interface NewsletterData {
  email: string;
  source?: string;
}

export const useNewsletterSubscription = () => {
  return useMutation({
    mutationFn: async (data: NewsletterData) => {
      // Validate email format
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(data.email)) {
        throw new Error('Invalid email format');
      }

      if (data.email.length > 255) {
        throw new Error('Email too long');
      }

      const { data: result, error } = await supabase
        .from('newsletter_subscriptions')
        .insert({
          email: data.email.toLowerCase().trim(),
          source: data.source || 'homepage',
        })
        .select()
        .single();

      if (error) {
        // Handle duplicate email
        if (error.code === '23505') {
          throw new Error('This email is already subscribed');
        }
        console.error('Newsletter subscription error:', error);
        throw new Error('Failed to subscribe. Please try again.');
      }

      return result;
    },
  });
};

// Recommendation request
interface RecommendationData {
  name: string;
  email: string;
  phone: string;
  checkInDate?: Date;
  checkOutDate?: Date;
  preferences?: Record<string, unknown>;
}

export const useRecommendationRequest = () => {
  return useMutation({
    mutationFn: async (data: RecommendationData) => {
      // Validation
      if (!data.name.trim() || data.name.length > 100) {
        throw new Error('Name is required and must be less than 100 characters');
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(data.email) || data.email.length > 255) {
        throw new Error('Valid email is required');
      }

      const phoneRegex = /^[\d\s\-\+\(\)]{10,20}$/;
      if (!phoneRegex.test(data.phone)) {
        throw new Error('Valid phone number is required');
      }

      // Get current user if logged in
      const { data: { user } } = await supabase.auth.getUser();

      const insertData: Record<string, unknown> = {
        name: data.name.trim(),
        email: data.email.toLowerCase().trim(),
        phone: data.phone.trim(),
        check_in_date: data.checkInDate?.toISOString().split('T')[0] || null,
        check_out_date: data.checkOutDate?.toISOString().split('T')[0] || null,
        preferences: data.preferences || {},
        status: 'pending',
      };
      
      if (user?.id) {
        insertData.user_id = user.id;
      }

      const { data: result, error } = await supabase
        .from('recommendation_requests')
        .insert(insertData as never)
        .select()
        .single();

      if (error) {
        console.error('Recommendation request error:', error);
        throw new Error('Failed to submit request. Please try again.');
      }

      return result;
    },
  });
};

// Contact form submission
interface ContactData {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}

export const useContactSubmission = () => {
  return useMutation({
    mutationFn: async (data: ContactData) => {
      // Validation
      if (!data.name.trim() || data.name.length > 100) {
        throw new Error('Name is required and must be less than 100 characters');
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(data.email) || data.email.length > 255) {
        throw new Error('Valid email is required');
      }

      if (!data.subject.trim() || data.subject.length > 200) {
        throw new Error('Subject is required and must be less than 200 characters');
      }

      if (!data.message.trim() || data.message.length > 2000) {
        throw new Error('Message is required and must be less than 2000 characters');
      }

      // Get current user if logged in
      const { data: { user } } = await supabase.auth.getUser();

      const insertData: Record<string, unknown> = {
        name: data.name.trim(),
        email: data.email.toLowerCase().trim(),
        phone: data.phone?.trim() || null,
        subject: data.subject.trim(),
        message: data.message.trim(),
        status: 'new',
      };
      
      if (user?.id) {
        insertData.user_id = user.id;
      }

      const { data: result, error } = await supabase
        .from('contact_submissions')
        .insert(insertData as never)
        .select()
        .single();

      if (error) {
        console.error('Contact submission error:', error);
        throw new Error('Failed to send message. Please try again.');
      }

      return result;
    },
  });
};

// Beta waitlist signup (reuses newsletter table with different source)
interface BetaWaitlistData {
  email: string;
  name?: string;
  reason?: string;
  experience?: string;
  comments?: string;
}

export const useBetaWaitlistSignup = () => {
  return useMutation({
    mutationFn: async (data: BetaWaitlistData) => {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(data.email)) {
        throw new Error('Invalid email format');
      }

      const { data: result, error } = await supabase
        .from('newsletter_subscriptions')
        .insert({
          email: data.email.toLowerCase().trim(),
          source: 'beta_waitlist',
        })
        .select()
        .single();

      if (error) {
        if (error.code === '23505') {
          throw new Error('This email is already on the waitlist');
        }
        console.error('Beta waitlist error:', error);
        throw new Error('Failed to join waitlist. Please try again.');
      }

      return result;
    },
  });
};
