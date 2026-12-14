import { ReactNode } from 'react';
import { useHasPermission, useHasOrgPermission, useHasRetreatPermission } from '@/hooks/usePermissions';
import type { PermissionName } from '@/types/permissions';

interface PermissionGateProps {
  permission: PermissionName;
  orgId?: string;
  retreatId?: string;
  children: ReactNode;
  fallback?: ReactNode;
}

/**
 * Permission gate component that conditionally renders children
 * based on user's permissions.
 * 
 * Usage:
 * <PermissionGate permission="edit_listing">
 *   <EditButton />
 * </PermissionGate>
 * 
 * <PermissionGate permission="view_revenue" orgId={orgId}>
 *   <RevenueChart />
 * </PermissionGate>
 */
export function PermissionGate({ 
  permission, 
  orgId, 
  retreatId, 
  children, 
  fallback = null 
}: PermissionGateProps) {
  // Use the appropriate permission check based on scope
  const globalCheck = useHasPermission(permission);
  const orgCheck = useHasOrgPermission(orgId, permission);
  const retreatCheck = useHasRetreatPermission(retreatId, permission);
  
  // Determine which check to use
  const hasPermission = retreatId 
    ? retreatCheck.data 
    : orgId 
      ? orgCheck.data 
      : globalCheck.data;
  
  const isLoading = retreatId 
    ? retreatCheck.isLoading 
    : orgId 
      ? orgCheck.isLoading 
      : globalCheck.isLoading;
  
  if (isLoading) {
    return null; // Or a loading skeleton
  }
  
  if (!hasPermission) {
    return <>{fallback}</>;
  }
  
  return <>{children}</>;
}

/**
 * Hook version for more complex conditional logic
 */
export function useCanDo(
  permission: PermissionName, 
  opts?: { orgId?: string; retreatId?: string }
) {
  const globalCheck = useHasPermission(permission);
  const orgCheck = useHasOrgPermission(opts?.orgId, permission);
  const retreatCheck = useHasRetreatPermission(opts?.retreatId, permission);
  
  if (opts?.retreatId) {
    return { can: retreatCheck.data ?? false, isLoading: retreatCheck.isLoading };
  }
  if (opts?.orgId) {
    return { can: orgCheck.data ?? false, isLoading: orgCheck.isLoading };
  }
  return { can: globalCheck.data ?? false, isLoading: globalCheck.isLoading };
}
