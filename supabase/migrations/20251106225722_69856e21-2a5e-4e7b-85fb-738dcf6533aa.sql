-- Fix security warnings: Add search_path to functions

-- Update update_updated_at_column function
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$;

-- Update update_retreat_rating function
CREATE OR REPLACE FUNCTION public.update_retreat_rating()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
    UPDATE public.retreats
    SET 
        rating = (SELECT COALESCE(AVG(rating), 0) FROM public.reviews WHERE retreat_id = COALESCE(NEW.retreat_id, OLD.retreat_id)),
        review_count = (SELECT COUNT(*) FROM public.reviews WHERE retreat_id = COALESCE(NEW.retreat_id, OLD.retreat_id))
    WHERE id = COALESCE(NEW.retreat_id, OLD.retreat_id);
    
    RETURN COALESCE(NEW, OLD);
END;
$$;