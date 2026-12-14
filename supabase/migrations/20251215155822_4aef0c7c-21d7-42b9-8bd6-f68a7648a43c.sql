-- Create function to decrement session spots
CREATE OR REPLACE FUNCTION public.decrement_session_spots(session_id uuid, num_spots integer DEFAULT 1)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
    UPDATE retreat_sessions 
    SET available_spots = available_spots - num_spots,
        status = CASE 
            WHEN available_spots - num_spots <= 0 THEN 'sold_out'
            ELSE status 
        END
    WHERE id = session_id AND available_spots >= num_spots;
END;
$$;

-- Create function to increment session spots (for cancellations)
CREATE OR REPLACE FUNCTION public.increment_session_spots(session_id uuid, num_spots integer DEFAULT 1)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
    UPDATE retreat_sessions 
    SET available_spots = available_spots + num_spots,
        status = CASE 
            WHEN status = 'sold_out' AND available_spots + num_spots > 0 THEN 'available'
            ELSE status 
        END
    WHERE id = session_id;
END;
$$;