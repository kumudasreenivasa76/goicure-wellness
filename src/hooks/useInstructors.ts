import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Tables, TablesInsert, TablesUpdate } from '@/integrations/supabase/types';

type Instructor = Tables<'instructors'>;
type InstructorInsert = TablesInsert<'instructors'>;
type InstructorUpdate = TablesUpdate<'instructors'>;

export const useInstructors = (organizationId?: string) => {
  return useQuery({
    queryKey: ['instructors', organizationId],
    queryFn: async () => {
      if (!organizationId) return [];
      const { data, error } = await supabase
        .from('instructors')
        .select('*')
        .eq('organization_id', organizationId)
        .order('is_lead', { ascending: false })
        .order('name');
      if (error) throw error;
      return data;
    },
    enabled: !!organizationId,
  });
};

export const useInstructor = (instructorId?: string) => {
  return useQuery({
    queryKey: ['instructor', instructorId],
    queryFn: async () => {
      if (!instructorId) return null;
      const { data, error } = await supabase
        .from('instructors')
        .select('*')
        .eq('id', instructorId)
        .maybeSingle();
      if (error) throw error;
      return data;
    },
    enabled: !!instructorId,
  });
};

export const useCreateInstructor = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (instructor: InstructorInsert) => {
      const { data, error } = await supabase
        .from('instructors')
        .insert(instructor)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['instructors', data.organization_id] });
    },
  });
};

export const useUpdateInstructor = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, ...updates }: InstructorUpdate & { id: string }) => {
      const { data, error } = await supabase
        .from('instructors')
        .update(updates)
        .eq('id', id)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['instructors', data.organization_id] });
      queryClient.invalidateQueries({ queryKey: ['instructor', data.id] });
    },
  });
};

export const useDeleteInstructor = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (instructorId: string) => {
      const { data, error } = await supabase
        .from('instructors')
        .delete()
        .eq('id', instructorId)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['instructors', data.organization_id] });
    },
  });
};

// Session assignments
export const useInstructorSessionAssignments = (sessionId?: string) => {
  return useQuery({
    queryKey: ['instructor-assignments', sessionId],
    queryFn: async () => {
      if (!sessionId) return [];
      const { data, error } = await supabase
        .from('instructor_session_assignments')
        .select('*, instructors(*)')
        .eq('session_id', sessionId);
      if (error) throw error;
      return data;
    },
    enabled: !!sessionId,
  });
};

export const useAssignInstructor = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ instructorId, sessionId }: { instructorId: string; sessionId: string }) => {
      const { data, error } = await supabase
        .from('instructor_session_assignments')
        .insert({ instructor_id: instructorId, session_id: sessionId })
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['instructor-assignments', data.session_id] });
    },
  });
};

export const useUnassignInstructor = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ instructorId, sessionId }: { instructorId: string; sessionId: string }) => {
      const { error } = await supabase
        .from('instructor_session_assignments')
        .delete()
        .eq('instructor_id', instructorId)
        .eq('session_id', sessionId);
      if (error) throw error;
      return { sessionId };
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['instructor-assignments', data.sessionId] });
    },
  });
};
