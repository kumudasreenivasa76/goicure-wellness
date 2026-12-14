import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { RoleSelector, RoleBadge } from './RoleSelector';
import { useOrgMembers, useRetreatTeam, useInviteOrgMember, useUpdateOrgMember, useRemoveOrgMember, useGrantRetreatAccess, useRevokeRetreatAccess } from '@/hooks/usePermissions';
import type { PlatformRole } from '@/types/permissions';
import { ROLE_INFO } from '@/types/permissions';
import { UserPlus, MoreVertical, Mail, Clock, Shield, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { format } from 'date-fns';

interface TeamMemberManagerProps {
  organizationId?: string;
  retreatId?: string;
  title?: string;
  description?: string;
}

export function TeamMemberManager({ 
  organizationId, 
  retreatId,
  title = 'Team Members',
  description = 'Manage who has access to this resource'
}: TeamMemberManagerProps) {
  const [inviteOpen, setInviteOpen] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState<PlatformRole>('onsite_staff');
  const [temporaryAccess, setTemporaryAccess] = useState(false);
  const [expiryDays, setExpiryDays] = useState(30);
  
  // Use appropriate hook based on scope
  const orgMembers = useOrgMembers(organizationId);
  const retreatTeam = useRetreatTeam(retreatId);
  
  const inviteOrgMember = useInviteOrgMember();
  const updateOrgMember = useUpdateOrgMember();
  const removeOrgMember = useRemoveOrgMember();
  const grantRetreatAccess = useGrantRetreatAccess();
  const revokeRetreatAccess = useRevokeRetreatAccess();
  
  const members = retreatId ? retreatTeam.data : orgMembers.data;
  const isLoading = retreatId ? retreatTeam.isLoading : orgMembers.isLoading;
  
  const handleInvite = async () => {
    try {
      // In a real app, you'd look up the user by email first
      // For now, we'll just show a toast
      toast.info('Invitation feature requires email lookup integration');
      setInviteOpen(false);
      setInviteEmail('');
    } catch (error) {
      toast.error('Failed to send invitation');
    }
  };
  
  const handleRoleChange = async (memberId: string, newRole: PlatformRole) => {
    try {
      if (organizationId) {
        await updateOrgMember.mutateAsync({ memberId, role: newRole });
      }
      toast.success('Role updated successfully');
    } catch (error) {
      toast.error('Failed to update role');
    }
  };
  
  const handleRemove = async (memberId: string) => {
    try {
      if (organizationId) {
        await removeOrgMember.mutateAsync(memberId);
      } else if (retreatId) {
        await revokeRetreatAccess.mutateAsync(memberId);
      }
      toast.success('Member removed');
    } catch (error) {
      toast.error('Failed to remove member');
    }
  };
  
  const handleSuspend = async (memberId: string) => {
    try {
      await updateOrgMember.mutateAsync({ memberId, status: 'suspended' });
      toast.success('Member suspended');
    } catch (error) {
      toast.error('Failed to suspend member');
    }
  };
  
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
        <div>
          <CardTitle className="text-xl">{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </div>
        
        <Dialog open={inviteOpen} onOpenChange={setInviteOpen}>
          <DialogTrigger asChild>
            <Button>
              <UserPlus className="w-4 h-4 mr-2" />
              Invite Member
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Invite Team Member</DialogTitle>
              <DialogDescription>
                Send an invitation to join your {retreatId ? 'retreat' : 'organization'} team.
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="colleague@example.com"
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                />
              </div>
              
              <div className="space-y-2">
                <Label>Role</Label>
                <RoleSelector
                  value={inviteRole}
                  onChange={setInviteRole}
                  scope="host"
                />
                <p className="text-sm text-muted-foreground">
                  {ROLE_INFO[inviteRole].description}
                </p>
              </div>
              
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="temporary"
                  checked={temporaryAccess}
                  onChange={(e) => setTemporaryAccess(e.target.checked)}
                  className="rounded border-gray-300"
                />
                <Label htmlFor="temporary" className="text-sm font-normal">
                  Temporary access (expires after set period)
                </Label>
              </div>
              
              {temporaryAccess && (
                <div className="space-y-2">
                  <Label>Access Duration (days)</Label>
                  <Input
                    type="number"
                    min={1}
                    max={365}
                    value={expiryDays}
                    onChange={(e) => setExpiryDays(parseInt(e.target.value))}
                  />
                </div>
              )}
            </div>
            
            <DialogFooter>
              <Button variant="outline" onClick={() => setInviteOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleInvite} disabled={!inviteEmail}>
                <Mail className="w-4 h-4 mr-2" />
                Send Invitation
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </CardHeader>
      
      <CardContent>
        {isLoading ? (
          <div className="text-center py-8 text-muted-foreground">
            Loading team members...
          </div>
        ) : !members?.length ? (
          <div className="text-center py-8 text-muted-foreground">
            <Shield className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>No team members yet</p>
            <p className="text-sm">Invite your first team member to get started</p>
          </div>
        ) : (
          <div className="space-y-4">
            {members.map((member: any) => {
              const profile = member.profiles;
              const role = member.role as PlatformRole;
              const isExpiring = member.expires_at && new Date(member.expires_at) < new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
              
              return (
                <div 
                  key={member.id} 
                  className="flex items-center justify-between p-4 rounded-lg border bg-card hover:bg-accent/50 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={profile?.avatar_url} />
                      <AvatarFallback>
                        {profile?.full_name?.charAt(0) || profile?.email?.charAt(0) || '?'}
                      </AvatarFallback>
                    </Avatar>
                    
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium">
                          {profile?.full_name || profile?.email || 'Unknown User'}
                        </span>
                        {member.status === 'pending' && (
                          <Badge variant="secondary">Pending</Badge>
                        )}
                        {member.status === 'suspended' && (
                          <Badge variant="destructive">Suspended</Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span>{profile?.email}</span>
                        {member.expires_at && (
                          <span className={`flex items-center gap-1 ${isExpiring ? 'text-orange-500' : ''}`}>
                            <Clock className="w-3 h-3" />
                            Expires {format(new Date(member.expires_at), 'MMM d, yyyy')}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <RoleBadge role={role} />
                    
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreVertical className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem 
                          onClick={() => handleRoleChange(member.id, 'retreat_manager')}
                          disabled={role === 'retreat_manager'}
                        >
                          Change to Manager
                        </DropdownMenuItem>
                        <DropdownMenuItem 
                          onClick={() => handleRoleChange(member.id, 'facilitator')}
                          disabled={role === 'facilitator'}
                        >
                          Change to Facilitator
                        </DropdownMenuItem>
                        <DropdownMenuItem 
                          onClick={() => handleRoleChange(member.id, 'onsite_staff')}
                          disabled={role === 'onsite_staff'}
                        >
                          Change to Staff
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        {member.status === 'active' && (
                          <DropdownMenuItem 
                            onClick={() => handleSuspend(member.id)}
                            className="text-orange-600"
                          >
                            Suspend Access
                          </DropdownMenuItem>
                        )}
                        <DropdownMenuItem 
                          onClick={() => handleRemove(member.id)}
                          className="text-destructive"
                        >
                          <Trash2 className="w-4 h-4 mr-2" />
                          Remove
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
