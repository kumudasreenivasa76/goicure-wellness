import { useState, useEffect, useCallback } from 'react';
import { useMutation, useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

export interface IntakeFormData {
  // Step 1: Goals & Intent
  primary_reasons: string[];
  stress_level: number;
  free_text_intent: string;
  urgency: string;
  
  // Step 2: Health & Comfort
  physical_comfort: string[];
  mental_comfort: string[];
  mobility_level: string;
  food_preferences: string[];
  
  // Step 3: Preferences
  retreat_styles: string[];
  location_types: string[];
  destination_preferences: string[];
  group_preference: string;
  languages: string[];
  
  // Step 4: Budget & Timing
  budget_range: string;
  duration_preference: string;
  preferred_dates: { type: string; dates?: string[] };
  payment_preference: string;
  
  // Step 5: Travel Readiness
  travel_willingness: string;
  passport_status: string;
  travel_support: string[];
  companion_status: string;
}

export interface AIAnalysisResult {
  wellness_score: number;
  stress_burnout_level: string;
  recommended_retreat_types: string[];
  key_insights: string[];
  suggested_duration: string;
  suggested_locations: string[];
  urgency_recommendation: string;
  safety_considerations: string[];
  personalized_message: string;
}

const INITIAL_FORM_DATA: IntakeFormData = {
  primary_reasons: [],
  stress_level: 3,
  free_text_intent: '',
  urgency: '',
  physical_comfort: [],
  mental_comfort: [],
  mobility_level: '',
  food_preferences: [],
  retreat_styles: [],
  location_types: [],
  destination_preferences: [],
  group_preference: '',
  languages: ['English'],
  budget_range: '',
  duration_preference: '',
  preferred_dates: { type: 'flexible' },
  payment_preference: '',
  travel_willingness: '',
  passport_status: '',
  travel_support: [],
  companion_status: '',
};

// Generate a unique session ID for anonymous users
const generateSessionId = () => {
  const stored = localStorage.getItem('goiretreat_intake_session');
  if (stored) return stored;
  const newId = `intake_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  localStorage.setItem('goiretreat_intake_session', newId);
  return newId;
};

export const useGuestIntake = () => {
  const [sessionId] = useState(generateSessionId);
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<IntakeFormData>(INITIAL_FORM_DATA);
  const [intakeId, setIntakeId] = useState<string | null>(null);
  const [aiResult, setAiResult] = useState<AIAnalysisResult | null>(null);

  // Load existing intake from database
  const { data: existingIntake, isLoading: loadingIntake } = useQuery({
    queryKey: ['guest-intake', sessionId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('guest_intakes')
        .select('*')
        .eq('session_id', sessionId)
        .maybeSingle();

      if (error && error.code !== 'PGRST116') {
        console.error('Error loading intake:', error);
      }
      return data;
    },
  });

  // Restore form state from database
  useEffect(() => {
    if (existingIntake) {
      setIntakeId(existingIntake.id);
      setCurrentStep(existingIntake.current_step || 1);
      setFormData({
        primary_reasons: existingIntake.primary_reasons || [],
        stress_level: existingIntake.stress_level || 3,
        free_text_intent: existingIntake.free_text_intent || '',
        urgency: existingIntake.urgency || '',
        physical_comfort: existingIntake.physical_comfort || [],
        mental_comfort: existingIntake.mental_comfort || [],
        mobility_level: existingIntake.mobility_level || '',
        food_preferences: existingIntake.food_preferences || [],
        retreat_styles: existingIntake.retreat_styles || [],
        location_types: existingIntake.location_types || [],
        destination_preferences: existingIntake.destination_preferences || [],
        group_preference: existingIntake.group_preference || '',
        languages: existingIntake.languages || ['English'],
        budget_range: existingIntake.budget_range || '',
        duration_preference: existingIntake.duration_preference || '',
        preferred_dates: (existingIntake.preferred_dates as { type: string; dates?: string[] }) || { type: 'flexible' },
        payment_preference: existingIntake.payment_preference || '',
        travel_willingness: existingIntake.travel_willingness || '',
        passport_status: existingIntake.passport_status || '',
        travel_support: existingIntake.travel_support || [],
        companion_status: existingIntake.companion_status || '',
      });
      if (existingIntake.ai_analysis) {
        setAiResult(existingIntake.ai_analysis as unknown as AIAnalysisResult);
      }
    }
  }, [existingIntake]);

  // Save progress mutation
  const saveMutation = useMutation({
    mutationFn: async (data: { step: number; formData: IntakeFormData }) => {
      const { data: user } = await supabase.auth.getUser();
      
      const payload = {
        session_id: sessionId,
        user_id: user?.user?.id || null,
        current_step: data.step,
        status: 'in_progress',
        ...data.formData,
      };

      if (intakeId) {
        const { data: result, error } = await supabase
          .from('guest_intakes')
          .update(payload as never)
          .eq('id', intakeId)
          .select()
          .single();
        if (error) throw error;
        return result;
      } else {
        const { data: result, error } = await supabase
          .from('guest_intakes')
          .insert(payload as never)
          .select()
          .single();
        if (error) throw error;
        setIntakeId(result.id);
        return result;
      }
    },
  });

  // AI Analysis mutation
  const analysisMutation = useMutation({
    mutationFn: async (data: IntakeFormData) => {
      const response = await fetch(
        'https://zrgpjylzfqipfsgqczaz.supabase.co/functions/v1/analyze-intake',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpyZ3BqeWx6ZnFpcGZzZ3FjemF6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTgzMDAxNDAsImV4cCI6MjA3Mzg3NjE0MH0.Agc4bUU4Bh1NZVila3HHICHLBsgCwQMUA5MZERaAEAo`,
          },
          body: JSON.stringify(data),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to analyze intake');
      }

      return response.json() as Promise<AIAnalysisResult>;
    },
    onSuccess: async (result) => {
      setAiResult(result);
      
      // Save AI results to database
      if (intakeId) {
        await supabase
          .from('guest_intakes')
          .update({
            status: 'completed',
            completed_at: new Date().toISOString(),
            wellness_score: result.wellness_score,
            stress_burnout_level: result.stress_burnout_level,
            ai_analysis: result as never,
            recommended_retreat_types: result.recommended_retreat_types,
          } as never)
          .eq('id', intakeId);
      }
    },
  });

  // Update form data
  const updateFormData = useCallback((updates: Partial<IntakeFormData>) => {
    setFormData(prev => ({ ...prev, ...updates }));
  }, []);

  // Navigate steps
  const nextStep = useCallback(async () => {
    await saveMutation.mutateAsync({ step: currentStep + 1, formData });
    setCurrentStep(prev => Math.min(prev + 1, 5));
  }, [currentStep, formData, saveMutation]);

  const prevStep = useCallback(() => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  }, []);

  const goToStep = useCallback((step: number) => {
    setCurrentStep(Math.max(1, Math.min(step, 5)));
  }, []);

  // Submit for AI analysis
  const submitForAnalysis = useCallback(async () => {
    await saveMutation.mutateAsync({ step: 5, formData });
    await analysisMutation.mutateAsync(formData);
  }, [formData, saveMutation, analysisMutation]);

  // Reset form
  const resetForm = useCallback(() => {
    localStorage.removeItem('goiretreat_intake_session');
    setFormData(INITIAL_FORM_DATA);
    setCurrentStep(1);
    setIntakeId(null);
    setAiResult(null);
  }, []);

  return {
    sessionId,
    currentStep,
    formData,
    aiResult,
    isLoading: loadingIntake,
    isSaving: saveMutation.isPending,
    isAnalyzing: analysisMutation.isPending,
    analysisError: analysisMutation.error,
    updateFormData,
    nextStep,
    prevStep,
    goToStep,
    submitForAnalysis,
    resetForm,
  };
};
