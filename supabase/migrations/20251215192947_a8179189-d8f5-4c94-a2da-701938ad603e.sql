-- Drop existing app_role enum and recreate with all 12 roles
-- First, we need to handle existing data

-- Create new comprehensive role enum
DO $$ BEGIN
    CREATE TYPE public.platform_role AS ENUM (
        -- Host/Supply-side roles
        'account_owner',           -- Primary host / Super Admin
        'retreat_manager',         -- Operations manager
        'content_editor',          -- Marketing / content staff
        'finance_manager',         -- Finance / accountant
        'facilitator',             -- Teacher / guide
        'onsite_staff',            -- Front desk / support
        -- Guest/Demand-side roles
        'guest',                   -- Regular customer
        'group_booker',            -- Corporate / group organizer
        -- Platform/Admin roles
        'platform_admin',          -- Internal admin
        'trust_safety_admin',      -- Compliance admin
        'support_agent',           -- Customer support
        'super_admin'              -- System level admin
    );
EXCEPTION
    WHEN duplicate_object THEN NULL;
END $$;

-- Create permissions table
CREATE TABLE IF NOT EXISTS public.permissions (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    category text NOT NULL, -- content, booking, finance, users, communication, compliance
    name text NOT NULL UNIQUE,
    description text,
    created_at timestamptz DEFAULT now()
);

-- Insert all permissions
INSERT INTO public.permissions (category, name, description) VALUES
-- Content permissions
('content', 'create_listing', 'Create new retreat listings'),
('content', 'edit_listing', 'Edit existing retreat listings'),
('content', 'delete_listing', 'Delete retreat listings'),
('content', 'publish_listing', 'Publish/unpublish listings'),
('content', 'upload_media', 'Upload photos and videos'),
('content', 'edit_seo', 'Edit SEO metadata'),
('content', 'manage_rooms', 'Manage rooms and pricing'),
('content', 'manage_schedule', 'Manage schedules and sessions'),
('content', 'manage_addons', 'Create and manage add-ons'),
('content', 'set_policies', 'Set cancellation and house rules'),
-- Booking permissions
('booking', 'view_bookings', 'View booking details'),
('booking', 'manage_availability', 'Manage availability and inventory'),
('booking', 'accept_bookings', 'Accept or reject bookings'),
('booking', 'issue_refunds', 'Issue partial or full refunds'),
('booking', 'manage_guests', 'Manage guest lists'),
('booking', 'checkin_checkout', 'Handle check-in/check-out'),
-- Finance permissions
('finance', 'view_revenue', 'View revenue dashboard'),
('finance', 'manage_payouts', 'Connect and manage payout accounts'),
('finance', 'view_commissions', 'View booking commissions'),
('finance', 'download_invoices', 'Download financial reports'),
('finance', 'export_data', 'Export financial data'),
-- Users/Team permissions
('users', 'invite_members', 'Invite team members'),
('users', 'remove_members', 'Remove team members'),
('users', 'assign_roles', 'Assign roles and permissions'),
('users', 'transfer_ownership', 'Transfer account ownership'),
('users', 'view_activity_logs', 'View activity logs'),
-- Communication permissions
('communication', 'message_guests', 'Send messages to guests'),
('communication', 'respond_reviews', 'Respond to guest reviews'),
('communication', 'group_messaging', 'Send group messages'),
-- Compliance permissions
('compliance', 'upload_documents', 'Upload licenses and insurance'),
('compliance', 'manage_waivers', 'Manage waivers and disclaimers'),
('compliance', 'review_incidents', 'Review and handle incidents'),
('compliance', 'flag_risks', 'Flag health and safety risks'),
('compliance', 'suspend_listings', 'Suspend problematic listings'),
-- Platform Admin permissions
('platform', 'approve_listings', 'Approve or reject listings'),
('platform', 'moderate_reviews', 'Moderate guest reviews'),
('platform', 'manage_disputes', 'Handle booking disputes'),
('platform', 'view_all_analytics', 'View platform-wide analytics'),
('platform', 'override_pricing', 'Override pricing in emergencies'),
('platform', 'manage_badges', 'Manage platform tags and badges'),
('platform', 'system_settings', 'Access system settings'),
('platform', 'audit_logs', 'Access audit logs')
ON CONFLICT (name) DO NOTHING;

-- Create role_permissions mapping
CREATE TABLE IF NOT EXISTS public.role_permissions (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    role platform_role NOT NULL,
    permission_id uuid REFERENCES public.permissions(id) ON DELETE CASCADE,
    created_at timestamptz DEFAULT now(),
    UNIQUE(role, permission_id)
);

