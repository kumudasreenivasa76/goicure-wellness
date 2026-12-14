import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  LayoutDashboard,
  Users, 
  Building2,
  Shield,
  Settings,
  BarChart3,
  LogOut,
  ChevronLeft,
  Mountain,
  Bell,
  CheckCircle,
  XCircle,
} from "lucide-react";
import { ROLE_INFO, PERMISSION_GROUPS, type PlatformRole, type PermissionName } from "@/types/permissions";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import logoImage from "@/assets/goiretreat-logo.png";

const adminNavItems = [
  { title: "Overview", url: "/admin", icon: LayoutDashboard },
  { title: "Users", url: "/admin/users", icon: Users },
  { title: "Organizations", url: "/admin/organizations", icon: Building2 },
  { title: "Roles & Permissions", url: "/admin/roles", icon: Shield },
  { title: "Retreats", url: "/admin/retreats", icon: Mountain },
  { title: "Analytics", url: "/admin/analytics", icon: BarChart3 },
  { title: "Settings", url: "/admin/settings", icon: Settings },
];

// Define which roles have which permissions
const rolePermissions: Record<PlatformRole, PermissionName[]> = {
  account_owner: [
    'create_listing', 'edit_listing', 'delete_listing', 'publish_listing', 'upload_media', 'edit_seo', 
    'manage_rooms', 'manage_schedule', 'manage_addons', 'set_policies',
    'view_bookings', 'manage_availability', 'accept_bookings', 'issue_refunds', 'manage_guests', 'checkin_checkout',
    'view_revenue', 'manage_payouts', 'view_commissions', 'download_invoices', 'export_data',
    'invite_members', 'remove_members', 'assign_roles', 'transfer_ownership', 'view_activity_logs',
    'message_guests', 'respond_reviews', 'group_messaging',
    'upload_documents', 'manage_waivers', 'review_incidents'
  ],
  retreat_manager: [
    'edit_listing', 'upload_media', 'manage_rooms', 'manage_schedule', 'manage_addons',
    'view_bookings', 'manage_availability', 'accept_bookings', 'manage_guests', 'checkin_checkout',
    'view_revenue',
    'message_guests', 'respond_reviews',
    'upload_documents', 'manage_waivers'
  ],
  content_editor: [
    'edit_listing', 'upload_media', 'edit_seo', 'manage_schedule', 'manage_addons',
    'respond_reviews'
  ],
  finance_manager: [
    'view_bookings', 'issue_refunds',
    'view_revenue', 'manage_payouts', 'view_commissions', 'download_invoices', 'export_data'
  ],
  facilitator: [
    'view_bookings', 'manage_guests',
    'message_guests'
  ],
  onsite_staff: [
    'view_bookings', 'manage_guests', 'checkin_checkout',
    'message_guests'
  ],
  guest: [],
  group_booker: ['view_bookings'],
  platform_admin: [
    'approve_listings', 'moderate_reviews', 'manage_disputes', 'view_all_analytics', 'override_pricing', 'manage_badges'
  ],
  trust_safety_admin: [
    'review_incidents', 'flag_risks', 'suspend_listings', 'audit_logs'
  ],
  support_agent: [
    'view_bookings', 'message_guests', 'manage_disputes'
  ],
  super_admin: [
    'create_listing', 'edit_listing', 'delete_listing', 'publish_listing', 'upload_media', 'edit_seo', 
    'manage_rooms', 'manage_schedule', 'manage_addons', 'set_policies',
    'view_bookings', 'manage_availability', 'accept_bookings', 'issue_refunds', 'manage_guests', 'checkin_checkout',
    'view_revenue', 'manage_payouts', 'view_commissions', 'download_invoices', 'export_data',
    'invite_members', 'remove_members', 'assign_roles', 'transfer_ownership', 'view_activity_logs',
    'message_guests', 'respond_reviews', 'group_messaging',
    'upload_documents', 'manage_waivers', 'review_incidents', 'flag_risks', 'suspend_listings',
    'approve_listings', 'moderate_reviews', 'manage_disputes', 'view_all_analytics', 'override_pricing', 'manage_badges',
    'system_settings', 'audit_logs'
  ]
};

