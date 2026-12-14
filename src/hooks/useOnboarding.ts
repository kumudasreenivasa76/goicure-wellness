import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Tables, TablesInsert, TablesUpdate } from '@/integrations/supabase/types';

type OnboardingApplication = Tables<'onboarding_applications'>;
type OnboardingApplicationInsert = TablesInsert<'onboarding_applications'>;
type OnboardingApplicationUpdate = TablesUpdate<'onboarding_applications'>;
type OnboardingInstructor = Tables<'onboarding_instructors'>;
type OnboardingInstructorInsert = TablesInsert<'onboarding_instructors'>;
type OnboardingPackage = Tables<'onboarding_packages'>;
type OnboardingPackageInsert = TablesInsert<'onboarding_packages'>;

// Application hooks
export const useOnboardingApplication = (applicationId?: string) => {
  return useQuery({
    queryKey: ['onboarding-application', applicationId],
    queryFn: async () => {
      if (!applicationId) return null;
      const { data, error } = await supabase
        .from('onboarding_applications')
        .select('*')
        .eq('id', applicationId)
        .maybeSingle();
      if (error) throw error;
      return data;
    },
    enabled: !!applicationId,
  });
};

export const useUserOnboardingApplication = () => {
  return useQuery({
    queryKey: ['user-onboarding-application'],
    queryFn: async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return null;
      
      const { data, error } = await supabase
        .from('onboarding_applications')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(1)
        .maybeSingle();
      if (error) throw error;
      return data;
    },
  });
};

export const useCreateOnboardingApplication = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (application: Omit<OnboardingApplicationInsert, 'user_id'>) => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('Not authenticated');
      
      const { data, error } = await supabase
        .from('onboarding_applications')
        .insert({ ...application, user_id: user.id })
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user-onboarding-application'] });
    },
  });
};

export const useUpdateOnboardingApplication = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, ...updates }: OnboardingApplicationUpdate & { id: string }) => {
      const { data, error } = await supabase
        .from('onboarding_applications')
        .update(updates)
        .eq('id', id)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['onboarding-application', data.id] });
      queryClient.invalidateQueries({ queryKey: ['user-onboarding-application'] });
    },
  });
};

export const useSubmitOnboardingApplication = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (applicationId: string) => {
      const { data, error } = await supabase
        .from('onboarding_applications')
        .update({ 
          status: 'submitted',
          submitted_at: new Date().toISOString()
        })
        .eq('id', applicationId)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['onboarding-application', data.id] });
      queryClient.invalidateQueries({ queryKey: ['user-onboarding-application'] });
    },
  });
};

// Onboarding Instructors hooks
export const useOnboardingInstructors = (applicationId?: string) => {
  return useQuery({
    queryKey: ['onboarding-instructors', applicationId],
    queryFn: async () => {
      if (!applicationId) return [];
      const { data, error } = await supabase
        .from('onboarding_instructors')
        .select('*')
        .eq('application_id', applicationId)
        .order('created_at');
      if (error) throw error;
      return data;
    },
    enabled: !!applicationId,
  });
};

export const useCreateOnboardingInstructor = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (instructor: OnboardingInstructorInsert) => {
      const { data, error } = await supabase
        .from('onboarding_instructors')
        .insert(instructor)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['onboarding-instructors', data.application_id] });
    },
  });
};

export const useUpdateOnboardingInstructor = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, ...updates }: Partial<OnboardingInstructor> & { id: string }) => {
      const { data, error } = await supabase
        .from('onboarding_instructors')
        .update(updates)
        .eq('id', id)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['onboarding-instructors', data.application_id] });
    },
  });
};

export const useDeleteOnboardingInstructor = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (instructorId: string) => {
      const { data, error } = await supabase
        .from('onboarding_instructors')
        .delete()
        .eq('id', instructorId)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['onboarding-instructors', data.application_id] });
    },
  });
};

// Onboarding Packages hooks
export const useOnboardingPackages = (applicationId?: string) => {
  return useQuery({
    queryKey: ['onboarding-packages', applicationId],
    queryFn: async () => {
      if (!applicationId) return [];
      const { data, error } = await supabase
        .from('onboarding_packages')
        .select('*')
        .eq('application_id', applicationId)
        .order('created_at');
      if (error) throw error;
      return data;
    },
    enabled: !!applicationId,
  });
};

export const useCreateOnboardingPackage = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (pkg: OnboardingPackageInsert) => {
      const { data, error } = await supabase
        .from('onboarding_packages')
        .insert(pkg)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['onboarding-packages', data.application_id] });
    },
  });
};

export const useUpdateOnboardingPackage = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, ...updates }: Partial<OnboardingPackage> & { id: string }) => {
      const { data, error } = await supabase
        .from('onboarding_packages')
        .update(updates)
        .eq('id', id)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['onboarding-packages', data.application_id] });
    },
  });
};

export const useDeleteOnboardingPackage = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (packageId: string) => {
      const { data, error } = await supabase
        .from('onboarding_packages')
        .delete()
        .eq('id', packageId)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['onboarding-packages', data.application_id] });
    },
  });
};
