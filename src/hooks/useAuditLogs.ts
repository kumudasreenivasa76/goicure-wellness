import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

interface AuditLog {
  id: string;
  user_id: string;
  action: string;
  resource_type: string;
  resource_id: string | null;
  old_value: unknown;
  new_value: unknown;
  ip_address: string | null;
  user_agent: string | null;
  risk_level: string | null;
  created_at: string;
}

export function useAuditLogs(params?: {
  userId?: string;
  resourceType?: string;
  riskLevel?: string;
  limit?: number;
}) {
  const { userId, resourceType, riskLevel, limit = 50 } = params || {};

  return useQuery({
    queryKey: ['audit-logs', userId, resourceType, riskLevel, limit],
    queryFn: async () => {
      let query = supabase
        .from('audit_logs')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(limit);

      if (userId) {
        query = query.eq('user_id', userId);
      }
      if (resourceType) {
        query = query.eq('resource_type', resourceType);
      }
      if (riskLevel) {
        query = query.eq('risk_level', riskLevel);
      }

      const { data, error } = await query;
      if (error) throw error;
      return data as AuditLog[];
    },
  });
}

export function useRecentAlerts() {
  return useQuery({
    queryKey: ['recent-alerts'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('audit_logs')
        .select('*')
        .in('risk_level', ['high', 'medium'])
        .order('created_at', { ascending: false })
        .limit(10);

      if (error) throw error;

      return (data || []).map(log => ({
        id: log.id,
        type: log.risk_level === 'high' ? 'error' : 'warning',
        message: formatAlertMessage(log),
        time: formatRelativeTime(new Date(log.created_at)),
        action: log.action,
        resourceType: log.resource_type,
      }));
    },
  });
}

function formatAlertMessage(log: AuditLog): string {
  const actionLabels: Record<string, string> = {
    suspend_user: 'User suspended',
    suspend_organization: 'Organization suspended',
    approve_organization: 'Organization approved',
    'update-role': 'User role updated',
    login_failed: 'Failed login attempt',
    unauthorized_access: 'Unauthorized access attempt',
  };

  const label = actionLabels[log.action] || log.action;
  return `${label}: ${log.resource_type} ${log.resource_id?.slice(0, 8) || 'unknown'}`;
}

function formatRelativeTime(date: Date): string {
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (minutes < 60) return `${minutes} minutes ago`;
  if (hours < 24) return `${hours} hours ago`;
  return `${days} days ago`;
}
