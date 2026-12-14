import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import type { PlatformRole } from '@/types/permissions';
import { ROLE_INFO } from '@/types/permissions';

interface RoleSelectorProps {
  value: PlatformRole;
  onChange: (role: PlatformRole) => void;
  scope?: 'host' | 'guest' | 'platform' | 'all';
  disabled?: boolean;
}

const HOST_ROLES: PlatformRole[] = ['account_owner', 'retreat_manager', 'content_editor', 'finance_manager', 'facilitator', 'onsite_staff'];
const GUEST_ROLES: PlatformRole[] = ['guest', 'group_booker'];
const PLATFORM_ROLES: PlatformRole[] = ['platform_admin', 'trust_safety_admin', 'support_agent', 'super_admin'];

export function RoleSelector({ value, onChange, scope = 'host', disabled }: RoleSelectorProps) {
  let availableRoles: PlatformRole[];
  
  switch (scope) {
    case 'host':
      availableRoles = HOST_ROLES;
      break;
    case 'guest':
      availableRoles = GUEST_ROLES;
      break;
    case 'platform':
      availableRoles = PLATFORM_ROLES;
      break;
    case 'all':
    default:
      availableRoles = [...HOST_ROLES, ...GUEST_ROLES, ...PLATFORM_ROLES];
  }
  
  return (
    <Select value={value} onValueChange={(v) => onChange(v as PlatformRole)} disabled={disabled}>
      <SelectTrigger className="w-full">
        <SelectValue placeholder="Select role" />
      </SelectTrigger>
      <SelectContent>
        {availableRoles.map((role) => {
          const info = ROLE_INFO[role];
          return (
            <SelectItem key={role} value={role}>
              <div className="flex items-center gap-2">
                <span>{info.label}</span>
                <Badge variant="outline" className="text-xs">
                  {info.category}
                </Badge>
              </div>
            </SelectItem>
          );
        })}
      </SelectContent>
    </Select>
  );
}

// Display component for showing role badge
export function RoleBadge({ role }: { role: PlatformRole }) {
  const info = ROLE_INFO[role];
  
  const colorMap: Record<string, string> = {
    Host: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
    Guest: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
    Platform: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
  };
  
  return (
    <Badge className={colorMap[info.category] || ''}>
      {info.label}
    </Badge>
  );
}