-- Create organization_members table for org-level access
CREATE TABLE IF NOT EXISTS public.organization_members (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id uuid REFERENCES public.organizations(id) ON DELETE CASCADE NOT NULL,
    user_id uuid NOT NULL,
    role platform_role NOT NULL DEFAULT 'onsite_staff',
    invited_by uuid,
    invited_at timestamptz DEFAULT now(),
    accepted_at timestamptz,
    expires_at timestamptz, -- For temporary access
    status text DEFAULT 'pending' CHECK (status IN ('pending', 'active', 'suspended', 'expired')),
    created_at timestamptz DEFAULT now(),
    updated_at timestamptz DEFAULT now(),
    UNIQUE(organization_id, user_id)
);

-- Create retreat_team_access for retreat-specific permissions
CREATE TABLE IF NOT EXISTS public.retreat_team_access (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    retreat_id uuid REFERENCES public.retreats(id) ON DELETE CASCADE NOT NULL,
    user_id uuid NOT NULL,
    role platform_role NOT NULL DEFAULT 'facilitator',
    custom_permissions uuid[] DEFAULT '{}', -- Additional permissions beyond role
    granted_by uuid,
    granted_at timestamptz DEFAULT now(),
    expires_at timestamptz,
    status text DEFAULT 'active' CHECK (status IN ('active', 'suspended', 'expired')),
    created_at timestamptz DEFAULT now(),
    UNIQUE(retreat_id, user_id)
);

-- Create audit_logs table for tracking high-risk actions
CREATE TABLE IF NOT EXISTS public.audit_logs (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id uuid NOT NULL,
    action text NOT NULL,
    resource_type text NOT NULL, -- retreat, booking, organization, etc.
    resource_id uuid,
    old_value jsonb,
    new_value jsonb,
    ip_address text,
    user_agent text,
    risk_level text DEFAULT 'low' CHECK (risk_level IN ('low', 'medium', 'high', 'critical')),
    created_at timestamptz DEFAULT now()
);

-- Enable RLS on new tables
ALTER TABLE public.permissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.role_permissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.organization_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.retreat_team_access ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;

-- Function to check if user has a specific platform role
CREATE OR REPLACE FUNCTION public.has_platform_role(_user_id uuid, _role platform_role)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
    SELECT EXISTS (
        SELECT 1 FROM public.organization_members
        WHERE user_id = _user_id AND role = _role AND status = 'active'
        AND (expires_at IS NULL OR expires_at > now())
    ) OR EXISTS (
        SELECT 1 FROM public.retreat_team_access
        WHERE user_id = _user_id AND role = _role AND status = 'active'
        AND (expires_at IS NULL OR expires_at > now())
    )
$$;

-- Function to check if user has a specific permission
CREATE OR REPLACE FUNCTION public.has_permission(_user_id uuid, _permission_name text)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
    SELECT EXISTS (
        -- Check via organization membership
        SELECT 1 FROM public.organization_members om
        JOIN public.role_permissions rp ON om.role = rp.role
        JOIN public.permissions p ON rp.permission_id = p.id
        WHERE om.user_id = _user_id 
        AND om.status = 'active'
        AND (om.expires_at IS NULL OR om.expires_at > now())
        AND p.name = _permission_name
    ) OR EXISTS (
        -- Check via retreat-specific access
        SELECT 1 FROM public.retreat_team_access rta
        JOIN public.role_permissions rp ON rta.role = rp.role
        JOIN public.permissions p ON rp.permission_id = p.id
        WHERE rta.user_id = _user_id 
        AND rta.status = 'active'
        AND (rta.expires_at IS NULL OR rta.expires_at > now())
        AND p.name = _permission_name
    ) OR EXISTS (
        -- Check custom permissions on retreat access
        SELECT 1 FROM public.retreat_team_access rta
        JOIN public.permissions p ON p.id = ANY(rta.custom_permissions)
        WHERE rta.user_id = _user_id 
        AND rta.status = 'active'
        AND p.name = _permission_name
    )
$$;

-- Function to check if user has permission for specific organization
CREATE OR REPLACE FUNCTION public.has_org_permission(_user_id uuid, _org_id uuid, _permission_name text)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
    SELECT EXISTS (
        SELECT 1 FROM public.organization_members om
        JOIN public.role_permissions rp ON om.role = rp.role
        JOIN public.permissions p ON rp.permission_id = p.id
        WHERE om.user_id = _user_id 
        AND om.organization_id = _org_id
        AND om.status = 'active'
        AND (om.expires_at IS NULL OR om.expires_at > now())
        AND p.name = _permission_name
    ) OR EXISTS (
        -- Check if user is organization owner
        SELECT 1 FROM public.organizations
        WHERE id = _org_id AND owner_id = _user_id
    )
$$;

