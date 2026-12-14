// Platform roles - matches database enum
export type PlatformRole = 
  // Host/Supply-side roles
  | 'account_owner'      // Primary host / Super Admin
  | 'retreat_manager'    // Operations manager
  | 'content_editor'     // Marketing / content staff
  | 'finance_manager'    // Finance / accountant
  | 'facilitator'        // Teacher / guide
  | 'onsite_staff'       // Front desk / support
  // Guest/Demand-side roles
  | 'guest'              // Regular customer
  | 'group_booker'       // Corporate / group organizer
  // Platform/Admin roles
  | 'platform_admin'     // Internal admin
  | 'trust_safety_admin' // Compliance admin
  | 'support_agent'      // Customer support
  | 'super_admin';       // System level admin

// Permission categories
export type PermissionCategory = 
  | 'content' 
  | 'booking' 
  | 'finance' 
  | 'users' 
  | 'communication' 
  | 'compliance'
  | 'platform';

// All permission names
export type PermissionName = 
  // Content
  | 'create_listing' | 'edit_listing' | 'delete_listing' | 'publish_listing'
  | 'upload_media' | 'edit_seo' | 'manage_rooms' | 'manage_schedule'
  | 'manage_addons' | 'set_policies'
  // Booking
  | 'view_bookings' | 'manage_availability' | 'accept_bookings'
  | 'issue_refunds' | 'manage_guests' | 'checkin_checkout'
  // Finance
  | 'view_revenue' | 'manage_payouts' | 'view_commissions'
  | 'download_invoices' | 'export_data'
  // Users
  | 'invite_members' | 'remove_members' | 'assign_roles'
  | 'transfer_ownership' | 'view_activity_logs'
  // Communication
  | 'message_guests' | 'respond_reviews' | 'group_messaging'
  // Compliance
  | 'upload_documents' | 'manage_waivers' | 'review_incidents'
  | 'flag_risks' | 'suspend_listings'
  // Platform
  | 'approve_listings' | 'moderate_reviews' | 'manage_disputes'
  | 'view_all_analytics' | 'override_pricing' | 'manage_badges'
  | 'system_settings' | 'audit_logs';

// Database types
export interface Permission {
  id: string;
  category: PermissionCategory;
  name: PermissionName;
  description: string | null;
  created_at: string;
}

export interface RolePermission {
  id: string;
  role: PlatformRole;
  permission_id: string;
  created_at: string;
}

export interface OrganizationMember {
  id: string;
  organization_id: string;
  user_id: string;
  role: PlatformRole;
  invited_by: string | null;
  invited_at: string;
  accepted_at: string | null;
  expires_at: string | null;
  status: 'pending' | 'active' | 'suspended' | 'expired';
  created_at: string;
  updated_at: string;
}

export interface RetreatTeamAccess {
  id: string;
  retreat_id: string;
  user_id: string;
  role: PlatformRole;
  custom_permissions: string[];
  granted_by: string | null;
  granted_at: string;
  expires_at: string | null;
  status: 'active' | 'suspended' | 'expired';
  created_at: string;
}

export interface AuditLog {
  id: string;
  user_id: string;
  action: string;
  resource_type: string;
  resource_id: string | null;
  old_value: Record<string, unknown> | null;
  new_value: Record<string, unknown> | null;
  ip_address: string | null;
  user_agent: string | null;
  risk_level: 'low' | 'medium' | 'high' | 'critical';
  created_at: string;
}

// Role display information
export const ROLE_INFO: Record<PlatformRole, { label: string; description: string; category: string }> = {
  account_owner: {
    label: 'Account Owner',
    description: 'Full control over listings, team, and finances',
    category: 'Host'
  },
  retreat_manager: {
    label: 'Retreat Manager',
    description: 'Day-to-day operations and guest management',
    category: 'Host'
  },
  content_editor: {
    label: 'Content Editor',
    description: 'Edit listings, photos, and marketing content',
    category: 'Host'
  },
  finance_manager: {
    label: 'Finance Manager',
    description: 'View revenue, reports, and financial data',
    category: 'Host'
  },
  facilitator: {
    label: 'Facilitator / Teacher',
    description: 'View assigned sessions and communicate with guests',
    category: 'Host'
  },
  onsite_staff: {
    label: 'Onsite Staff',
    description: 'Check-in/out guests and handle logistics',
    category: 'Host'
  },
  guest: {
    label: 'Guest',
    description: 'Browse, book, and manage personal reservations',
    category: 'Guest'
  },
  group_booker: {
    label: 'Group Booker',
    description: 'Book for groups and manage attendees',
    category: 'Guest'
  },
  platform_admin: {
    label: 'Platform Admin',
    description: 'Approve listings and manage platform content',
    category: 'Platform'
  },
  trust_safety_admin: {
    label: 'Trust & Safety',
    description: 'Review compliance and handle incidents',
    category: 'Platform'
  },
  support_agent: {
    label: 'Support Agent',
    description: 'Handle customer inquiries and issues',
    category: 'Platform'
  },
  super_admin: {
    label: 'Super Admin',
    description: 'Full system access and configuration',
    category: 'Platform'
  }
};

// Permission groupings for UI toggles
export const PERMISSION_GROUPS = {
  content: {
    label: 'Content Management',
    permissions: ['create_listing', 'edit_listing', 'delete_listing', 'publish_listing', 'upload_media', 'edit_seo', 'manage_rooms', 'manage_schedule', 'manage_addons', 'set_policies']
  },
  booking: {
    label: 'Booking Management',
    permissions: ['view_bookings', 'manage_availability', 'accept_bookings', 'issue_refunds', 'manage_guests', 'checkin_checkout']
  },
  finance: {
    label: 'Financial Access',
    permissions: ['view_revenue', 'manage_payouts', 'view_commissions', 'download_invoices', 'export_data']
  },
  users: {
    label: 'Team Management',
    permissions: ['invite_members', 'remove_members', 'assign_roles', 'transfer_ownership', 'view_activity_logs']
  },
  communication: {
    label: 'Communication',
    permissions: ['message_guests', 'respond_reviews', 'group_messaging']
  },
  compliance: {
    label: 'Compliance',
    permissions: ['upload_documents', 'manage_waivers', 'review_incidents', 'flag_risks', 'suspend_listings']
  }
} as const;
