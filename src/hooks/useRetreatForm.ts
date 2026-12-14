import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

// Types for form data
export interface TeamMember {
  id?: string;
  name: string;
  role: string;
  photo_url: string;
  short_bio: string;
  full_bio: string;
  credentials: string;
  specialties: string[];
  experience_years: string;
  action_photos: string[];
}

export interface RoomData {
  id?: string;
  room_name: string;
  room_category: string;
  occupancy: string;
  beds: string;
  bathroom: string;
  view: string;
  in_room_amenities: string[];
  pricing_type: string;
  price: number;
  inventory: number;
  room_photos: string[];
}

export interface AddOnData {
  id?: string;
  name: string;
  description: string;
  price: number;
  charged_per: string;
  pre_booking_required: boolean;
  addon_image: string;
}

export interface ScheduleDay {
  day_number: number;
  day_title: string;
  is_arrival: boolean;
  is_departure: boolean;
  day_image: string;
  sessions: {
    name: string;
    type: string;
    start_time: string;
    end_time: string;
    facilitator: string;
    location: string;
    is_optional: boolean;
    session_image: string;
  }[];
}

export interface RetreatFormData {
  basics: {
    title: string;
    tagline: string;
    categories: string[];
    custom_category: string;
    duration_days: number;
    duration_nights: number;
    min_guests: number;
    max_guests: number;
    languages: string[];
    other_language: string;
    hero_image: string;
    intro_gallery: string[];
    ideal_for: string[];
    fitness_level: string;
    age_requirement: string;
    mobility_level: string;
    guest_experience_images: string[];
    highlights: string[];
    custom_highlights: string[];
    highlight_images: string[];
  };
  badges: {
    trust_quality: string[];
    wellness_focus: string[];
    style: string[];
  };
  about: {
    description: string;
    philosophy: string;
    what_youll_learn: string[];
    what_you_take_home: string[];
    story_images: string[];
  };
  program: {
    modalities: string[];
    modality_images: Record<string, string>;
    schedule: ScheduleDay[];
  };
  team: TeamMember[];
  accommodation: {
    property_name: string;
    property_type: string;
    environment: string[];
    description: string;
    exterior_photos: string[];
    amenities: string[];
    house_rules: string[];
  };
  rooms: RoomData[];
  food: {
    meal_type: string;
    nutrition_philosophy: string;
    meals_included: string[];
    dining_style: string;
    chef_name: string;
    chef_bio: string;
    sample_menu: string;
    food_photos: string[];
  };
  location: {
    venue_name: string;
    full_address: string;
    environment_tags: string[];
    nearby_activities: string[];
    nearby_attractions: string[];
    location_images: string[];
    nearest_airport: string;
    airport_transfer: string;
    transfer_info: string;
    local_transport: string[];
    wifi_availability: string;
  };
  policies: {
    policy_type: string;
    custom_policy: string;
    deposit_amount: number;
    deposit_type: "fixed" | "percentage";
    balance_due_days: number;
    refund_rules: string;
    health_disclaimer: boolean;
    contraindications: string[];
    liability_waiver: boolean;
    privacy_policy: boolean;
  };
  addons: AddOnData[];
  trust: {
    certifications: string[];
    certification_docs: string[];
    years_active: number;
    guests_served: number;
    average_rating: number;
    is_carbon_neutral: boolean;
    sustainability_practices: string;
    sustainability_images: string[];
  };
}

export const emptyFormData: RetreatFormData = {
  basics: { title: "", tagline: "", categories: [], custom_category: "", duration_days: 7, duration_nights: 6, min_guests: 1, max_guests: 20, languages: ["English"], other_language: "", hero_image: "", intro_gallery: [], ideal_for: [], fitness_level: "", age_requirement: "", mobility_level: "", guest_experience_images: [], highlights: [], custom_highlights: [], highlight_images: [] },
  badges: { trust_quality: [], wellness_focus: [], style: [] },
  about: { description: "", philosophy: "", what_youll_learn: [], what_you_take_home: [], story_images: [] },
  program: { modalities: [], modality_images: {}, schedule: [] },
  team: [],
  accommodation: { property_name: "", property_type: "", environment: [], description: "", exterior_photos: [], amenities: [], house_rules: [] },
  rooms: [],
  food: { meal_type: "", nutrition_philosophy: "", meals_included: [], dining_style: "", chef_name: "", chef_bio: "", sample_menu: "", food_photos: [] },
  location: { venue_name: "", full_address: "", environment_tags: [], nearby_activities: [], nearby_attractions: [], location_images: [], nearest_airport: "", airport_transfer: "", transfer_info: "", local_transport: [], wifi_availability: "" },
  policies: { policy_type: "", custom_policy: "", deposit_amount: 0, deposit_type: "percentage", balance_due_days: 14, refund_rules: "", health_disclaimer: false, contraindications: [], liability_waiver: false, privacy_policy: false },
  addons: [],
  trust: { certifications: [], certification_docs: [], years_active: 0, guests_served: 0, average_rating: 0, is_carbon_neutral: false, sustainability_practices: "", sustainability_images: [] }
};