const AdminRoles = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [selectedRole, setSelectedRole] = useState<PlatformRole>("account_owner");
  const location = useLocation();

  const isActive = (url: string) => location.pathname === url;

  const hasPermission = (role: PlatformRole, permission: PermissionName) => {
    return rolePermissions[role]?.includes(permission);
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Host": return "bg-primary/10 text-primary border-primary/20";
      case "Guest": return "bg-emerald-100 text-emerald-700 border-emerald-200";
      case "Platform": return "bg-amber-100 text-amber-700 border-amber-200";
      default: return "bg-muted text-muted-foreground border-border";
    }
  };

  return (
    <div className="min-h-screen flex bg-background">
      {/* Sidebar */}
      <aside className={cn(
        "fixed left-0 top-0 h-full border-r border-border bg-card transition-all duration-300 z-50 shadow-sm",
        sidebarCollapsed ? "w-[72px]" : "w-[260px]"
      )}>
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className={cn(
            "flex items-center h-16 px-4 border-b border-border",
            sidebarCollapsed ? "justify-center" : "justify-between"
          )}>
            {!sidebarCollapsed && (
              <div className="flex items-center gap-3">
                <img src={logoImage} alt="GoiRetreat" className="h-8 w-auto" />
                <div className="flex flex-col">
                  <span className="font-semibold text-sm text-foreground">Admin</span>
                  <span className="text-[10px] text-muted-foreground uppercase tracking-wider">Dashboard</span>
                </div>
              </div>
            )}
            <Button 
              variant="ghost" 
              size="icon" 
              className="h-8 w-8 text-muted-foreground hover:text-foreground hover:bg-muted"
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            >
              <ChevronLeft className={cn("h-4 w-4 transition-transform", sidebarCollapsed && "rotate-180")} />
            </Button>
          </div>

          {/* Nav Items */}
          <ScrollArea className="flex-1 py-4">
            <nav className="px-2 space-y-1">
              {adminNavItems.map((item) => (
                <NavLink
                  key={item.url}
                  to={item.url}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all group",
                    isActive(item.url)
                      ? "bg-primary/10 text-primary border border-primary/20"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  )}
                >
                  <item.icon className={cn("h-5 w-5 flex-shrink-0", isActive(item.url) && "text-primary")} />
                  {!sidebarCollapsed && <span className="font-medium text-sm">{item.title}</span>}
                </NavLink>
              ))}
            </nav>
          </ScrollArea>

          {/* Bottom */}
          <div className="p-4 border-t border-border">
            {!sidebarCollapsed && (
              <div className="flex items-center gap-3 p-3 rounded-xl bg-muted/50">
                <Avatar className="h-9 w-9 ring-2 ring-primary/20">
                  <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=admin" />
                  <AvatarFallback className="bg-primary/20 text-primary">SA</AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm text-foreground truncate">Super Admin</p>
                  <p className="text-xs text-muted-foreground">admin@goiretreat.com</p>
                </div>
              </div>
            )}
            <Button 
              variant="ghost" 
              className={cn(
                "w-full justify-start gap-3 text-muted-foreground hover:text-destructive hover:bg-destructive/10 mt-2",
                sidebarCollapsed && "justify-center px-0"
              )}
            >
              <LogOut className="h-4 w-4" />
              {!sidebarCollapsed && <span>Sign Out</span>}
            </Button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className={cn(
        "flex-1 transition-all duration-300",
        sidebarCollapsed ? "ml-[72px]" : "ml-[260px]"
      )}>
        {/* Header */}
        <header className="sticky top-0 z-40 h-16 border-b border-border bg-card/80 backdrop-blur-xl flex items-center justify-between px-6">
          <div>
            <h1 className="text-xl font-bold text-foreground">Roles & Permissions</h1>
            <p className="text-sm text-muted-foreground">Manage platform roles and access controls</p>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground relative">
              <Bell className="h-5 w-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full animate-pulse" />
            </Button>
            <Avatar className="h-9 w-9 ring-2 ring-border">
              <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=admin" />
              <AvatarFallback>SA</AvatarFallback>
            </Avatar>
          </div>
        </header>

        <div className="p-6 space-y-6">
          {/* Role Categories */}
          <Tabs defaultValue="host" className="space-y-6">
            <TabsList className="bg-muted/50 border border-border">
              <TabsTrigger value="host" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                Host Roles
              </TabsTrigger>
              <TabsTrigger value="guest" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                Guest Roles
              </TabsTrigger>
              <TabsTrigger value="platform" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                Platform Roles
              </TabsTrigger>
            </TabsList>

            {/* Host Roles */}
            <TabsContent value="host" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {Object.entries(ROLE_INFO)
                  .filter(([_, info]) => info.category === "Host")
                  .map(([role, info], index) => (
                    <motion.div
                      key={role}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Card 
                        className={cn(
                          "cursor-pointer transition-all hover:border-primary/50",
                          selectedRole === role && "border-primary ring-2 ring-primary/20"
                        )}
                        onClick={() => setSelectedRole(role as PlatformRole)}
                      >
                        <CardHeader className="pb-2">
                          <div className="flex items-center justify-between">
                            <CardTitle className="text-base text-foreground">{info.label}</CardTitle>
                            <Badge className={getCategoryColor(info.category)}>{info.category}</Badge>
                          </div>
                          <CardDescription className="text-muted-foreground">{info.description}</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm text-muted-foreground">
                            {rolePermissions[role as PlatformRole]?.length || 0} permissions
                          </p>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
              </div>
            </TabsContent>

            {/* Guest Roles */}
            <TabsContent value="guest" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {Object.entries(ROLE_INFO)
                  .filter(([_, info]) => info.category === "Guest")
                  .map(([role, info], index) => (
                    <motion.div
                      key={role}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Card 
                        className={cn(
                          "cursor-pointer transition-all hover:border-primary/50",
                          selectedRole === role && "border-primary ring-2 ring-primary/20"
                        )}
                        onClick={() => setSelectedRole(role as PlatformRole)}
                      >
                        <CardHeader className="pb-2">
                          <div className="flex items-center justify-between">
                            <CardTitle className="text-base text-foreground">{info.label}</CardTitle>
                            <Badge className={getCategoryColor(info.category)}>{info.category}</Badge>
                          </div>
                          <CardDescription className="text-muted-foreground">{info.description}</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm text-muted-foreground">
                            {rolePermissions[role as PlatformRole]?.length || 0} permissions
                          </p>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
              </div>
            </TabsContent>

            {/* Platform Roles */}
            <TabsContent value="platform" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {Object.entries(ROLE_INFO)
                  .filter(([_, info]) => info.category === "Platform")
                  .map(([role, info], index) => (
                    <motion.div
                      key={role}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Card 
                        className={cn(
                          "cursor-pointer transition-all hover:border-primary/50",
                          selectedRole === role && "border-primary ring-2 ring-primary/20"
                        )}
                        onClick={() => setSelectedRole(role as PlatformRole)}
                      >
                        <CardHeader className="pb-2">
                          <div className="flex items-center justify-between">
                            <CardTitle className="text-base text-foreground">{info.label}</CardTitle>
                            <Badge className={getCategoryColor(info.category)}>{info.category}</Badge>
                          </div>
                          <CardDescription className="text-muted-foreground">{info.description}</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm text-muted-foreground">
                            {rolePermissions[role as PlatformRole]?.length || 0} permissions
                          </p>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
              </div>
            </TabsContent>
          </Tabs>

          {/* Permission Matrix for Selected Role */}
          <Card className="bg-card border-border">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-foreground flex items-center gap-2">
                    <Shield className="h-5 w-5 text-primary" />
                    {ROLE_INFO[selectedRole]?.label} Permissions
                  </CardTitle>
                  <CardDescription className="text-muted-foreground">
                    {ROLE_INFO[selectedRole]?.description}
                  </CardDescription>
                </div>
                <Badge className={getCategoryColor(ROLE_INFO[selectedRole]?.category || "")}>
                  {ROLE_INFO[selectedRole]?.category}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {Object.entries(PERMISSION_GROUPS).map(([groupKey, group]) => (
                  <div key={groupKey} className="space-y-3">
                    <h4 className="font-semibold text-sm text-foreground border-b border-border pb-2">
                      {group.label}
                    </h4>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                      {group.permissions.map((permission) => (
                        <div
                          key={permission}
                          className={cn(
                            "flex items-center gap-2 p-2 rounded-lg border text-sm",
                            hasPermission(selectedRole, permission as PermissionName)
                              ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                              : "bg-muted/30 border-border text-muted-foreground"
                          )}
                        >
                          {hasPermission(selectedRole, permission as PermissionName) ? (
                            <CheckCircle className="h-4 w-4 text-emerald-600 flex-shrink-0" />
                          ) : (
                            <XCircle className="h-4 w-4 text-muted-foreground/50 flex-shrink-0" />
                          )}
                          <span className="truncate capitalize">
                            {permission.replace(/_/g, ' ')}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default AdminRoles;
