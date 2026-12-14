-- Insert role-permission mappings for all 12 roles

-- Helper function to get permission ID by name
CREATE OR REPLACE FUNCTION get_perm_id(perm_name text) 
RETURNS uuid AS $$
    SELECT id FROM public.permissions WHERE name = perm_name;
$$ LANGUAGE sql STABLE;

-- 1. ACCOUNT OWNER (Super Admin) - ALL PERMISSIONS
INSERT INTO public.role_permissions (role, permission_id)
SELECT 'account_owner'::platform_role, id FROM public.permissions
ON CONFLICT (role, permission_id) DO NOTHING;

-- 2. RETREAT MANAGER - Operations permissions
INSERT INTO public.role_permissions (role, permission_id)
SELECT 'retreat_manager'::platform_role, id FROM public.permissions 
WHERE name IN (
    'create_listing', 'edit_listing', 'upload_media', 'manage_rooms', 
    'manage_schedule', 'manage_addons', 'set_policies',
    'view_bookings', 'manage_availability', 'accept_bookings', 
    'manage_guests', 'checkin_checkout',
    'message_guests', 'respond_reviews', 'group_messaging',
    'upload_documents', 'manage_waivers'
)
ON CONFLICT (role, permission_id) DO NOTHING;

-- 3. CONTENT EDITOR - Content only permissions
INSERT INTO public.role_permissions (role, permission_id)
SELECT 'content_editor'::platform_role, id FROM public.permissions 
WHERE name IN (
    'edit_listing', 'upload_media', 'edit_seo'
)
ON CONFLICT (role, permission_id) DO NOTHING;

-- 4. FINANCE MANAGER - Financial permissions
INSERT INTO public.role_permissions (role, permission_id)
SELECT 'finance_manager'::platform_role, id FROM public.permissions 
WHERE name IN (
    'view_revenue', 'view_commissions', 'download_invoices', 'export_data'
)
ON CONFLICT (role, permission_id) DO NOTHING;

-- 5. FACILITATOR - Limited guest-facing permissions
INSERT INTO public.role_permissions (role, permission_id)
SELECT 'facilitator'::platform_role, id FROM public.permissions 
WHERE name IN (
    'view_bookings', 'manage_guests', 'group_messaging'
)
ON CONFLICT (role, permission_id) DO NOTHING;

-- 6. ONSITE STAFF - Check-in/guest management
INSERT INTO public.role_permissions (role, permission_id)
SELECT 'onsite_staff'::platform_role, id FROM public.permissions 
WHERE name IN (
    'view_bookings', 'manage_guests', 'checkin_checkout', 'message_guests'
)
ON CONFLICT (role, permission_id) DO NOTHING;

-- 7. GUEST - No special permissions (uses standard booking RLS)
-- No entries needed

-- 8. GROUP BOOKER - Same as guest plus group management
INSERT INTO public.role_permissions (role, permission_id)
SELECT 'group_booker'::platform_role, id FROM public.permissions 
WHERE name IN (
    'view_bookings', 'manage_guests', 'download_invoices', 'message_guests'
)
ON CONFLICT (role, permission_id) DO NOTHING;

-- 9. PLATFORM ADMIN - Platform management permissions
INSERT INTO public.role_permissions (role, permission_id)
SELECT 'platform_admin'::platform_role, id FROM public.permissions 
WHERE name IN (
    'approve_listings', 'moderate_reviews', 'manage_disputes',
    'view_all_analytics', 'override_pricing', 'manage_badges',
    'view_bookings', 'issue_refunds', 'message_guests', 'respond_reviews'
)
ON CONFLICT (role, permission_id) DO NOTHING;

-- 10. TRUST & SAFETY ADMIN - Compliance and safety
INSERT INTO public.role_permissions (role, permission_id)
SELECT 'trust_safety_admin'::platform_role, id FROM public.permissions 
WHERE name IN (
    'review_incidents', 'flag_risks', 'suspend_listings',
    'view_all_analytics', 'audit_logs', 'manage_waivers',
    'upload_documents'
)
ON CONFLICT (role, permission_id) DO NOTHING;

-- 11. SUPPORT AGENT - Customer support permissions
INSERT INTO public.role_permissions (role, permission_id)
SELECT 'support_agent'::platform_role, id FROM public.permissions 
WHERE name IN (
    'view_bookings', 'issue_refunds', 'message_guests',
    'respond_reviews', 'manage_disputes'
)
ON CONFLICT (role, permission_id) DO NOTHING;

-- 12. SUPER ADMIN - ALL PERMISSIONS
INSERT INTO public.role_permissions (role, permission_id)
SELECT 'super_admin'::platform_role, id FROM public.permissions
ON CONFLICT (role, permission_id) DO NOTHING;

-- Clean up helper function
DROP FUNCTION IF EXISTS get_perm_id(text);