-- Function to check if user has permission for specific retreat
CREATE OR REPLACE FUNCTION public.has_retreat_permission(_user_id uuid, _retreat_id uuid, _permission_name text)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
    SELECT EXISTS (
        -- Direct retreat access
        SELECT 1 FROM public.retreat_team_access rta
        JOIN public.role_permissions rp ON rta.role = rp.role
        JOIN public.permissions p ON rp.permission_id = p.id
        WHERE rta.user_id = _user_id 
        AND rta.retreat_id = _retreat_id
        AND rta.status = 'active'
        AND (rta.expires_at IS NULL OR rta.expires_at > now())
        AND p.name = _permission_name
    ) OR EXISTS (
        -- Custom permissions
        SELECT 1 FROM public.retreat_team_access rta
        JOIN public.permissions p ON p.id = ANY(rta.custom_permissions)
        WHERE rta.user_id = _user_id 
        AND rta.retreat_id = _retreat_id
        AND rta.status = 'active'
        AND p.name = _permission_name
    ) OR EXISTS (
        -- Organization-level access inherited to retreats
        SELECT 1 FROM public.retreats r
        JOIN public.organization_members om ON r.organization_id = om.organization_id
        JOIN public.role_permissions rp ON om.role = rp.role
        JOIN public.permissions p ON rp.permission_id = p.id
        WHERE r.id = _retreat_id
        AND om.user_id = _user_id 
        AND om.status = 'active'
        AND (om.expires_at IS NULL OR om.expires_at > now())
        AND p.name = _permission_name
    ) OR EXISTS (
        -- Organization owner has all permissions
        SELECT 1 FROM public.retreats r
        JOIN public.organizations o ON r.organization_id = o.id
        WHERE r.id = _retreat_id AND o.owner_id = _user_id
    )
$$;

-- RLS Policies for permissions table
CREATE POLICY "Anyone can view permissions" ON public.permissions
FOR SELECT USING (true);

-- RLS Policies for role_permissions
CREATE POLICY "Anyone can view role permissions" ON public.role_permissions
FOR SELECT USING (true);

-- RLS Policies for organization_members
CREATE POLICY "Users can view their org memberships" ON public.organization_members
FOR SELECT USING (
    user_id = auth.uid() 
    OR has_org_permission(auth.uid(), organization_id, 'view_activity_logs')
    OR has_role(auth.uid(), 'admin'::app_role)
);

CREATE POLICY "Org owners/admins can insert members" ON public.organization_members
FOR INSERT WITH CHECK (
    has_org_permission(auth.uid(), organization_id, 'invite_members')
    OR EXISTS (SELECT 1 FROM organizations WHERE id = organization_id AND owner_id = auth.uid())
);

CREATE POLICY "Org owners/admins can update members" ON public.organization_members
FOR UPDATE USING (
    has_org_permission(auth.uid(), organization_id, 'assign_roles')
    OR EXISTS (SELECT 1 FROM organizations WHERE id = organization_id AND owner_id = auth.uid())
);

CREATE POLICY "Org owners/admins can delete members" ON public.organization_members
FOR DELETE USING (
    has_org_permission(auth.uid(), organization_id, 'remove_members')
    OR EXISTS (SELECT 1 FROM organizations WHERE id = organization_id AND owner_id = auth.uid())
);

-- RLS Policies for retreat_team_access
CREATE POLICY "Users can view their retreat access" ON public.retreat_team_access
FOR SELECT USING (
    user_id = auth.uid() 
    OR has_retreat_permission(auth.uid(), retreat_id, 'view_activity_logs')
    OR has_role(auth.uid(), 'admin'::app_role)
);

CREATE POLICY "Authorized users can manage retreat access" ON public.retreat_team_access
FOR ALL USING (
    has_retreat_permission(auth.uid(), retreat_id, 'assign_roles')
);

-- RLS Policies for audit_logs
CREATE POLICY "Users can view their own audit logs" ON public.audit_logs
FOR SELECT USING (
    user_id = auth.uid() 
    OR has_permission(auth.uid(), 'audit_logs')
    OR has_role(auth.uid(), 'admin'::app_role)
);

CREATE POLICY "System can insert audit logs" ON public.audit_logs
FOR INSERT WITH CHECK (true);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_org_members_user ON public.organization_members(user_id);
CREATE INDEX IF NOT EXISTS idx_org_members_org ON public.organization_members(organization_id);
CREATE INDEX IF NOT EXISTS idx_retreat_access_user ON public.retreat_team_access(user_id);
CREATE INDEX IF NOT EXISTS idx_retreat_access_retreat ON public.retreat_team_access(retreat_id);
CREATE INDEX IF NOT EXISTS idx_audit_logs_user ON public.audit_logs(user_id);
CREATE INDEX IF NOT EXISTS idx_audit_logs_resource ON public.audit_logs(resource_type, resource_id);

-- Add updated_at trigger for organization_members
CREATE TRIGGER update_organization_members_updated_at
BEFORE UPDATE ON public.organization_members
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();