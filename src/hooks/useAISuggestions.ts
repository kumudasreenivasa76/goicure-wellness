import { useState } from "react";
import { toast } from "sonner";

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

interface SuggestionContext {
  retreatType?: string[];
  location?: string;
  duration?: number;
  existingContent?: Record<string, any>;
}

export const useAISuggestions = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [loadingField, setLoadingField] = useState<string | null>(null);

  const getSuggestion = async (
    fieldType: string,
    fieldDescription: string,
    context?: SuggestionContext
  ): Promise<string | null> => {
    setIsLoading(true);
    setLoadingField(fieldType);

    try {
      const response = await fetch(`${SUPABASE_URL}/functions/v1/partner-ai-assistant`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${SUPABASE_KEY}`,
        },
        body: JSON.stringify({
          type: "suggestion",
          messages: [
            {
              role: "user",
              content: `Generate content for the "${fieldType}" field. ${fieldDescription}`,
            },
          ],
          context,
        }),
      });

      if (!response.ok) {
        if (response.status === 429) {
          toast.error("Too many requests. Please wait a moment.");
          return null;
        }
        throw new Error("Failed to get suggestion");
      }

      const data = await response.json();
      return data.suggestion || null;
    } catch (error) {
      console.error("AI suggestion error:", error);
      toast.error("Couldn't generate suggestion. Please try again.");
      return null;
    } finally {
      setIsLoading(false);
      setLoadingField(null);
    }
  };

  const suggestTitle = async (context?: SuggestionContext) => {
    return getSuggestion(
      "title",
      "Create a compelling retreat title (max 80 chars) that includes the duration, location or style, and main benefit. Format: '[Duration] [Location/Style] [Type] Retreat | [Key Benefit]'",
      context
    );
  };

  const suggestTagline = async (context?: SuggestionContext) => {
    return getSuggestion(
      "tagline",
      "Create an inspiring tagline (max 150 chars) that captures the transformation guests will experience. Use emotional language.",
      context
    );
  };

  const suggestDescription = async (context?: SuggestionContext) => {
    return getSuggestion(
      "description",
      "Write a compelling retreat description (200-400 words) that: 1) Opens with an emotional hook, 2) Describes the transformation journey, 3) Highlights what makes it unique, 4) Ends with who it's perfect for.",
      context
    );
  };

  const suggestHighlights = async (context?: SuggestionContext) => {
    return getSuggestion(
      "highlights",
      "Generate 6 compelling highlight bullet points that showcase unique experiences and benefits. Start each with an action verb. Return as a comma-separated list.",
      context
    );
  };

  const suggestPhilosophy = async (context?: SuggestionContext) => {
    return getSuggestion(
      "philosophy",
      "Write a retreat philosophy statement (100-200 words) that explains your approach to wellness, what beliefs guide the program, and the transformation you aim to create.",
      context
    );
  };

  const suggestChefBio = async (context?: SuggestionContext) => {
    return getSuggestion(
      "chef_bio",
      "Write a warm, professional chef bio (80-120 words) for a wellness retreat chef. Include their culinary philosophy, background in healthy cuisine, and passion for nourishing guests.",
      context
    );
  };

  const suggestPropertyDescription = async (context?: SuggestionContext) => {
    return getSuggestion(
      "property_description",
      "Describe the retreat property (150-250 words) focusing on: the setting and ambiance, architectural style, connection to nature, and the feeling guests experience when they arrive.",
      context
    );
  };

  const suggestRoomDescription = async (roomType: string, context?: SuggestionContext) => {
    return getSuggestion(
      "room_description",
      `Write a description for a "${roomType}" accommodation option (80-120 words). Highlight comfort, unique features, views, and the restful experience guests can expect.`,
      context
    );
  };

  return {
    isLoading,
    loadingField,
    suggestTitle,
    suggestTagline,
    suggestDescription,
    suggestHighlights,
    suggestPhilosophy,
    suggestChefBio,
    suggestPropertyDescription,
    suggestRoomDescription,
    getSuggestion,
  };
};
