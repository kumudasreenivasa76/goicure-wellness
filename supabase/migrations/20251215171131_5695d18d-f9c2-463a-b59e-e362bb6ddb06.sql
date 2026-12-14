-- Drop the existing restrictive policy
DROP POLICY IF EXISTS "Providers can create organizations" ON public.organizations;

-- Create a new policy that allows any authenticated user to create an organization (they become a provider)
CREATE POLICY "Authenticated users can create organizations" 
ON public.organizations 
FOR INSERT 
WITH CHECK (auth.uid() = owner_id);

-- Also ensure we add provider role when they create an organization
-- Create a function to add provider role
CREATE OR REPLACE FUNCTION public.handle_new_organization()
RETURNS TRIGGER AS $$
BEGIN
    -- Add provider role to the user if they don't have it
    INSERT INTO public.user_roles (user_id, role)
    VALUES (NEW.owner_id, 'provider')
    ON CONFLICT (user_id, role) DO NOTHING;
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

-- Create trigger to add provider role when organization is created
DROP TRIGGER IF EXISTS on_organization_created ON public.organizations;
CREATE TRIGGER on_organization_created
    AFTER INSERT ON public.organizations
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_organization();

-- Add unique constraint on user_roles to prevent duplicates
ALTER TABLE public.user_roles ADD CONSTRAINT user_roles_user_role_unique UNIQUE (user_id, role);