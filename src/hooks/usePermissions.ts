import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import type { PlatformRole, PermissionName, OrganizationMember, RetreatTeamAccess, AuditLog } from '@/types/permissions';

// Check if user has a specific permission (global)
export function useHasPermission(permissionName: PermissionName) {
  return useQuery({
    queryKey: ['permission', permissionName],
    queryFn: async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return false;
      
      const { data, error } = await supabase.rpc('has_permission', {
        _user_id: user.id,
        _permission_name: permissionName
      });
      
      if (error) {
        console.error('Permission check error:', error);
        return false;
      }
      return data as boolean;
    }
  });
}

// Check if user has permission for specific organization
export function useHasOrgPermission(orgId: string | undefined, permissionName: PermissionName) {
  return useQuery({
    queryKey: ['org-permission', orgId, permissionName],
    queryFn: async () => {
      if (!orgId) return false;
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return false;
      
      const { data, error } = await supabase.rpc('has_org_permission', {
        _user_id: user.id,
        _org_id: orgId,
        _permission_name: permissionName
      });
      
      if (error) {
        console.error('Org permission check error:', error);
        return false;
      }
      return data as boolean;
    },
    enabled: !!orgId
  });
}

// Check if user has permission for specific retreat
export function useHasRetreatPermission(retreatId: string | undefined, permissionName: PermissionName) {
  return useQuery({
    queryKey: ['retreat-permission', retreatId, permissionName],
    queryFn: async () => {
      if (!retreatId) return false;
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return false;
      
      const { data, error } = await supabase.rpc('has_retreat_permission', {
        _user_id: user.id,
        _retreat_id: retreatId,
        _permission_name: permissionName
      });
      
      if (error) {
        console.error('Retreat permission check error:', error);
        return false;
      }
      return data as boolean;
    },
    enabled: !!retreatId
  });
}

// Get user's organization memberships
export function useMyOrgMemberships() {
  return useQuery({
    queryKey: ['my-org-memberships'],
    queryFn: async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return [];
      
      const { data, error } = await supabase
        .from('organization_members')
        .select('*, organizations(id, name, logo_url)')
        .eq('user_id', user.id)
        .eq('status', 'active');
      
      if (error) throw error;
      return data as (OrganizationMember & { organizations: { id: string; name: string; logo_url: string | null } })[];
    }
  });
}

// Get user's retreat access
export function useMyRetreatAccess() {
  return useQuery({
    queryKey: ['my-retreat-access'],
    queryFn: async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return [];
      
      const { data, error } = await supabase
        .from('retreat_team_access')
        .select('*, retreats(id, title, hero_image)')
        .eq('user_id', user.id)
        .eq('status', 'active');
      
      if (error) throw error;
      return data as (RetreatTeamAccess & { retreats: { id: string; title: string; hero_image: string | null } })[];
    }
  });
}

// Get organization members
export function useOrgMembers(orgId: string | undefined) {
  return useQuery({
    queryKey: ['org-members', orgId],
    queryFn: async () => {
      if (!orgId) return [];
      
      const { data, error } = await supabase
        .from('organization_members')
        .select('*, profiles(id, full_name, email, avatar_url)')
        .eq('organization_id', orgId)
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      return data;
    },
    enabled: !!orgId
  });
}

// Get retreat team members
export function useRetreatTeam(retreatId: string | undefined) {
  return useQuery({
    queryKey: ['retreat-team', retreatId],
    queryFn: async () => {
      if (!retreatId) return [];
      
      const { data, error } = await supabase
        .from('retreat_team_access')
        .select('*, profiles(id, full_name, email, avatar_url)')
        .eq('retreat_id', retreatId)
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      return data;
    },
    enabled: !!retreatId
  });
}

// Invite member to organization
export function useInviteOrgMember() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ 
      organizationId, 
      userId, 
      role, 
      expiresAt 
    }: { 
      organizationId: string; 
      userId: string; 
      role: PlatformRole;
      expiresAt?: string;
    }) => {
      const { data: { user } } = await supabase.auth.getUser();
      
      const { data, error } = await supabase
        .from('organization_members')
        .insert({
          organization_id: organizationId,
          user_id: userId,
          role,
          invited_by: user?.id,
          expires_at: expiresAt,
          status: 'pending'
        })
        .select()
        .single();
      
      if (error) throw error;
      return data;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['org-members', variables.organizationId] });
    }
  });
}