// Hook to manage retreat form with Supabase persistence
export const useRetreatForm = (organizationId?: string) => {
  const queryClient = useQueryClient();

  // Fetch all retreats for the organization
  const { data: retreats, isLoading: isLoadingRetreats, refetch: refetchRetreats } = useQuery({
    queryKey: ["partner-retreats", organizationId],
    queryFn: async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        // Return sample data for demo when not logged in
        return getSampleRetreats();
      }

      // Get organization owned by user
      const { data: org } = await supabase
        .from("organizations")
        .select("id")
        .eq("owner_id", user.id)
        .maybeSingle();

      if (!org) {
        // Return sample data for demo when no organization
        return getSampleRetreats();
      }

      const { data, error } = await supabase
        .from("retreats")
        .select("*")
        .eq("organization_id", org.id)
        .order("created_at", { ascending: false });

      if (error) throw error;
      
      // If user has no retreats, show sample data
      if (!data || data.length === 0) {
        return getSampleRetreats();
      }
      
      return data;
    },
    enabled: true,
  });

// Sample retreats for demo
const getSampleRetreats = () => [
  {
    id: "sample-1",
    title: "Bali Yoga & Meditation Retreat",
    tagline: "Find your inner peace in paradise",
    description: "Immerse yourself in a transformative 7-day journey through yoga and meditation.",
    category: "Yoga & Mindfulness",
    location_city: "Ubud",
    location_country: "Indonesia",
    duration_days: 7,
    price_min: 1299,
    price_max: 2499,
    status: "published",
    featured: true,
    rating: 4.9,
    hero_image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800",
    is_sample: true
  },
  {
    id: "sample-2",
    title: "Ayurvedic Detox & Healing",
    tagline: "Ancient wisdom for modern wellness",
    description: "Experience authentic Panchakarma treatments in the birthplace of Ayurveda.",
    category: "Ayurveda & Holistic Healing",
    location_city: "Kerala",
    location_country: "India",
    duration_days: 14,
    price_min: 2199,
    price_max: 3999,
    status: "published",
    featured: true,
    rating: 4.8,
    hero_image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800",
    is_sample: true
  },
  {
    id: "sample-3",
    title: "Corporate Leadership Wellness",
    tagline: "Elevate your team performance",
    description: "A transformative retreat designed for executives and teams.",
    category: "Corporate & Leadership Wellness",
    location_city: "Sedona",
    location_country: "USA",
    duration_days: 5,
    price_min: 1899,
    price_max: 2899,
    status: "draft",
    featured: false,
    rating: 4.7,
    hero_image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800",
    is_sample: true
  }
];

  // Save retreat mutation
  const saveRetreatMutation = useMutation({
    mutationFn: async ({ formData, retreatId, status = "draft" }: { formData: RetreatFormData; retreatId?: string; status?: string }) => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Not authenticated");

      // Get or create organization
      let { data: org } = await supabase
        .from("organizations")
        .select("id")
        .eq("owner_id", user.id)
        .maybeSingle();

      if (!org) {
        // Create default organization for the user
        const { data: newOrg, error: orgError } = await supabase
          .from("organizations")
          .insert({
            name: formData.accommodation.property_name || "My Retreat Center",
            owner_id: user.id,
            status: "approved"
          })
          .select()
          .single();

        if (orgError) throw orgError;
        org = newOrg;
      }

      // Prepare retreat data for the database
      const retreatData = {
        organization_id: org.id,
        title: formData.basics.title,
        tagline: formData.basics.tagline,
        categories: formData.basics.categories,
        custom_category: formData.basics.custom_category,
        category: formData.basics.categories[0] || "Wellness Retreat",
        description: formData.about.description,
        duration_days: formData.basics.duration_days,
        duration_nights: formData.basics.duration_nights,
        min_guests: formData.basics.min_guests,
        max_participants: formData.basics.max_guests,
        languages: formData.basics.languages,
        other_language: formData.basics.other_language,
        hero_image: formData.basics.hero_image,
        intro_gallery: formData.basics.intro_gallery,
        images: [formData.basics.hero_image, ...formData.basics.intro_gallery].filter(Boolean),
        ideal_for: formData.basics.ideal_for,
        fitness_level: formData.basics.fitness_level,
        age_requirement: formData.basics.age_requirement,
        mobility_level: formData.basics.mobility_level,
        guest_experience_images: formData.basics.guest_experience_images,
        highlights: formData.basics.highlights,
        custom_highlights: formData.basics.custom_highlights,
        highlight_images: formData.basics.highlight_images,
        // Badges
        badges_trust_quality: formData.badges.trust_quality,
        badges_wellness_focus: formData.badges.wellness_focus,
        badges_style: formData.badges.style,
        // About
        philosophy: formData.about.philosophy,
        what_youll_learn: formData.about.what_youll_learn,
        what_you_take_home: formData.about.what_you_take_home,
        story_images: formData.about.story_images,
        // Program
        modalities: formData.program.modalities,
        modality_images: formData.program.modality_images as unknown as Record<string, unknown>,
        daily_schedule: JSON.parse(JSON.stringify(formData.program.schedule)),
        // Accommodation
        property_name: formData.accommodation.property_name,
        property_type: formData.accommodation.property_type,
        environment: formData.accommodation.environment,
        property_description: formData.accommodation.description,
        exterior_photos: formData.accommodation.exterior_photos,
        accommodation_amenities: formData.accommodation.amenities,
        house_rules: formData.accommodation.house_rules,
        // Food
        meal_type: formData.food.meal_type,
        nutrition_philosophy: formData.food.nutrition_philosophy,
        meals_included: formData.food.meals_included,
        dining_style: formData.food.dining_style,
        chef_name: formData.food.chef_name,
        chef_bio: formData.food.chef_bio,
        sample_menu: formData.food.sample_menu,
        food_photos: formData.food.food_photos,
        // Location
        venue_name: formData.location.venue_name,
        full_address: formData.location.full_address,
        location_city: formData.location.venue_name || "Unknown",
        location_country: "Unknown",
        environment_tags: formData.location.environment_tags,
        nearby_activities: formData.location.nearby_activities,
        nearby_attractions: formData.location.nearby_attractions,
        location_images: formData.location.location_images,
        nearest_airport: formData.location.nearest_airport,
        airport_transfer: formData.location.airport_transfer,
        transfer_info: formData.location.transfer_info,
        local_transport: formData.location.local_transport,
        wifi_availability: formData.location.wifi_availability,
        // Policies
        policy_type: formData.policies.policy_type,
        custom_policy: formData.policies.custom_policy,
        deposit_amount: formData.policies.deposit_amount,
        deposit_type: formData.policies.deposit_type,
        balance_due_days: formData.policies.balance_due_days,
        refund_rules: formData.policies.refund_rules,
        health_disclaimer: formData.policies.health_disclaimer,
        contraindications: formData.policies.contraindications,
        liability_waiver: formData.policies.liability_waiver,
        privacy_policy_accepted: formData.policies.privacy_policy,
        // Trust
        certifications: formData.trust.certifications,
        certification_docs: formData.trust.certification_docs,
        years_active: formData.trust.years_active,
        guests_served: formData.trust.guests_served,
        is_carbon_neutral: formData.trust.is_carbon_neutral,
        sustainability_practices: formData.trust.sustainability_practices,
        sustainability_images: formData.trust.sustainability_images,
        // Pricing (from rooms)
        price_min: formData.rooms.length > 0 ? Math.min(...formData.rooms.map(r => r.price || 0)) : 0,
        price_max: formData.rooms.length > 0 ? Math.max(...formData.rooms.map(r => r.price || 0)) : 0,
        status,
      };

      let savedRetreatId = retreatId;

      if (retreatId) {
        // Update existing retreat
        const { error } = await supabase
          .from("retreats")
          .update(retreatData as any)
          .eq("id", retreatId);

        if (error) throw error;
      } else {
        // Create new retreat
        const { data: newRetreat, error } = await supabase
          .from("retreats")
          .insert(retreatData as any)
          .select()
          .single();

        if (error) throw error;
        savedRetreatId = newRetreat.id;
      }

      // Save rooms
      if (savedRetreatId && formData.rooms.length > 0) {
        // Delete existing rooms
        await supabase.from("retreat_rooms").delete().eq("retreat_id", savedRetreatId);

        // Insert new rooms
        const roomsData = formData.rooms.map(room => ({
          retreat_id: savedRetreatId,
          room_name: room.room_name,
          room_type: room.room_category,
          max_guests: parseInt(room.occupancy?.replace(/\D/g, '') || '2'),
          bed_type: room.beds,
          bathroom_type: room.bathroom,
          base_price: room.price,
          quantity: room.inventory,
          images: room.room_photos,
          amenities: room.in_room_amenities,
          description: `${room.view} view`,
        }));

        const { error: roomsError } = await supabase
          .from("retreat_rooms")
          .insert(roomsData);

        if (roomsError) console.error("Error saving rooms:", roomsError);
      }

      // Save team members
      if (savedRetreatId && formData.team.length > 0) {
        // Delete existing team
        await supabase.from("retreat_team").delete().eq("retreat_id", savedRetreatId);

        // Insert new team members
        const teamData = formData.team.map((member, index) => ({
          retreat_id: savedRetreatId,
          name: member.name,
          role: member.role,
          photo_url: member.photo_url,
          short_bio: member.short_bio,
          full_bio: member.full_bio,
          credentials: member.credentials,
          specialties: member.specialties,
          experience_years: member.experience_years,
          action_photos: member.action_photos,
          display_order: index,
        }));

        const { error: teamError } = await supabase
          .from("retreat_team")
          .insert(teamData);

        if (teamError) console.error("Error saving team:", teamError);
      }

      // Save add-ons
      if (savedRetreatId && formData.addons.length > 0) {
        // Delete existing addons
        await supabase.from("retreat_addons").delete().eq("retreat_id", savedRetreatId);

        // Insert new addons
        const addonsData = formData.addons.map(addon => ({
          retreat_id: savedRetreatId,
          name: addon.name,
          description: addon.description,
          price: addon.price,
          charged_per: addon.charged_per,
          pre_booking_required: addon.pre_booking_required,
          addon_image: addon.addon_image,
        }));

        const { error: addonsError } = await supabase
          .from("retreat_addons")
          .insert(addonsData);

        if (addonsError) console.error("Error saving addons:", addonsError);
      }

      return savedRetreatId;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["partner-retreats"] });
    },
  });

  // Load a specific retreat into form data
  const loadRetreat = async (retreatId: string): Promise<RetreatFormData> => {
    const { data: retreat, error } = await supabase
      .from("retreats")
      .select("*")
      .eq("id", retreatId)
      .single();

    if (error) throw error;

    // Load rooms
    const { data: rooms } = await supabase
      .from("retreat_rooms")
      .select("*")
      .eq("retreat_id", retreatId);

    // Load team
    const { data: team } = await supabase
      .from("retreat_team")
      .select("*")
      .eq("retreat_id", retreatId)
      .order("display_order");

    // Load addons
    const { data: addons } = await supabase
      .from("retreat_addons")
      .select("*")
      .eq("retreat_id", retreatId);

    // Map to form data
    const formData: RetreatFormData = {
      basics: {
        title: retreat.title || "",
        tagline: retreat.tagline || "",
        categories: retreat.categories || [],
        custom_category: retreat.custom_category || "",
        duration_days: retreat.duration_days || 7,
        duration_nights: retreat.duration_nights || 6,
        min_guests: retreat.min_guests || 1,
        max_guests: retreat.max_participants || 20,
        languages: retreat.languages || ["English"],
        other_language: retreat.other_language || "",
        hero_image: retreat.hero_image || "",
        intro_gallery: retreat.intro_gallery || [],
        ideal_for: retreat.ideal_for || [],
        fitness_level: retreat.fitness_level || "",
        age_requirement: retreat.age_requirement || "",
        mobility_level: retreat.mobility_level || "",
        guest_experience_images: retreat.guest_experience_images || [],
        highlights: retreat.highlights || [],
        custom_highlights: retreat.custom_highlights || [],
        highlight_images: retreat.highlight_images || [],
      },
      badges: {
        trust_quality: retreat.badges_trust_quality || [],
        wellness_focus: retreat.badges_wellness_focus || [],
        style: retreat.badges_style || [],
      },
      about: {
        description: retreat.description || "",
        philosophy: retreat.philosophy || "",
        what_youll_learn: retreat.what_youll_learn || [],
        what_you_take_home: retreat.what_you_take_home || [],
        story_images: retreat.story_images || [],
      },
      program: {
        modalities: retreat.modalities || [],
        modality_images: (retreat.modality_images as Record<string, string>) || {},
        schedule: (Array.isArray(retreat.daily_schedule) ? retreat.daily_schedule : []) as unknown as ScheduleDay[],
      },
      team: (team || []).map(t => ({
        id: t.id,
        name: t.name,
        role: t.role,
        photo_url: t.photo_url || "",
        short_bio: t.short_bio || "",
        full_bio: t.full_bio || "",
        credentials: t.credentials || "",
        specialties: t.specialties || [],
        experience_years: t.experience_years || "",
        action_photos: t.action_photos || [],
      })),
      accommodation: {
        property_name: retreat.property_name || "",
        property_type: retreat.property_type || "",
        environment: retreat.environment || [],
        description: retreat.property_description || "",
        exterior_photos: retreat.exterior_photos || [],
        amenities: retreat.accommodation_amenities || [],
        house_rules: retreat.house_rules || [],
      },
      rooms: (rooms || []).map(r => ({
        id: r.id,
        room_name: r.room_name,
        room_category: r.room_type,
        occupancy: `${r.max_guests}`,
        beds: r.bed_type || "",
        bathroom: r.bathroom_type || "",
        view: r.description?.replace(" view", "") || "",
        in_room_amenities: r.amenities || [],
        pricing_type: "person",
        price: r.base_price,
        inventory: r.quantity,
        room_photos: r.images || [],
      })),
      food: {
        meal_type: retreat.meal_type || "",
        nutrition_philosophy: retreat.nutrition_philosophy || "",
        meals_included: retreat.meals_included || [],
        dining_style: retreat.dining_style || "",
        chef_name: retreat.chef_name || "",
        chef_bio: retreat.chef_bio || "",
        sample_menu: retreat.sample_menu || "",
        food_photos: retreat.food_photos || [],
      },
      location: {
        venue_name: retreat.venue_name || "",
        full_address: retreat.full_address || "",
        environment_tags: retreat.environment_tags || [],
        nearby_activities: retreat.nearby_activities || [],
        nearby_attractions: retreat.nearby_attractions || [],
        location_images: retreat.location_images || [],
        nearest_airport: retreat.nearest_airport || "",
        airport_transfer: retreat.airport_transfer || "",
        transfer_info: retreat.transfer_info || "",
        local_transport: retreat.local_transport || [],
        wifi_availability: retreat.wifi_availability || "",
      },
      policies: {
        policy_type: retreat.policy_type || "",
        custom_policy: retreat.custom_policy || "",
        deposit_amount: retreat.deposit_amount || 0,
        deposit_type: (retreat.deposit_type as "fixed" | "percentage") || "percentage",
        balance_due_days: retreat.balance_due_days || 14,
        refund_rules: retreat.refund_rules || "",
        health_disclaimer: retreat.health_disclaimer || false,
        contraindications: retreat.contraindications || [],
        liability_waiver: retreat.liability_waiver || false,
        privacy_policy: retreat.privacy_policy_accepted || false,
      },
      addons: (addons || []).map(a => ({
        id: a.id,
        name: a.name,
        description: a.description || "",
        price: a.price || 0,
        charged_per: a.charged_per || "person",
        pre_booking_required: a.pre_booking_required || false,
        addon_image: a.addon_image || "",
      })),
      trust: {
        certifications: retreat.certifications || [],
        certification_docs: retreat.certification_docs || [],
        years_active: retreat.years_active || 0,
        guests_served: retreat.guests_served || 0,
        average_rating: retreat.rating || 0,
        is_carbon_neutral: retreat.is_carbon_neutral || false,
        sustainability_practices: retreat.sustainability_practices || "",
        sustainability_images: retreat.sustainability_images || [],
      },
    };

    return formData;
  };

  // Delete retreat
  const deleteRetreatMutation = useMutation({
    mutationFn: async (retreatId: string) => {
      // Cascading delete will handle related tables
      const { error } = await supabase
        .from("retreats")
        .delete()
        .eq("id", retreatId);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["partner-retreats"] });
      toast.success("Retreat deleted successfully");
    },
    onError: (error) => {
      toast.error("Failed to delete retreat");
      console.error(error);
    },
  });

  return {
    retreats,
    isLoadingRetreats,
    refetchRetreats,
    saveRetreat: saveRetreatMutation.mutateAsync,
    isSaving: saveRetreatMutation.isPending,
    loadRetreat,
    deleteRetreat: deleteRetreatMutation.mutateAsync,
    isDeleting: deleteRetreatMutation.isPending,
  };
};
