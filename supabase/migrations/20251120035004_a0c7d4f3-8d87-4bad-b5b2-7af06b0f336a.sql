-- Add subcategory column to retreats table
ALTER TABLE public.retreats 
ADD COLUMN subcategory text;

-- Create index for better query performance
CREATE INDEX idx_retreats_category_subcategory ON public.retreats(category, subcategory);

-- Add comment to document the field
COMMENT ON COLUMN public.retreats.subcategory IS 'Specific subcategory within the main category (e.g., Team-Building Retreats, Leadership Development)';
