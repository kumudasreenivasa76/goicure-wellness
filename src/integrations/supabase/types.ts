export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      ai_ab_tests: {
        Row: {
          confidence: number | null
          ended_at: string | null
          id: string
          insights: string | null
          metric: string
          sample_size: number | null
          started_at: string | null
          test_name: string
          variant_a: Json
          variant_b: Json
          winner: string | null
        }
        Insert: {
          confidence?: number | null
          ended_at?: string | null
          id?: string
          insights?: string | null
          metric: string
          sample_size?: number | null
          started_at?: string | null
          test_name: string
          variant_a: Json
          variant_b: Json
          winner?: string | null
        }
        Update: {
          confidence?: number | null
          ended_at?: string | null
          id?: string
          insights?: string | null
          metric?: string
          sample_size?: number | null
          started_at?: string | null
          test_name?: string
          variant_a?: Json
          variant_b?: Json
          winner?: string | null
        }
        Relationships: []
      }
      ai_analytics: {
        Row: {
          confidence_score: number | null
          created_at: string | null
          entity_id: string | null
          entity_type: string | null
          id: string
          metric_type: string
          predictions: Json | null
          time_period: string | null
        }
        Insert: {
          confidence_score?: number | null
          created_at?: string | null
          entity_id?: string | null
          entity_type?: string | null
          id?: string
          metric_type: string
          predictions?: Json | null
          time_period?: string | null
        }
        Update: {
          confidence_score?: number | null
          created_at?: string | null
          entity_id?: string | null
          entity_type?: string | null
          id?: string
          metric_type?: string
          predictions?: Json | null
          time_period?: string | null
        }
        Relationships: []
      }
      ai_chat_conversations: {
        Row: {
          context: Json | null
          conversation_type: string | null
          created_at: string | null
          id: string
          language: string | null
          messages: Json | null
          priority: string | null
          resolved: boolean | null
          sentiment_score: number | null
          session_id: string | null
          updated_at: string | null
          user_id: string | null
        }
        Insert: {
          context?: Json | null
          conversation_type?: string | null
          created_at?: string | null
          id?: string
          language?: string | null
          messages?: Json | null
          priority?: string | null
          resolved?: boolean | null
          sentiment_score?: number | null
          session_id?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          context?: Json | null
          conversation_type?: string | null
          created_at?: string | null
          id?: string
          language?: string | null
          messages?: Json | null
          priority?: string | null
          resolved?: boolean | null
          sentiment_score?: number | null
          session_id?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      ai_fraud_alerts: {
        Row: {
          alert_type: string
          created_at: string | null
          entity_id: string
          entity_type: string
          id: string
          indicators: Json | null
          notes: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          risk_score: number | null
          status: string | null
          user_id: string | null
        }
        Insert: {
          alert_type: string
          created_at?: string | null
          entity_id: string
          entity_type: string
          id?: string
          indicators?: Json | null
          notes?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          risk_score?: number | null
          status?: string | null
          user_id?: string | null
        }
        Update: {
          alert_type?: string
          created_at?: string | null
          entity_id?: string
          entity_type?: string
          id?: string
          indicators?: Json | null
          notes?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          risk_score?: number | null
          status?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      ai_generated_content: {
        Row: {
          alternatives: Json | null
          approved: boolean | null
          approved_at: string | null
          content_type: string
          created_at: string | null
          entity_id: string
          entity_type: string
          generated_content: string | null
          id: string
          original_input: Json | null
        }
        Insert: {
          alternatives?: Json | null
          approved?: boolean | null
          approved_at?: string | null
          content_type: string
          created_at?: string | null
          entity_id: string
          entity_type: string
          generated_content?: string | null
          id?: string
          original_input?: Json | null
        }
        Update: {
          alternatives?: Json | null
          approved?: boolean | null
          approved_at?: string | null
          content_type?: string
          created_at?: string | null
          entity_id?: string
          entity_type?: string
          generated_content?: string | null
          id?: string
          original_input?: Json | null
        }
        Relationships: []
      }
      ai_image_analysis: {
        Row: {
          auto_tags: string[] | null
          created_at: string | null
          detected_categories: string[] | null
          entity_id: string
          entity_type: string
          id: string
          image_url: string
          is_blurry: boolean | null
          is_low_light: boolean | null
          quality_score: number | null
          recommended_order: number | null
        }
        Insert: {
          auto_tags?: string[] | null
          created_at?: string | null
          detected_categories?: string[] | null
          entity_id: string
          entity_type: string
          id?: string
          image_url: string
          is_blurry?: boolean | null
          is_low_light?: boolean | null
          quality_score?: number | null
          recommended_order?: number | null
        }
        Update: {
          auto_tags?: string[] | null
          created_at?: string | null
          detected_categories?: string[] | null
          entity_id?: string
          entity_type?: string
          id?: string
          image_url?: string
          is_blurry?: boolean | null
          is_low_light?: boolean | null
          quality_score?: number | null
          recommended_order?: number | null
        }
        Relationships: []
      }
      ai_lead_captures: {
        Row: {
          clicked_at: string | null
          converted_booking_id: string | null
          created_at: string | null
          email: string
          email_sent: boolean | null
          email_sent_at: string | null
          id: string
          matched_retreats: Json | null
          name: string | null
          opened_at: string | null
          phone: string | null
          source: string | null
          user_id: string | null
        }
        Insert: {
          clicked_at?: string | null
          converted_booking_id?: string | null
          created_at?: string | null
          email: string
          email_sent?: boolean | null
          email_sent_at?: string | null
          id?: string
          matched_retreats?: Json | null
          name?: string | null
          opened_at?: string | null
          phone?: string | null
          source?: string | null
          user_id?: string | null
        }
        Update: {
          clicked_at?: string | null
          converted_booking_id?: string | null
          created_at?: string | null
          email?: string
          email_sent?: boolean | null
          email_sent_at?: string | null
          id?: string
          matched_retreats?: Json | null
          name?: string | null
          opened_at?: string | null
          phone?: string | null
          source?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      ai_listing_quality: {
        Row: {
          completeness_score: number | null
          content_quality_score: number | null
          created_at: string | null
          id: string
          image_quality_score: number | null
          improvement_suggestions: Json | null
          last_calculated: string | null
          overall_score: number | null
          pricing_competitiveness_score: number | null
          retreat_id: string | null
          trust_score: number | null
        }
        Insert: {
          completeness_score?: number | null
          content_quality_score?: number | null
          created_at?: string | null
          id?: string
          image_quality_score?: number | null
          improvement_suggestions?: Json | null
          last_calculated?: string | null
          overall_score?: number | null
          pricing_competitiveness_score?: number | null
          retreat_id?: string | null
          trust_score?: number | null
        }
        Update: {
          completeness_score?: number | null
          content_quality_score?: number | null
          created_at?: string | null
          id?: string
          image_quality_score?: number | null
          improvement_suggestions?: Json | null
          last_calculated?: string | null
          overall_score?: number | null
          pricing_competitiveness_score?: number | null
          retreat_id?: string | null
          trust_score?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "ai_listing_quality_retreat_id_fkey"
            columns: ["retreat_id"]
            isOneToOne: true
            referencedRelation: "retreats"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_quiz_sessions: {
        Row: {
          answers: Json | null
          completed_at: string | null
          created_at: string | null
          current_step: number | null
          id: string
          match_scores: Json | null
          matched_retreats: Json | null
          personalized_plan: Json | null
          recommended_categories: string[] | null
          session_id: string | null
          updated_at: string | null
          user_id: string | null
        }
        Insert: {
          answers?: Json | null
          completed_at?: string | null
          created_at?: string | null
          current_step?: number | null
          id?: string
          match_scores?: Json | null
          matched_retreats?: Json | null
          personalized_plan?: Json | null
          recommended_categories?: string[] | null
          session_id?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          answers?: Json | null
          completed_at?: string | null
          created_at?: string | null
          current_step?: number | null
          id?: string
          match_scores?: Json | null
          matched_retreats?: Json | null
          personalized_plan?: Json | null
          recommended_categories?: string[] | null
          session_id?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      ai_retreat_comparisons: {
        Row: {
          ai_recommendation: string | null
          comparison_data: Json | null
          created_at: string | null
          id: string
          recommendation_reason: string | null
          retreat_ids: string[]
          session_id: string | null
          user_id: string | null
        }
        Insert: {
          ai_recommendation?: string | null
          comparison_data?: Json | null
          created_at?: string | null
          id?: string
          recommendation_reason?: string | null
          retreat_ids: string[]
          session_id?: string | null
          user_id?: string | null
        }
        Update: {
          ai_recommendation?: string | null
          comparison_data?: Json | null
          created_at?: string | null
          id?: string
          recommendation_reason?: string | null
          retreat_ids?: string[]
          session_id?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ai_retreat_comparisons_ai_recommendation_fkey"
            columns: ["ai_recommendation"]
            isOneToOne: false
            referencedRelation: "retreats"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_review_summaries: {
        Row: {
          cons: string[] | null
          created_at: string | null
          id: string
          key_themes: string[] | null
          last_updated: string | null
          pros: string[] | null
          retreat_id: string | null
          review_count: number | null
          sentiment_score: number | null
          summary_text: string | null
        }
        Insert: {
          cons?: string[] | null
          created_at?: string | null
          id?: string
          key_themes?: string[] | null
          last_updated?: string | null
          pros?: string[] | null
          retreat_id?: string | null
          review_count?: number | null
          sentiment_score?: number | null
          summary_text?: string | null
        }
        Update: {
          cons?: string[] | null
          created_at?: string | null
          id?: string
          key_themes?: string[] | null
          last_updated?: string | null
          pros?: string[] | null
          retreat_id?: string | null
          review_count?: number | null
          sentiment_score?: number | null
          summary_text?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ai_review_summaries_retreat_id_fkey"
            columns: ["retreat_id"]
            isOneToOne: true
            referencedRelation: "retreats"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_search_queries: {
        Row: {
          clicked_results: string[] | null
          conversion_retreat_id: string | null
          created_at: string | null
          extracted_filters: Json | null
          id: string
          original_query: string
          parsed_intent: Json | null
          results_count: number | null
          session_id: string | null
          user_id: string | null
        }
        Insert: {
          clicked_results?: string[] | null
          conversion_retreat_id?: string | null
          created_at?: string | null
          extracted_filters?: Json | null
          id?: string
          original_query: string
          parsed_intent?: Json | null
          results_count?: number | null
          session_id?: string | null
          user_id?: string | null
        }
        Update: {
          clicked_results?: string[] | null
          conversion_retreat_id?: string | null
          created_at?: string | null
          extracted_filters?: Json | null
          id?: string
          original_query?: string
          parsed_intent?: Json | null
          results_count?: number | null
          session_id?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ai_search_queries_conversion_retreat_id_fkey"
            columns: ["conversion_retreat_id"]
            isOneToOne: false
            referencedRelation: "retreats"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_user_profiles: {
        Row: {
          budget_range: Json | null
          created_at: string | null
          dietary_preferences: string[] | null
          energy_level: number | null
          engagement_score: number | null
          fitness_level: string | null
          health_conditions: string[] | null
          id: string
          language_preferences: string[] | null
          last_interaction: string | null
          past_retreat_types: string[] | null
          preferred_categories: string[] | null
          preferred_locations: string[] | null
          safety_flags: Json | null
          session_id: string | null
          sleep_quality: number | null
          stress_level: number | null
          travel_preferences: Json | null
          travel_readiness: number | null
          updated_at: string | null
          user_id: string | null
          wellness_goals: string[] | null
          wellness_readiness_score: number | null
        }
        Insert: {
          budget_range?: Json | null
          created_at?: string | null
          dietary_preferences?: string[] | null
          energy_level?: number | null
          engagement_score?: number | null
          fitness_level?: string | null
          health_conditions?: string[] | null
          id?: string
          language_preferences?: string[] | null
          last_interaction?: string | null
          past_retreat_types?: string[] | null
          preferred_categories?: string[] | null
          preferred_locations?: string[] | null
          safety_flags?: Json | null
          session_id?: string | null
          sleep_quality?: number | null
          stress_level?: number | null
          travel_preferences?: Json | null
          travel_readiness?: number | null
          updated_at?: string | null
          user_id?: string | null
          wellness_goals?: string[] | null
          wellness_readiness_score?: number | null
        }
        Update: {
          budget_range?: Json | null
          created_at?: string | null
          dietary_preferences?: string[] | null
          energy_level?: number | null
          engagement_score?: number | null
          fitness_level?: string | null
          health_conditions?: string[] | null
          id?: string
          language_preferences?: string[] | null
          last_interaction?: string | null
          past_retreat_types?: string[] | null
          preferred_categories?: string[] | null
          preferred_locations?: string[] | null
          safety_flags?: Json | null
          session_id?: string | null
          sleep_quality?: number | null
          stress_level?: number | null
          travel_preferences?: Json | null
          travel_readiness?: number | null
          updated_at?: string | null
          user_id?: string | null
          wellness_goals?: string[] | null
          wellness_readiness_score?: number | null
        }
        Relationships: []
      }
      amenities: {
        Row: {
          created_at: string
          icon: string | null
          id: string
          name: string
        }
        Insert: {
          created_at?: string
          icon?: string | null
          id?: string
          name: string
        }
        Update: {
          created_at?: string
          icon?: string | null
          id?: string
          name?: string
        }
        Relationships: []
      }
      audit_logs: {
        Row: {
          action: string
          created_at: string | null
          id: string
          ip_address: string | null
          new_value: Json | null
          old_value: Json | null
          resource_id: string | null
          resource_type: string
          risk_level: string | null
          user_agent: string | null
          user_id: string
        }
        Insert: {
          action: string
          created_at?: string | null
          id?: string
          ip_address?: string | null
          new_value?: Json | null
          old_value?: Json | null
          resource_id?: string | null
          resource_type: string
          risk_level?: string | null
          user_agent?: string | null
          user_id: string
        }
        Update: {
          action?: string
          created_at?: string | null
          id?: string
          ip_address?: string | null
          new_value?: Json | null
          old_value?: Json | null
          resource_id?: string | null
          resource_type?: string
          risk_level?: string | null
          user_agent?: string | null
          user_id?: string
        }
        Relationships: []
      }
      booking_payments: {
        Row: {
          amount: number
          booking_id: string
          created_at: string
          currency: string
          id: string
          payment_date: string | null
          payment_method: string
          payment_status: string
          transaction_id: string | null
        }
        Insert: {
          amount: number
          booking_id: string
          created_at?: string
          currency?: string
          id?: string
          payment_date?: string | null
          payment_method: string
          payment_status?: string
          transaction_id?: string | null
        }
        Update: {
          amount?: number
          booking_id?: string
          created_at?: string
          currency?: string
          id?: string
          payment_date?: string | null
          payment_method?: string
          payment_status?: string
          transaction_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "booking_payments_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: false
            referencedRelation: "bookings"
            referencedColumns: ["id"]
          },
        ]
      }
      bookings: {
        Row: {
          created_at: string
          currency: string
          id: string
          num_guests: number
          retreat_id: string
          session_id: string
          special_requests: string | null
          status: string
          total_amount: number
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          currency?: string
          id?: string
          num_guests?: number
          retreat_id: string
          session_id: string
          special_requests?: string | null
          status?: string
          total_amount: number
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          currency?: string
          id?: string
          num_guests?: number
          retreat_id?: string
          session_id?: string
          special_requests?: string | null
          status?: string
          total_amount?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "bookings_retreat_id_fkey"
            columns: ["retreat_id"]
            isOneToOne: false
            referencedRelation: "retreats"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bookings_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "retreat_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      checkout_orders: {
        Row: {
          addons: Json | null
          check_in_date: string
          check_out_date: string
          created_at: string | null
          currency: string | null
          deposit_amount: number | null
          deposit_paid: boolean | null
          discount_amount: number | null
          guest_email: string
          guest_name: string
          guest_phone: string | null
          id: string
          num_guests: number | null
          payment_method: string | null
          payment_status: string | null
          retreat_id: string | null
          room_id: string | null
          session_id: string | null
          special_requests: string | null
          status: string | null
          subtotal: number
          total_amount: number
          updated_at: string | null
          user_id: string | null
        }
        Insert: {
          addons?: Json | null
          check_in_date: string
          check_out_date: string
          created_at?: string | null
          currency?: string | null
          deposit_amount?: number | null
          deposit_paid?: boolean | null
          discount_amount?: number | null
          guest_email: string
          guest_name: string
          guest_phone?: string | null
          id?: string
          num_guests?: number | null
          payment_method?: string | null
          payment_status?: string | null
          retreat_id?: string | null
          room_id?: string | null
          session_id?: string | null
          special_requests?: string | null
          status?: string | null
          subtotal: number
          total_amount: number
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          addons?: Json | null
          check_in_date?: string
          check_out_date?: string
          created_at?: string | null
          currency?: string | null
          deposit_amount?: number | null
          deposit_paid?: boolean | null
          discount_amount?: number | null
          guest_email?: string
          guest_name?: string
          guest_phone?: string | null
          id?: string
          num_guests?: number | null
          payment_method?: string | null
          payment_status?: string | null
          retreat_id?: string | null
          room_id?: string | null
          session_id?: string | null
          special_requests?: string | null
          status?: string | null
          subtotal?: number
          total_amount?: number
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "checkout_orders_retreat_id_fkey"
            columns: ["retreat_id"]
            isOneToOne: false
            referencedRelation: "retreats"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "checkout_orders_room_id_fkey"
            columns: ["room_id"]
            isOneToOne: false
            referencedRelation: "retreat_rooms"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "checkout_orders_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "retreat_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      contact_submissions: {
        Row: {
          created_at: string
          email: string
          id: string
          message: string
          name: string
          phone: string | null
          responded_at: string | null
          status: string | null
          subject: string
          user_id: string | null
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          message: string
          name: string
          phone?: string | null
          responded_at?: string | null
          status?: string | null
          subject: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          message?: string
          name?: string
          phone?: string | null
          responded_at?: string | null
          status?: string | null
          subject?: string
          user_id?: string | null
        }
        Relationships: []
      }
      email_notifications: {
        Row: {
          body: string | null
          created_at: string | null
          error_message: string | null
          id: string
          metadata: Json | null
          recipient_email: string
          recipient_name: string | null
          sent_at: string | null
          status: string | null
          subject: string
          template_type: string
        }
        Insert: {
          body?: string | null
          created_at?: string | null
          error_message?: string | null
          id?: string
          metadata?: Json | null
          recipient_email: string
          recipient_name?: string | null
          sent_at?: string | null
          status?: string | null
          subject: string
          template_type: string
        }
        Update: {
          body?: string | null
          created_at?: string | null
          error_message?: string | null
          id?: string
          metadata?: Json | null
          recipient_email?: string
          recipient_name?: string | null
          sent_at?: string | null
          status?: string | null
          subject?: string
          template_type?: string
        }
        Relationships: []
      }
      guest_intakes: {
        Row: {
          ai_analysis: Json | null
          budget_range: string | null
          companion_status: string | null
          completed_at: string | null
          created_at: string
          current_step: number | null
          destination_preferences: string[] | null
          duration_preference: string | null
          food_preferences: string[] | null
          free_text_intent: string | null
          group_preference: string | null
          id: string
          languages: string[] | null
          location_types: string[] | null
          mental_comfort: string[] | null
          mobility_level: string | null
          passport_status: string | null
          payment_preference: string | null
          physical_comfort: string[] | null
          preferred_dates: Json | null
          primary_reasons: string[] | null
          recommended_retreat_types: string[] | null
          recommended_retreats: Json | null
          retreat_styles: string[] | null
          safety_flag: boolean | null
          session_id: string
          status: string | null
          stress_burnout_level: string | null
          stress_level: number | null
          travel_support: string[] | null
          travel_willingness: string | null
          updated_at: string
          urgency: string | null
          user_id: string | null
          wellness_score: number | null
        }
        Insert: {
          ai_analysis?: Json | null
          budget_range?: string | null
          companion_status?: string | null
          completed_at?: string | null
          created_at?: string
          current_step?: number | null
          destination_preferences?: string[] | null
          duration_preference?: string | null
          food_preferences?: string[] | null
          free_text_intent?: string | null
          group_preference?: string | null
          id?: string
          languages?: string[] | null
          location_types?: string[] | null
          mental_comfort?: string[] | null
          mobility_level?: string | null
          passport_status?: string | null
          payment_preference?: string | null
          physical_comfort?: string[] | null
          preferred_dates?: Json | null
          primary_reasons?: string[] | null
          recommended_retreat_types?: string[] | null
          recommended_retreats?: Json | null
          retreat_styles?: string[] | null
          safety_flag?: boolean | null
          session_id: string
          status?: string | null
          stress_burnout_level?: string | null
          stress_level?: number | null
          travel_support?: string[] | null
          travel_willingness?: string | null
          updated_at?: string
          urgency?: string | null
          user_id?: string | null
          wellness_score?: number | null
        }
        Update: {
          ai_analysis?: Json | null
          budget_range?: string | null
          companion_status?: string | null
          completed_at?: string | null
          created_at?: string
          current_step?: number | null
          destination_preferences?: string[] | null
          duration_preference?: string | null
          food_preferences?: string[] | null
          free_text_intent?: string | null
          group_preference?: string | null
          id?: string
          languages?: string[] | null
          location_types?: string[] | null
          mental_comfort?: string[] | null
          mobility_level?: string | null
          passport_status?: string | null
          payment_preference?: string | null
          physical_comfort?: string[] | null
          preferred_dates?: Json | null
          primary_reasons?: string[] | null
          recommended_retreat_types?: string[] | null
          recommended_retreats?: Json | null
          retreat_styles?: string[] | null
          safety_flag?: boolean | null
          session_id?: string
          status?: string | null
          stress_burnout_level?: string | null
          stress_level?: number | null
          travel_support?: string[] | null
          travel_willingness?: string | null
          updated_at?: string
          urgency?: string | null
          user_id?: string | null
          wellness_score?: number | null
        }
        Relationships: []
      }
      instructor_session_assignments: {
        Row: {
          created_at: string
          id: string
          instructor_id: string
          session_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          instructor_id: string
          session_id: string
        }
        Update: {
          created_at?: string
          id?: string
          instructor_id?: string
          session_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "instructor_session_assignments_instructor_id_fkey"
            columns: ["instructor_id"]
            isOneToOne: false
            referencedRelation: "instructors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "instructor_session_assignments_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "retreat_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      instructors: {
        Row: {
          certifications: string[] | null
          created_at: string
          credentials: string | null
          experience_years:
            | Database["public"]["Enums"]["experience_years"]
            | null
          featured: boolean | null
          full_bio: string | null
          id: string
          instagram: string | null
          is_lead: boolean | null
          languages: string[] | null
          name: string
          organization_id: string
          photo_url: string | null
          role: Database["public"]["Enums"]["instructor_role"]
          role_other: string | null
          role_type: Database["public"]["Enums"]["instructor_role_type"] | null
          short_bio: string
          specialties: string[] | null
          status: string | null
          updated_at: string
          verified: boolean | null
          visible: boolean | null
          website: string | null
        }
        Insert: {
          certifications?: string[] | null
          created_at?: string
          credentials?: string | null
          experience_years?:
            | Database["public"]["Enums"]["experience_years"]
            | null
          featured?: boolean | null
          full_bio?: string | null
          id?: string
          instagram?: string | null
          is_lead?: boolean | null
          languages?: string[] | null
          name: string
          organization_id: string
          photo_url?: string | null
          role?: Database["public"]["Enums"]["instructor_role"]
          role_other?: string | null
          role_type?: Database["public"]["Enums"]["instructor_role_type"] | null
          short_bio: string
          specialties?: string[] | null
          status?: string | null
          updated_at?: string
          verified?: boolean | null
          visible?: boolean | null
          website?: string | null
        }
        Update: {
          certifications?: string[] | null
          created_at?: string
          credentials?: string | null
          experience_years?:
            | Database["public"]["Enums"]["experience_years"]
            | null
          featured?: boolean | null
          full_bio?: string | null
          id?: string
          instagram?: string | null
          is_lead?: boolean | null
          languages?: string[] | null
          name?: string
          organization_id?: string
          photo_url?: string | null
          role?: Database["public"]["Enums"]["instructor_role"]
          role_other?: string | null
          role_type?: Database["public"]["Enums"]["instructor_role_type"] | null
          short_bio?: string
          specialties?: string[] | null
          status?: string | null
          updated_at?: string
          verified?: boolean | null
          visible?: boolean | null
          website?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "instructors_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      newsletter_subscriptions: {
        Row: {
          email: string
          id: string
          is_active: boolean | null
          source: string | null
          subscribed_at: string
          unsubscribed_at: string | null
        }
        Insert: {
          email: string
          id?: string
          is_active?: boolean | null
          source?: string | null
          subscribed_at?: string
          unsubscribed_at?: string | null
        }
        Update: {
          email?: string
          id?: string
          is_active?: boolean | null
          source?: string | null
          subscribed_at?: string
          unsubscribed_at?: string | null
        }
        Relationships: []
      }
      onboarding_applications: {
        Row: {
          accepts_custom_dates: boolean | null
          address_line1: string
          address_line2: string | null
          age_restrictions: string | null
          airport_pickup: boolean | null
          alcohol_policy: string | null
          amenities: string[] | null
          bank_account_holder: string | null
          bank_account_number: string | null
          bank_name: string | null
          bank_swift_code: string | null
          billing_currency: string | null
          brand_colors: Json | null
          brand_tagline: string | null
          business_registration_number: string | null
          cancellation_policy: Database["public"]["Enums"]["cancellation_policy_type"]
          cancellation_policy_text: string
          cert_documents: string[] | null
          certifications_list: string | null
          check_in_time: string | null
          check_out_time: string | null
          city: string
          country: string
          cover_image_url: string | null
          created_at: string
          dietary_accommodations: string[] | null
          distance_to_airport_km: number | null
          emergency_hospital_distance: string | null
          facebook_url: string | null
          fixed_retreat_dates: Json | null
          founded_year: number | null
          gallery_images: string[] | null
          google_maps_link: string | null
          house_rules: string | null
          id: string
          instagram_url: string | null
          insurance_coverage: string | null
          invoice_email: string | null
          languages: string[] | null
          liability_waiver_required: boolean | null
          logo_url: string | null
          long_description: string | null
          max_guests_per_retreat: number
          meal_type: string
          meals_per_day: number | null
          medical_support_on_site: boolean | null
          min_guests_per_retreat: number | null
          minimum_notice_days: number | null
          nature_access: string[] | null
          nearest_airport: string | null
          operates_year_round: boolean | null
          owner_email: string
          owner_full_name: string
          owner_phone: string
          owner_role: Database["public"]["Enums"]["retreat_user_role"]
          payout_method:
            | Database["public"]["Enums"]["payout_method_type"]
            | null
          postal_code: string
          primary_contact_email: string
          primary_contact_name: string
          primary_contact_phone: string
          primary_focus: string
          privacy_accepted: boolean
          private_bathrooms: boolean | null
          promo_video_url: string | null
          retreat_categories: string[] | null
          retreat_name: string
          retreat_type: string[] | null
          reviewed_at: string | null
          reviewed_by: string | null
          reviewer_notes: string | null
          room_types: string[] | null
          rooms_count: number
          seasonal_months: string[] | null
          secondary_focus: string[] | null
          shared_bathrooms: boolean | null
          short_description: string | null
          smoking_policy: string | null
          state: string | null
          status: Database["public"]["Enums"]["onboarding_status"]
          submitted_at: string | null
          target_audience: string[] | null
          tax_id: string | null
          terms_accepted: boolean
          updated_at: string
          user_id: string
          website_url: string | null
          weekly_class_schedule: Json | null
          wellness_goals: string[] | null
          whatsapp_number: string | null
          wheelchair_access: boolean | null
          wifi_available: boolean | null
          wifi_quality: string | null
          workspace_available: boolean | null
        }
        Insert: {
          accepts_custom_dates?: boolean | null
          address_line1: string
          address_line2?: string | null
          age_restrictions?: string | null
          airport_pickup?: boolean | null
          alcohol_policy?: string | null
          amenities?: string[] | null
          bank_account_holder?: string | null
          bank_account_number?: string | null
          bank_name?: string | null
          bank_swift_code?: string | null
          billing_currency?: string | null
          brand_colors?: Json | null
          brand_tagline?: string | null
          business_registration_number?: string | null
          cancellation_policy: Database["public"]["Enums"]["cancellation_policy_type"]
          cancellation_policy_text: string
          cert_documents?: string[] | null
          certifications_list?: string | null
          check_in_time?: string | null
          check_out_time?: string | null
          city: string
          country: string
          cover_image_url?: string | null
          created_at?: string
          dietary_accommodations?: string[] | null
          distance_to_airport_km?: number | null
          emergency_hospital_distance?: string | null
          facebook_url?: string | null
          fixed_retreat_dates?: Json | null
          founded_year?: number | null
          gallery_images?: string[] | null
          google_maps_link?: string | null
          house_rules?: string | null
          id?: string
          instagram_url?: string | null
          insurance_coverage?: string | null
          invoice_email?: string | null
          languages?: string[] | null
          liability_waiver_required?: boolean | null
          logo_url?: string | null
          long_description?: string | null
          max_guests_per_retreat: number
          meal_type: string
          meals_per_day?: number | null
          medical_support_on_site?: boolean | null
          min_guests_per_retreat?: number | null
          minimum_notice_days?: number | null
          nature_access?: string[] | null
          nearest_airport?: string | null
          operates_year_round?: boolean | null
          owner_email: string
          owner_full_name: string
          owner_phone: string
          owner_role: Database["public"]["Enums"]["retreat_user_role"]
          payout_method?:
            | Database["public"]["Enums"]["payout_method_type"]
            | null
          postal_code: string
          primary_contact_email: string
          primary_contact_name: string
          primary_contact_phone: string
          primary_focus: string
          privacy_accepted?: boolean
          private_bathrooms?: boolean | null
          promo_video_url?: string | null
          retreat_categories?: string[] | null
          retreat_name: string
          retreat_type?: string[] | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          reviewer_notes?: string | null
          room_types?: string[] | null
          rooms_count: number
          seasonal_months?: string[] | null
          secondary_focus?: string[] | null
          shared_bathrooms?: boolean | null
          short_description?: string | null
          smoking_policy?: string | null
          state?: string | null
          status?: Database["public"]["Enums"]["onboarding_status"]
          submitted_at?: string | null
          target_audience?: string[] | null
          tax_id?: string | null
          terms_accepted?: boolean
          updated_at?: string
          user_id: string
          website_url?: string | null
          weekly_class_schedule?: Json | null
          wellness_goals?: string[] | null
          whatsapp_number?: string | null
          wheelchair_access?: boolean | null
          wifi_available?: boolean | null
          wifi_quality?: string | null
          workspace_available?: boolean | null
        }
        Update: {
          accepts_custom_dates?: boolean | null
          address_line1?: string
          address_line2?: string | null
          age_restrictions?: string | null
          airport_pickup?: boolean | null
          alcohol_policy?: string | null
          amenities?: string[] | null
          bank_account_holder?: string | null
          bank_account_number?: string | null
          bank_name?: string | null
          bank_swift_code?: string | null
          billing_currency?: string | null
          brand_colors?: Json | null
          brand_tagline?: string | null
          business_registration_number?: string | null
          cancellation_policy?: Database["public"]["Enums"]["cancellation_policy_type"]
          cancellation_policy_text?: string
          cert_documents?: string[] | null
          certifications_list?: string | null
          check_in_time?: string | null
          check_out_time?: string | null
          city?: string
          country?: string
          cover_image_url?: string | null
          created_at?: string
          dietary_accommodations?: string[] | null
          distance_to_airport_km?: number | null
          emergency_hospital_distance?: string | null
          facebook_url?: string | null
          fixed_retreat_dates?: Json | null
          founded_year?: number | null
          gallery_images?: string[] | null
          google_maps_link?: string | null
          house_rules?: string | null
          id?: string
          instagram_url?: string | null
          insurance_coverage?: string | null
          invoice_email?: string | null
          languages?: string[] | null
          liability_waiver_required?: boolean | null
          logo_url?: string | null
          long_description?: string | null
          max_guests_per_retreat?: number
          meal_type?: string
          meals_per_day?: number | null
          medical_support_on_site?: boolean | null
          min_guests_per_retreat?: number | null
          minimum_notice_days?: number | null
          nature_access?: string[] | null
          nearest_airport?: string | null
          operates_year_round?: boolean | null
          owner_email?: string
          owner_full_name?: string
          owner_phone?: string
          owner_role?: Database["public"]["Enums"]["retreat_user_role"]
          payout_method?:
            | Database["public"]["Enums"]["payout_method_type"]
            | null
          postal_code?: string
          primary_contact_email?: string
          primary_contact_name?: string
          primary_contact_phone?: string
          primary_focus?: string
          privacy_accepted?: boolean
          private_bathrooms?: boolean | null
          promo_video_url?: string | null
          retreat_categories?: string[] | null
          retreat_name?: string
          retreat_type?: string[] | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          reviewer_notes?: string | null
          room_types?: string[] | null
          rooms_count?: number
          seasonal_months?: string[] | null
          secondary_focus?: string[] | null
          shared_bathrooms?: boolean | null
          short_description?: string | null
          smoking_policy?: string | null
          state?: string | null
          status?: Database["public"]["Enums"]["onboarding_status"]
          submitted_at?: string | null
          target_audience?: string[] | null
          tax_id?: string | null
          terms_accepted?: boolean
          updated_at?: string
          user_id?: string
          website_url?: string | null
          weekly_class_schedule?: Json | null
          wellness_goals?: string[] | null
          whatsapp_number?: string | null
          wheelchair_access?: boolean | null
          wifi_available?: boolean | null
          wifi_quality?: string | null
          workspace_available?: boolean | null
        }
        Relationships: []
      }
      onboarding_instructors: {
        Row: {
          application_id: string
          bio: string | null
          certifications: string | null
          created_at: string
          id: string
          instructor_name: string
          instructor_role: string
          photo_url: string | null
          specializations: string[] | null
          updated_at: string
          years_experience: number | null
        }
        Insert: {
          application_id: string
          bio?: string | null
          certifications?: string | null
          created_at?: string
          id?: string
          instructor_name: string
          instructor_role: string
          photo_url?: string | null
          specializations?: string[] | null
          updated_at?: string
          years_experience?: number | null
        }
        Update: {
          application_id?: string
          bio?: string | null
          certifications?: string | null
          created_at?: string
          id?: string
          instructor_name?: string
          instructor_role?: string
          photo_url?: string | null
          specializations?: string[] | null
          updated_at?: string
          years_experience?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "onboarding_instructors_application_id_fkey"
            columns: ["application_id"]
            isOneToOne: false
            referencedRelation: "onboarding_applications"
            referencedColumns: ["id"]
          },
        ]
      }
      onboarding_packages: {
        Row: {
          application_id: string
          base_price_per_person: number
          corporate_only: boolean | null
          created_at: string
          currency: string
          duration_nights: number
          id: string
          max_team_size: number | null
          min_team_size: number | null
          package_name: string
          package_type: string
          price_excludes: string | null
          price_includes: string[] | null
          updated_at: string
        }
        Insert: {
          application_id: string
          base_price_per_person: number
          corporate_only?: boolean | null
          created_at?: string
          currency?: string
          duration_nights: number
          id?: string
          max_team_size?: number | null
          min_team_size?: number | null
          package_name: string
          package_type: string
          price_excludes?: string | null
          price_includes?: string[] | null
          updated_at?: string
        }
        Update: {
          application_id?: string
          base_price_per_person?: number
          corporate_only?: boolean | null
          created_at?: string
          currency?: string
          duration_nights?: number
          id?: string
          max_team_size?: number | null
          min_team_size?: number | null
          package_name?: string
          package_type?: string
          price_excludes?: string | null
          price_includes?: string[] | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "onboarding_packages_application_id_fkey"
            columns: ["application_id"]
            isOneToOne: false
            referencedRelation: "onboarding_applications"
            referencedColumns: ["id"]
          },
        ]
      }
      organization_members: {
        Row: {
          accepted_at: string | null
          created_at: string | null
          expires_at: string | null
          id: string
          invited_at: string | null
          invited_by: string | null
          organization_id: string
          role: Database["public"]["Enums"]["platform_role"]
          status: string | null
          updated_at: string | null
          user_id: string
        }
        Insert: {
          accepted_at?: string | null
          created_at?: string | null
          expires_at?: string | null
          id?: string
          invited_at?: string | null
          invited_by?: string | null
          organization_id: string
          role?: Database["public"]["Enums"]["platform_role"]
          status?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          accepted_at?: string | null
          created_at?: string | null
          expires_at?: string | null
          id?: string
          invited_at?: string | null
          invited_by?: string | null
          organization_id?: string
          role?: Database["public"]["Enums"]["platform_role"]
          status?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "organization_members_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      organizations: {
        Row: {
          created_at: string
          description: string | null
          email: string | null
          id: string
          logo_url: string | null
          name: string
          owner_id: string
          phone: string | null
          status: string
          updated_at: string
          website: string | null
        }
        Insert: {
          created_at?: string
          description?: string | null
          email?: string | null
          id?: string
          logo_url?: string | null
          name: string
          owner_id: string
          phone?: string | null
          status?: string
          updated_at?: string
          website?: string | null
        }
        Update: {
          created_at?: string
          description?: string | null
          email?: string | null
          id?: string
          logo_url?: string | null
          name?: string
          owner_id?: string
          phone?: string | null
          status?: string
          updated_at?: string
          website?: string | null
        }
        Relationships: []
      }
      partner_analytics: {
        Row: {
          bookings: number | null
          created_at: string | null
          date: string
          id: string
          inquiries: number | null
          organization_id: string | null
          revenue: number | null
          views: number | null
        }
        Insert: {
          bookings?: number | null
          created_at?: string | null
          date: string
          id?: string
          inquiries?: number | null
          organization_id?: string | null
          revenue?: number | null
          views?: number | null
        }
        Update: {
          bookings?: number | null
          created_at?: string | null
          date?: string
          id?: string
          inquiries?: number | null
          organization_id?: string | null
          revenue?: number | null
          views?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "partner_analytics_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      partner_messages: {
        Row: {
          created_at: string | null
          id: string
          message: string
          organization_id: string | null
          replied_at: string | null
          retreat_id: string | null
          sender_email: string
          sender_id: string | null
          sender_name: string
          status: string | null
          subject: string | null
        }
        Insert: {
          created_at?: string | null
          id?: string
          message: string
          organization_id?: string | null
          replied_at?: string | null
          retreat_id?: string | null
          sender_email: string
          sender_id?: string | null
          sender_name: string
          status?: string | null
          subject?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          message?: string
          organization_id?: string | null
          replied_at?: string | null
          retreat_id?: string | null
          sender_email?: string
          sender_id?: string | null
          sender_name?: string
          status?: string | null
          subject?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "partner_messages_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partner_messages_retreat_id_fkey"
            columns: ["retreat_id"]
            isOneToOne: false
            referencedRelation: "retreats"
            referencedColumns: ["id"]
          },
        ]
      }
      permissions: {
        Row: {
          category: string
          created_at: string | null
          description: string | null
          id: string
          name: string
        }
        Insert: {
          category: string
          created_at?: string | null
          description?: string | null
          id?: string
          name: string
        }
        Update: {
          category?: string
          created_at?: string | null
          description?: string | null
          id?: string
          name?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          email: string
          full_name: string | null
          id: string
          phone: string | null
          updated_at: string
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string
          email: string
          full_name?: string | null
          id: string
          phone?: string | null
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          email?: string
          full_name?: string | null
          id?: string
          phone?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      recommendation_requests: {
        Row: {
          check_in_date: string | null
          check_out_date: string | null
          created_at: string
          email: string
          id: string
          name: string
          notes: string | null
          phone: string
          preferences: Json | null
          status: string | null
          updated_at: string
          user_id: string | null
        }
        Insert: {
          check_in_date?: string | null
          check_out_date?: string | null
          created_at?: string
          email: string
          id?: string
          name: string
          notes?: string | null
          phone: string
          preferences?: Json | null
          status?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          check_in_date?: string | null
          check_out_date?: string | null
          created_at?: string
          email?: string
          id?: string
          name?: string
          notes?: string | null
          phone?: string
          preferences?: Json | null
          status?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      retreat_addons: {
        Row: {
          addon_image: string | null
          charged_per: string | null
          created_at: string
          description: string | null
          id: string
          name: string
          pre_booking_required: boolean | null
          price: number | null
          retreat_id: string
          updated_at: string
        }
        Insert: {
          addon_image?: string | null
          charged_per?: string | null
          created_at?: string
          description?: string | null
          id?: string
          name: string
          pre_booking_required?: boolean | null
          price?: number | null
          retreat_id: string
          updated_at?: string
        }
        Update: {
          addon_image?: string | null
          charged_per?: string | null
          created_at?: string
          description?: string | null
          id?: string
          name?: string
          pre_booking_required?: boolean | null
          price?: number | null
          retreat_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "retreat_addons_retreat_id_fkey"
            columns: ["retreat_id"]
            isOneToOne: false
            referencedRelation: "retreats"
            referencedColumns: ["id"]
          },
        ]
      }
      retreat_amenities: {
        Row: {
          amenity_id: string
          retreat_id: string
        }
        Insert: {
          amenity_id: string
          retreat_id: string
        }
        Update: {
          amenity_id?: string
          retreat_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "retreat_amenities_amenity_id_fkey"
            columns: ["amenity_id"]
            isOneToOne: false
            referencedRelation: "amenities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "retreat_amenities_retreat_id_fkey"
            columns: ["retreat_id"]
            isOneToOne: false
            referencedRelation: "retreats"
            referencedColumns: ["id"]
          },
        ]
      }
      retreat_rooms: {
        Row: {
          amenities: string[] | null
          base_price: number
          bathroom_type: string | null
          bed_type: string | null
          created_at: string
          currency: string | null
          description: string | null
          id: string
          images: string[] | null
          is_available: boolean | null
          max_guests: number
          quantity: number
          retreat_id: string
          room_name: string
          room_type: string
          size_sqm: number | null
          updated_at: string
        }
        Insert: {
          amenities?: string[] | null
          base_price?: number
          bathroom_type?: string | null
          bed_type?: string | null
          created_at?: string
          currency?: string | null
          description?: string | null
          id?: string
          images?: string[] | null
          is_available?: boolean | null
          max_guests?: number
          quantity?: number
          retreat_id: string
          room_name: string
          room_type: string
          size_sqm?: number | null
          updated_at?: string
        }
        Update: {
          amenities?: string[] | null
          base_price?: number
          bathroom_type?: string | null
          bed_type?: string | null
          created_at?: string
          currency?: string | null
          description?: string | null
          id?: string
          images?: string[] | null
          is_available?: boolean | null
          max_guests?: number
          quantity?: number
          retreat_id?: string
          room_name?: string
          room_type?: string
          size_sqm?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "retreat_rooms_retreat_id_fkey"
            columns: ["retreat_id"]
            isOneToOne: false
            referencedRelation: "retreats"
            referencedColumns: ["id"]
          },
        ]
      }
      retreat_sessions: {
        Row: {
          available_spots: number
          created_at: string
          end_date: string
          id: string
          price: number
          retreat_id: string
          start_date: string
          status: string
          updated_at: string
        }
        Insert: {
          available_spots: number
          created_at?: string
          end_date: string
          id?: string
          price: number
          retreat_id: string
          start_date: string
          status?: string
          updated_at?: string
        }
        Update: {
          available_spots?: number
          created_at?: string
          end_date?: string
          id?: string
          price?: number
          retreat_id?: string
          start_date?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "retreat_sessions_retreat_id_fkey"
            columns: ["retreat_id"]
            isOneToOne: false
            referencedRelation: "retreats"
            referencedColumns: ["id"]
          },
        ]
      }
      retreat_team: {
        Row: {
          action_photos: string[] | null
          created_at: string
          credentials: string | null
          display_order: number | null
          experience_years: string | null
          full_bio: string | null
          id: string
          name: string
          photo_url: string | null
          retreat_id: string
          role: string
          short_bio: string | null
          specialties: string[] | null
          updated_at: string
        }
        Insert: {
          action_photos?: string[] | null
          created_at?: string
          credentials?: string | null
          display_order?: number | null
          experience_years?: string | null
          full_bio?: string | null
          id?: string
          name: string
          photo_url?: string | null
          retreat_id: string
          role: string
          short_bio?: string | null
          specialties?: string[] | null
          updated_at?: string
        }
        Update: {
          action_photos?: string[] | null
          created_at?: string
          credentials?: string | null
          display_order?: number | null
          experience_years?: string | null
          full_bio?: string | null
          id?: string
          name?: string
          photo_url?: string | null
          retreat_id?: string
          role?: string
          short_bio?: string | null
          specialties?: string[] | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "retreat_team_retreat_id_fkey"
            columns: ["retreat_id"]
            isOneToOne: false
            referencedRelation: "retreats"
            referencedColumns: ["id"]
          },
        ]
      }
      retreat_team_access: {
        Row: {
          created_at: string | null
          custom_permissions: string[] | null
          expires_at: string | null
          granted_at: string | null
          granted_by: string | null
          id: string
          retreat_id: string
          role: Database["public"]["Enums"]["platform_role"]
          status: string | null
          user_id: string
        }
        Insert: {
          created_at?: string | null
          custom_permissions?: string[] | null
          expires_at?: string | null
          granted_at?: string | null
          granted_by?: string | null
          id?: string
          retreat_id: string
          role?: Database["public"]["Enums"]["platform_role"]
          status?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          custom_permissions?: string[] | null
          expires_at?: string | null
          granted_at?: string | null
          granted_by?: string | null
          id?: string
          retreat_id?: string
          role?: Database["public"]["Enums"]["platform_role"]
          status?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "retreat_team_access_retreat_id_fkey"
            columns: ["retreat_id"]
            isOneToOne: false
            referencedRelation: "retreats"
            referencedColumns: ["id"]
          },
        ]
      }
      retreats: {
        Row: {
          accommodation_amenities: string[] | null
          age_requirement: string | null
          airport_transfer: string | null
          badges_style: string[] | null
          badges_trust_quality: string[] | null
          badges_wellness_focus: string[] | null
          balance_due_days: number | null
          categories: string[] | null
          category: string
          certification_docs: string[] | null
          certifications: string[] | null
          chef_bio: string | null
          chef_name: string | null
          contraindications: string[] | null
          created_at: string
          currency: string
          custom_category: string | null
          custom_highlights: string[] | null
          custom_policy: string | null
          daily_schedule: Json | null
          deposit_amount: number | null
          deposit_type: string | null
          description: string
          dining_style: string | null
          duration_days: number
          duration_nights: number | null
          environment: string[] | null
          environment_tags: string[] | null
          exterior_photos: string[] | null
          featured: boolean
          fitness_level: string | null
          food_photos: string[] | null
          full_address: string | null
          guest_experience_images: string[] | null
          guests_served: number | null
          health_disclaimer: boolean | null
          hero_image: string | null
          highlight_images: string[] | null
          highlights: string[] | null
          house_rules: string[] | null
          id: string
          ideal_for: string[] | null
          images: string[] | null
          intro_gallery: string[] | null
          is_carbon_neutral: boolean | null
          languages: string[] | null
          latitude: number | null
          liability_waiver: boolean | null
          local_transport: string[] | null
          location_address: string | null
          location_city: string
          location_country: string
          location_images: string[] | null
          longitude: number | null
          max_participants: number
          meal_type: string | null
          meals_included: string[] | null
          min_guests: number | null
          mobility_level: string | null
          modalities: string[] | null
          modality_images: Json | null
          nearby_activities: string[] | null
          nearby_attractions: string[] | null
          nearest_airport: string | null
          nutrition_philosophy: string | null
          organization_id: string
          other_language: string | null
          philosophy: string | null
          policy_type: string | null
          price_max: number
          price_min: number
          privacy_policy_accepted: boolean | null
          property_description: string | null
          property_name: string | null
          property_type: string | null
          rating: number | null
          refund_rules: string | null
          review_count: number | null
          sample_menu: string | null
          status: string
          story_images: string[] | null
          subcategory: string | null
          sustainability_images: string[] | null
          sustainability_practices: string | null
          tagline: string | null
          title: string
          transfer_info: string | null
          updated_at: string
          venue_name: string | null
          video_url: string | null
          what_you_take_home: string[] | null
          what_youll_learn: string[] | null
          wifi_availability: string | null
          years_active: number | null
        }
        Insert: {
          accommodation_amenities?: string[] | null
          age_requirement?: string | null
          airport_transfer?: string | null
          badges_style?: string[] | null
          badges_trust_quality?: string[] | null
          badges_wellness_focus?: string[] | null
          balance_due_days?: number | null
          categories?: string[] | null
          category: string
          certification_docs?: string[] | null
          certifications?: string[] | null
          chef_bio?: string | null
          chef_name?: string | null
          contraindications?: string[] | null
          created_at?: string
          currency?: string
          custom_category?: string | null
          custom_highlights?: string[] | null
          custom_policy?: string | null
          daily_schedule?: Json | null
          deposit_amount?: number | null
          deposit_type?: string | null
          description: string
          dining_style?: string | null
          duration_days: number
          duration_nights?: number | null
          environment?: string[] | null
          environment_tags?: string[] | null
          exterior_photos?: string[] | null
          featured?: boolean
          fitness_level?: string | null
          food_photos?: string[] | null
          full_address?: string | null
          guest_experience_images?: string[] | null
          guests_served?: number | null
          health_disclaimer?: boolean | null
          hero_image?: string | null
          highlight_images?: string[] | null
          highlights?: string[] | null
          house_rules?: string[] | null
          id?: string
          ideal_for?: string[] | null
          images?: string[] | null
          intro_gallery?: string[] | null
          is_carbon_neutral?: boolean | null
          languages?: string[] | null
          latitude?: number | null
          liability_waiver?: boolean | null
          local_transport?: string[] | null
          location_address?: string | null
          location_city: string
          location_country: string
          location_images?: string[] | null
          longitude?: number | null
          max_participants: number
          meal_type?: string | null
          meals_included?: string[] | null
          min_guests?: number | null
          mobility_level?: string | null
          modalities?: string[] | null
          modality_images?: Json | null
          nearby_activities?: string[] | null
          nearby_attractions?: string[] | null
          nearest_airport?: string | null
          nutrition_philosophy?: string | null
          organization_id: string
          other_language?: string | null
          philosophy?: string | null
          policy_type?: string | null
          price_max: number
          price_min: number
          privacy_policy_accepted?: boolean | null
          property_description?: string | null
          property_name?: string | null
          property_type?: string | null
          rating?: number | null
          refund_rules?: string | null
          review_count?: number | null
          sample_menu?: string | null
          status?: string
          story_images?: string[] | null
          subcategory?: string | null
          sustainability_images?: string[] | null
          sustainability_practices?: string | null
          tagline?: string | null
          title: string
          transfer_info?: string | null
          updated_at?: string
          venue_name?: string | null
          video_url?: string | null
          what_you_take_home?: string[] | null
          what_youll_learn?: string[] | null
          wifi_availability?: string | null
          years_active?: number | null
        }
        Update: {
          accommodation_amenities?: string[] | null
          age_requirement?: string | null
          airport_transfer?: string | null
          badges_style?: string[] | null
          badges_trust_quality?: string[] | null
          badges_wellness_focus?: string[] | null
          balance_due_days?: number | null
          categories?: string[] | null
          category?: string
          certification_docs?: string[] | null
          certifications?: string[] | null
          chef_bio?: string | null
          chef_name?: string | null
          contraindications?: string[] | null
          created_at?: string
          currency?: string
          custom_category?: string | null
          custom_highlights?: string[] | null
          custom_policy?: string | null
          daily_schedule?: Json | null
          deposit_amount?: number | null
          deposit_type?: string | null
          description?: string
          dining_style?: string | null
          duration_days?: number
          duration_nights?: number | null
          environment?: string[] | null
          environment_tags?: string[] | null
          exterior_photos?: string[] | null
          featured?: boolean
          fitness_level?: string | null
          food_photos?: string[] | null
          full_address?: string | null
          guest_experience_images?: string[] | null
          guests_served?: number | null
          health_disclaimer?: boolean | null
          hero_image?: string | null
          highlight_images?: string[] | null
          highlights?: string[] | null
          house_rules?: string[] | null
          id?: string
          ideal_for?: string[] | null
          images?: string[] | null
          intro_gallery?: string[] | null
          is_carbon_neutral?: boolean | null
          languages?: string[] | null
          latitude?: number | null
          liability_waiver?: boolean | null
          local_transport?: string[] | null
          location_address?: string | null
          location_city?: string
          location_country?: string
          location_images?: string[] | null
          longitude?: number | null
          max_participants?: number
          meal_type?: string | null
          meals_included?: string[] | null
          min_guests?: number | null
          mobility_level?: string | null
          modalities?: string[] | null
          modality_images?: Json | null
          nearby_activities?: string[] | null
          nearby_attractions?: string[] | null
          nearest_airport?: string | null
          nutrition_philosophy?: string | null
          organization_id?: string
          other_language?: string | null
          philosophy?: string | null
          policy_type?: string | null
          price_max?: number
          price_min?: number
          privacy_policy_accepted?: boolean | null
          property_description?: string | null
          property_name?: string | null
          property_type?: string | null
          rating?: number | null
          refund_rules?: string | null
          review_count?: number | null
          sample_menu?: string | null
          status?: string
          story_images?: string[] | null
          subcategory?: string | null
          sustainability_images?: string[] | null
          sustainability_practices?: string | null
          tagline?: string | null
          title?: string
          transfer_info?: string | null
          updated_at?: string
          venue_name?: string | null
          video_url?: string | null
          what_you_take_home?: string[] | null
          what_youll_learn?: string[] | null
          wifi_availability?: string | null
          years_active?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "retreats_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      reviews: {
        Row: {
          booking_id: string | null
          comment: string
          created_at: string
          id: string
          rating: number
          retreat_id: string
          title: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          booking_id?: string | null
          comment: string
          created_at?: string
          id?: string
          rating: number
          retreat_id: string
          title?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          booking_id?: string | null
          comment?: string
          created_at?: string
          id?: string
          rating?: number
          retreat_id?: string
          title?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "reviews_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: false
            referencedRelation: "bookings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reviews_retreat_id_fkey"
            columns: ["retreat_id"]
            isOneToOne: false
            referencedRelation: "retreats"
            referencedColumns: ["id"]
          },
        ]
      }
      role_permissions: {
        Row: {
          created_at: string | null
          id: string
          permission_id: string | null
          role: Database["public"]["Enums"]["platform_role"]
        }
        Insert: {
          created_at?: string | null
          id?: string
          permission_id?: string | null
          role: Database["public"]["Enums"]["platform_role"]
        }
        Update: {
          created_at?: string | null
          id?: string
          permission_id?: string | null
          role?: Database["public"]["Enums"]["platform_role"]
        }
        Relationships: [
          {
            foreignKeyName: "role_permissions_permission_id_fkey"
            columns: ["permission_id"]
            isOneToOne: false
            referencedRelation: "permissions"
            referencedColumns: ["id"]
          },
        ]
      }
      search_history: {
        Row: {
          created_at: string | null
          filters: Json | null
          id: string
          query: string | null
          results_count: number | null
          session_id: string | null
          user_id: string | null
        }
        Insert: {
          created_at?: string | null
          filters?: Json | null
          id?: string
          query?: string | null
          results_count?: number | null
          session_id?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          filters?: Json | null
          id?: string
          query?: string | null
          results_count?: number | null
          session_id?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      wishlists: {
        Row: {
          created_at: string
          id: string
          retreat_id: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          retreat_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          retreat_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "wishlists_retreat_id_fkey"
            columns: ["retreat_id"]
            isOneToOne: false
            referencedRelation: "retreats"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      decrement_session_spots: {
        Args: { num_spots?: number; session_id: string }
        Returns: undefined
      }
      has_org_permission: {
        Args: { _org_id: string; _permission_name: string; _user_id: string }
        Returns: boolean
      }
      has_permission: {
        Args: { _permission_name: string; _user_id: string }
        Returns: boolean
      }
      has_platform_role: {
        Args: {
          _role: Database["public"]["Enums"]["platform_role"]
          _user_id: string
        }
        Returns: boolean
      }
      has_retreat_permission: {
        Args: {
          _permission_name: string
          _retreat_id: string
          _user_id: string
        }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      increment_session_spots: {
        Args: { num_spots?: number; session_id: string }
        Returns: undefined
      }
    }
    Enums: {
      app_role: "admin" | "provider" | "patient"
      cancellation_policy_type: "flexible" | "moderate" | "strict" | "custom"
      experience_years: "1-3" | "3-5" | "5-10" | "10+"
      instructor_role:
        | "lead_instructor"
        | "yoga_teacher"
        | "meditation_guide"
        | "breathwork_facilitator"
        | "sound_healing_practitioner"
        | "wellness_coach"
        | "ayurvedic_practitioner"
        | "fitness_trainer"
        | "guest_teacher"
        | "retreat_founder"
        | "other"
      instructor_role_type: "instructor" | "host_editor"
      onboarding_status:
        | "draft"
        | "submitted"
        | "under_review"
        | "approved"
        | "rejected"
      payout_method_type: "bank_transfer" | "wise" | "paypal" | "stripe"
      platform_role:
        | "account_owner"
        | "retreat_manager"
        | "content_editor"
        | "finance_manager"
        | "facilitator"
        | "onsite_staff"
        | "guest"
        | "group_booker"
        | "platform_admin"
        | "trust_safety_admin"
        | "support_agent"
        | "super_admin"
      retreat_user_role: "owner" | "manager" | "instructor" | "admin"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "provider", "patient"],
      cancellation_policy_type: ["flexible", "moderate", "strict", "custom"],
      experience_years: ["1-3", "3-5", "5-10", "10+"],
      instructor_role: [
        "lead_instructor",
        "yoga_teacher",
        "meditation_guide",
        "breathwork_facilitator",
        "sound_healing_practitioner",
        "wellness_coach",
        "ayurvedic_practitioner",
        "fitness_trainer",
        "guest_teacher",
        "retreat_founder",
        "other",
      ],
      instructor_role_type: ["instructor", "host_editor"],
      onboarding_status: [
        "draft",
        "submitted",
        "under_review",
        "approved",
        "rejected",
      ],
      payout_method_type: ["bank_transfer", "wise", "paypal", "stripe"],
      platform_role: [
        "account_owner",
        "retreat_manager",
        "content_editor",
        "finance_manager",
        "facilitator",
        "onsite_staff",
        "guest",
        "group_booker",
        "platform_admin",
        "trust_safety_admin",
        "support_agent",
        "super_admin",
      ],
      retreat_user_role: ["owner", "manager", "instructor", "admin"],
    },
  },
} as const