// Update organization member role
export function useUpdateOrgMember() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ 
      memberId, 
      role, 
      status 
    }: { 
      memberId: string; 
      role?: PlatformRole;
      status?: 'pending' | 'active' | 'suspended' | 'expired';
    }) => {
      const updates: Partial<OrganizationMember> = {};
      if (role) updates.role = role;
      if (status) updates.status = status;
      
      const { data, error } = await supabase
        .from('organization_members')
        .update(updates)
        .eq('id', memberId)
        .select()
        .single();
      
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['org-members'] });
    }
  });
}

// Remove member from organization
export function useRemoveOrgMember() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (memberId: string) => {
      const { error } = await supabase
        .from('organization_members')
        .delete()
        .eq('id', memberId);
      
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['org-members'] });
    }
  });
}

// Grant retreat access
export function useGrantRetreatAccess() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ 
      retreatId, 
      userId, 
      role,
      customPermissions,
      expiresAt 
    }: { 
      retreatId: string; 
      userId: string; 
      role: PlatformRole;
      customPermissions?: string[];
      expiresAt?: string;
    }) => {
      const { data: { user } } = await supabase.auth.getUser();
      
      const { data, error } = await supabase
        .from('retreat_team_access')
        .insert({
          retreat_id: retreatId,
          user_id: userId,
          role,
          custom_permissions: customPermissions || [],
          granted_by: user?.id,
          expires_at: expiresAt
        })
        .select()
        .single();
      
      if (error) throw error;
      return data;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['retreat-team', variables.retreatId] });
    }
  });
}

// Revoke retreat access
export function useRevokeRetreatAccess() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (accessId: string) => {
      const { error } = await supabase
        .from('retreat_team_access')
        .delete()
        .eq('id', accessId);
      
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['retreat-team'] });
    }
  });
}

// Create audit log
export function useCreateAuditLog() {
  return useMutation({
    mutationFn: async (log: {
      user_id: string;
      action: string;
      resource_type: string;
      resource_id?: string;
      old_value?: Record<string, unknown>;
      new_value?: Record<string, unknown>;
      ip_address?: string;
      user_agent?: string;
      risk_level?: 'low' | 'medium' | 'high' | 'critical';
    }) => {
      const { data, error } = await supabase
        .from('audit_logs')
        .insert({
          user_id: log.user_id,
          action: log.action,
          resource_type: log.resource_type,
          resource_id: log.resource_id,
          old_value: log.old_value as any,
          new_value: log.new_value as any,
          ip_address: log.ip_address,
          user_agent: log.user_agent,
          risk_level: log.risk_level || 'low'
        })
        .select()
        .single();
      
      if (error) throw error;
      return data;
    }
  });
}

// Get audit logs
export function useAuditLogs(filters?: { resourceType?: string; resourceId?: string; userId?: string }) {
  return useQuery({
    queryKey: ['audit-logs', filters],
    queryFn: async () => {
      let query = supabase
        .from('audit_logs')
        .select('*, profiles(full_name, email)')
        .order('created_at', { ascending: false })
        .limit(100);
      
      if (filters?.resourceType) {
        query = query.eq('resource_type', filters.resourceType);
      }
      if (filters?.resourceId) {
        query = query.eq('resource_id', filters.resourceId);
      }
      if (filters?.userId) {
        query = query.eq('user_id', filters.userId);
      }
      
      const { data, error } = await query;
      if (error) throw error;
      return data;
    }
  });
}

// Get all permissions (for UI display)
export function useAllPermissions() {
  return useQuery({
    queryKey: ['all-permissions'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('permissions')
        .select('*')
        .order('category');
      
      if (error) throw error;
      return data;
    }
  });
}

// Get role permissions
export function useRolePermissions(role: PlatformRole) {
  return useQuery({
    queryKey: ['role-permissions', role],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('role_permissions')
        .select('*, permissions(*)')
        .eq('role', role);
      
      if (error) throw error;
      return data;
    }
  });
}
