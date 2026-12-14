-- Create storage bucket for retreat images
INSERT INTO storage.buckets (id, name, public)
VALUES ('retreat-images', 'retreat-images', true)
ON CONFLICT (id) DO NOTHING;

-- Allow authenticated users to upload to retreat-images bucket
CREATE POLICY "Authenticated users can upload retreat images"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'retreat-images');

-- Allow anyone to view retreat images (public bucket)
CREATE POLICY "Anyone can view retreat images"
ON storage.objects FOR SELECT
USING (bucket_id = 'retreat-images');

-- Allow owners to update their images
CREATE POLICY "Users can update own retreat images"
ON storage.objects FOR UPDATE
TO authenticated
USING (bucket_id = 'retreat-images' AND auth.uid()::text = (storage.foldername(name))[1]);

-- Allow owners to delete their images
CREATE POLICY "Users can delete own retreat images"
ON storage.objects FOR DELETE
TO authenticated
USING (bucket_id = 'retreat-images' AND auth.uid()::text = (storage.foldername(name))[1]);

-- Create rooms table for retreat accommodations
CREATE TABLE IF NOT EXISTS public.retreat_rooms (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    retreat_id UUID REFERENCES public.retreats(id) ON DELETE CASCADE NOT NULL,
    room_name TEXT NOT NULL,
    room_type TEXT NOT NULL,
    description TEXT,
    max_guests INTEGER NOT NULL DEFAULT 2,
    bed_type TEXT,
    bathroom_type TEXT,
    size_sqm NUMERIC,
    base_price NUMERIC NOT NULL DEFAULT 0,
    currency TEXT DEFAULT 'USD',
    amenities TEXT[] DEFAULT '{}',
    images TEXT[] DEFAULT '{}',
    quantity INTEGER NOT NULL DEFAULT 1,
    is_available BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Enable RLS on retreat_rooms
ALTER TABLE public.retreat_rooms ENABLE ROW LEVEL SECURITY;

-- Anyone can view rooms for published retreats
CREATE POLICY "Anyone can view retreat rooms"
ON public.retreat_rooms FOR SELECT
USING (
    EXISTS (
        SELECT 1 FROM retreats r
        WHERE r.id = retreat_rooms.retreat_id
        AND (r.status = 'published' OR EXISTS (
            SELECT 1 FROM organizations o
            WHERE o.id = r.organization_id AND o.owner_id = auth.uid()
        ))
    )
);

-- Retreat owners can manage rooms
CREATE POLICY "Retreat owners can manage rooms"
ON public.retreat_rooms FOR ALL
USING (
    EXISTS (
        SELECT 1 FROM retreats r
        JOIN organizations o ON r.organization_id = o.id
        WHERE r.id = retreat_rooms.retreat_id AND o.owner_id = auth.uid()
    )
);

-- Add trigger for updated_at
CREATE TRIGGER update_retreat_rooms_updated_at
BEFORE UPDATE ON public.retreat_rooms
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();