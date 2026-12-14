import { useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  User,
  Users,
  Calendar,
  DollarSign,
  Star,
  Settings,
  HelpCircle,
  BarChart3,
  MessageSquare,
  ChevronLeft,
  LogOut,
  Plus,
  Link2,
  Megaphone,
  Gift,
  Package,
  QrCode,
  BedDouble,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import logoImage from "@/assets/goiretreat-logo.png";
import anandaWellnessPhoto from "@/assets/partner-ananda-wellness-village.jpg";
import { useMyOrgMemberships } from "@/hooks/usePermissions";
import { PlatformRole } from "@/types/permissions";
import { LucideIcon } from "lucide-react";

// Define role-based access for navigation items
const ROLE_NAV_ACCESS: Record<PlatformRole, {
  main: string[];
  analytics: string[];
  canAddRetreat: boolean;
}> = {
  account_owner: {
    main: ["Dashboard", "Profile", "Mini Site", "Team", "Retreats", "Packages"],
    analytics: ["Bookings", "Check-in", "Rooms", "Revenue", "Reviews", "Analytics", "Campaigns", "Rewards", "Messages"],
    canAddRetreat: true,
  },
  retreat_manager: {
    main: ["Dashboard", "Retreats", "Packages"],
    analytics: ["Bookings", "Check-in", "Rooms", "Messages"],
    canAddRetreat: false,
  },
  content_editor: {
    main: ["Dashboard", "Retreats", "Packages"],
    analytics: ["Reviews"],
    canAddRetreat: false,
  },
  finance_manager: {
    main: ["Dashboard"],
    analytics: ["Revenue", "Analytics", "Campaigns", "Rewards"],
    canAddRetreat: false,
  },
  facilitator: {
    main: ["Dashboard"],
    analytics: ["Messages"],
    canAddRetreat: false,
  },
  onsite_staff: {
    main: ["Dashboard"],
    analytics: ["Bookings", "Check-in", "Rooms", "Messages"],
    canAddRetreat: false,
  },
  guest: {
    main: [],
    analytics: [],
    canAddRetreat: false,
  },
  group_booker: {
    main: [],
    analytics: [],
    canAddRetreat: false,
  },
  platform_admin: {
    main: ["Dashboard", "Profile", "Team", "Retreats", "Packages"],
    analytics: ["Bookings", "Check-in", "Rooms", "Revenue", "Reviews", "Analytics", "Campaigns", "Rewards", "Messages"],
    canAddRetreat: true,
  },
  trust_safety_admin: {
    main: ["Dashboard", "Team"],
    analytics: ["Reviews", "Analytics", "Campaigns", "Rewards"],
    canAddRetreat: false,
  },
  support_agent: {
    main: ["Dashboard"],
    analytics: ["Bookings", "Check-in", "Rooms", "Messages", "Reviews"],
    canAddRetreat: false,
  },
  super_admin: {
    main: ["Dashboard", "Profile", "Team", "Retreats", "Packages"],
    analytics: ["Bookings", "Check-in", "Rooms", "Revenue", "Reviews", "Analytics", "Campaigns", "Rewards", "Messages"],
    canAddRetreat: true,
  },
};

interface NavItem {
  title: string;
  url: string;
  icon: LucideIcon;
  badge?: string;
}

const allMainItems: NavItem[] = [
  { title: "Dashboard", url: "/partner/dashboard", icon: LayoutDashboard },
  { title: "Profile", url: "/partner/profile", icon: User },
  { title: "Mini Site", url: "/partner/mini-site", icon: Link2 },
  { title: "Team", url: "/partner/team", icon: Users },
  { title: "Retreats", url: "/partner/retreats", icon: Calendar },
  { title: "Packages", url: "/partner/packages", icon: Package },
];

const allAnalyticsItems: NavItem[] = [
  { title: "Bookings", url: "/partner/bookings", icon: Calendar, badge: "2" },
  { title: "Check-in", url: "/partner/check-in", icon: QrCode },
  { title: "Rooms", url: "/partner/rooms", icon: BedDouble },
  { title: "Revenue", url: "/partner/revenue", icon: DollarSign },
  { title: "Reviews", url: "/partner/reviews", icon: Star, badge: "4" },
  { title: "Analytics", url: "/partner/analytics", icon: BarChart3 },
  { title: "Campaigns", url: "/partner/campaigns", icon: Megaphone },
  { title: "Rewards", url: "/partner/rewards", icon: Gift },
  { title: "Messages", url: "/partner/messages", icon: MessageSquare, badge: "5" },
];

const bottomItems: NavItem[] = [
  { title: "Settings", url: "/partner/settings", icon: Settings },
  { title: "Help Center", url: "/partner/help", icon: HelpCircle },
];

export function PartnerSidebar() {
  const { state, toggleSidebar } = useSidebar();
  const collapsed = state === "collapsed";
  const location = useLocation();

  // Marks the page as a partner page so text sizing follows the dashboard
  // style (see .partner-ui in index.css). Pop-ups render on <body>, so the
  // mark goes there.
  useEffect(() => {
    document.body.classList.add("partner-ui");
    return () => document.body.classList.remove("partner-ui");
  }, []);
  
  // Get user's organization membership to determine role
  const { data: memberships } = useMyOrgMemberships();
  
  // Get the user's role (default to account_owner for now, or first membership role)
  const userRole: PlatformRole = memberships?.[0]?.role || 'account_owner';
  const roleAccess = ROLE_NAV_ACCESS[userRole];
  
  // Filter navigation items based on role
  const mainItems = allMainItems.filter(item => roleAccess.main.includes(item.title));
  const analyticsItems = allAnalyticsItems.filter(item => roleAccess.analytics.includes(item.title));

  const isActive = (url: string) => location.pathname === url;

  // Get role display name
  const getRoleDisplayName = (role: PlatformRole) => {
    const roleNames: Record<PlatformRole, string> = {
      account_owner: "Account Owner",
      retreat_manager: "Retreat Manager",
      content_editor: "Content Editor",
      finance_manager: "Finance Manager",
      facilitator: "Facilitator",
      onsite_staff: "Onsite Staff",
      guest: "Guest",
      group_booker: "Group Booker",
      platform_admin: "Platform Admin",
      trust_safety_admin: "Trust & Safety",
      support_agent: "Support Agent",
      super_admin: "Super Admin",
    };
    return roleNames[role] || role;
  };

  return (
    <Sidebar 
      className={cn(
        "border-r-0 transition-all duration-300",
        collapsed ? "w-[72px]" : "w-[208px]"
      )}
      style={{
        background: "linear-gradient(180deg, hsl(var(--card)) 0%, hsl(var(--background)) 100%)",
      }}
    >
      <SidebarContent className="flex flex-col h-full">
        {/* Logo & Collapse Toggle */}
        <div className={cn(
          "flex items-center h-16 px-4 border-b border-border/50",
          collapsed ? "justify-center" : "justify-between"
        )}>
          {!collapsed && (
            <div className="flex items-center gap-3">
              <img src={logoImage} alt="GoiRetreat" className="h-8 w-auto" />
              <div className="flex flex-col">
                <span className="font-semibold text-sm text-foreground">Partner</span>
                <span className="text-[10px] text-muted-foreground uppercase tracking-wider">Dashboard</span>
              </div>
            </div>
          )}
          <Button 
            variant="ghost" 
            size="icon" 
            className="h-8 w-8 rounded-lg hover:bg-[#174D3A]/10"
            onClick={toggleSidebar}
          >
            <ChevronLeft className={cn(
              "h-4 w-4 transition-transform duration-300",
              collapsed && "rotate-180"
            )} />
          </Button>
        </div>

        {/* Profile Section */}
        {!collapsed && (
          <div className="p-4">
            <div className="flex items-center gap-3 p-3 rounded-xl bg-gradient-to-r from-[#174D3A]/10 via-[#174D3A]/5 to-transparent border border-[#174D3A]/10">
              <Avatar className="h-10 w-10 ring-2 ring-primary/20 ring-offset-2 ring-offset-background">
                <AvatarImage src={anandaWellnessPhoto} alt="Ananda Wellness Village" />
                <AvatarFallback className="bg-[#174D3A]/20 text-[#174D3A] font-semibold">AW</AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm truncate text-foreground">Ananda Wellness Village</p>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                  <p className="text-xs text-muted-foreground">{getRoleDisplayName(userRole)}</p>
                </div>
              </div>
              <Badge variant="secondary" className="bg-[#174D3A]/10 text-[#174D3A] text-[10px] font-medium">
                Pro
              </Badge>
            </div>
          </div>
        )}

        {/* Quick Action - Only for roles that can add retreats */}
        {!collapsed && roleAccess.canAddRetreat && (
          <div className="px-4 pb-2">
            <NavLink to="/partner/retreats">
              <Button className="w-full gap-2 bg-[#174D3A] hover:bg-[#123E2F]" size="sm">
                <Plus className="h-4 w-4" />
                Add New Retreat
              </Button>
            </NavLink>
          </div>
        )}

        <Separator className="mx-4 w-auto opacity-50" />

        {/* Main Navigation - Filtered by role */}
        {mainItems.length > 0 && (
          <SidebarGroup className="flex-1 px-2 py-3">
            {!collapsed && (
              <SidebarGroupLabel className="px-3 text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                Manage
              </SidebarGroupLabel>
            )}
            <SidebarGroupContent>
              <SidebarMenu className="space-y-1">
                {mainItems.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild>
                      <NavLink
                        to={item.url}
                        className={cn(
                          "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group relative",
                          isActive(item.url)
                            ? "bg-[#174D3A] text-white"
                            : "text-muted-foreground hover:text-foreground hover:bg-accent"
                        )}
                      >
                        <item.icon className={cn(
                          "h-[18px] w-[18px] flex-shrink-0",
                          isActive(item.url) ? "text-white" : "text-muted-foreground group-hover:text-foreground"
                        )} />
                        {!collapsed && (
                          <span className="font-medium text-sm">{item.title}</span>
                        )}
                      </NavLink>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        )}

        {/* Analytics Navigation - Filtered by role */}
        {analyticsItems.length > 0 && (
          <SidebarGroup className="px-2 py-1">
            {!collapsed && (
              <SidebarGroupLabel className="px-3 text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                Analytics & Activity
              </SidebarGroupLabel>
            )}
            <SidebarGroupContent>
              <SidebarMenu className="space-y-1">
                {analyticsItems.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild>
                      <NavLink
                        to={item.url}
                        className={cn(
                          "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group",
                          isActive(item.url)
                            ? "bg-[#174D3A] text-white"
                            : "text-muted-foreground hover:text-foreground hover:bg-accent"
                        )}
                      >
                        <item.icon className={cn(
                          "h-[18px] w-[18px] flex-shrink-0",
                          isActive(item.url) ? "text-white" : "text-muted-foreground group-hover:text-foreground"
                        )} />
                        {!collapsed && (
                          <>
                            <span className="font-medium text-sm flex-1">{item.title}</span>
                            {item.badge && (
                              <Badge 
                                variant="secondary" 
                                className={cn(
                                  "text-[10px] h-5 min-w-[20px] justify-center",
                                  isActive(item.url) 
                                    ? "bg-white/20 text-white" 
                                    : "bg-[#174D3A]/10 text-[#174D3A]"
                                )}
                              >
                                {item.badge}
                              </Badge>
                            )}
                          </>
                        )}
                      </NavLink>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        )}

        <div className="mt-auto">
          <Separator className="mx-4 w-auto opacity-50" />
          
          {/* Bottom Items */}
          <SidebarGroup className="px-2 py-3">
            <SidebarGroupContent>
              <SidebarMenu className="space-y-1">
                {bottomItems.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild>
                      <NavLink
                        to={item.url}
                        className={cn(
                          "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group",
                          isActive(item.url)
                            ? "bg-[#174D3A] text-white"
                            : "text-muted-foreground hover:text-foreground hover:bg-accent"
                        )}
                      >
                        <item.icon className={cn(
                          "h-[18px] w-[18px] flex-shrink-0",
                          isActive(item.url) ? "text-white" : "text-muted-foreground group-hover:text-foreground"
                        )} />
                        {!collapsed && (
                          <span className="font-medium text-sm">{item.title}</span>
                        )}
                      </NavLink>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>

          {/* Logout */}
          {!collapsed && (
            <div className="px-4 pb-4">
              <Button 
                variant="ghost" 
                className="w-full justify-start gap-3 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-xl"
              >
                <LogOut className="h-[18px] w-[18px]" />
                <span className="font-medium text-sm">Sign Out</span>
              </Button>
            </div>
          )}
        </div>
      </SidebarContent>
    </Sidebar>
  );
}
