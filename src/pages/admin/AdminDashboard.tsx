import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  LayoutDashboard,
  Users, 
  Building2,
  Shield,
  Settings,
  BarChart3,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Clock,
  Search,
  Filter,
  MoreVertical,
  Eye,
  Edit,
  Ban,
  Trash2,
  Activity,
  TrendingUp,
  Bell,
  LogOut,
  ChevronLeft,
  Mountain,
  DollarSign,
} from "lucide-react";
import { ROLE_INFO, type PlatformRole } from "@/types/permissions";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import logoImage from "@/assets/goiretreat-logo.png";

// Sample data
const sampleUsers = [
  { id: "1", name: "John Smith", email: "john@wellness.com", role: "account_owner" as PlatformRole, organization: "Ananda Wellness", status: "active", created_at: "2024-01-15" },
  { id: "2", name: "Sarah Johnson", email: "sarah@retreat.com", role: "retreat_manager" as PlatformRole, organization: "Mountain Retreat", status: "active", created_at: "2024-02-10" },
  { id: "3", name: "Mike Chen", email: "mike@yoga.com", role: "facilitator" as PlatformRole, organization: "Yoga Haven", status: "active", created_at: "2024-03-05" },
  { id: "4", name: "Emma Wilson", email: "emma@spa.com", role: "content_editor" as PlatformRole, organization: "Spa Serenity", status: "pending", created_at: "2024-12-10" },
  { id: "5", name: "Alex Rivera", email: "alex@nature.com", role: "finance_manager" as PlatformRole, organization: "Nature Escape", status: "suspended", created_at: "2024-06-20" },
];

const sampleOrganizations = [
  { id: "1", name: "Ananda Wellness", owner: "John Smith", members: 5, retreats: 3, status: "approved", created_at: "2024-01-10" },
  { id: "2", name: "Mountain Retreat", owner: "Sarah Johnson", members: 3, retreats: 2, status: "approved", created_at: "2024-02-05" },
  { id: "3", name: "Yoga Haven", owner: "Lisa Park", members: 4, retreats: 5, status: "pending", created_at: "2024-11-20" },
  { id: "4", name: "Spa Serenity", owner: "Emma Wilson", members: 2, retreats: 1, status: "approved", created_at: "2024-03-15" },
];

const sampleAlerts = [
  { id: "1", type: "warning", message: "New organization pending approval: Yoga Haven", time: "2 hours ago" },
  { id: "2", type: "info", message: "User Sarah Johnson updated their role", time: "5 hours ago" },
  { id: "3", type: "error", message: "Failed login attempts detected for user alex@nature.com", time: "1 day ago" },
];

const adminNavItems = [
  { title: "Overview", url: "/admin", icon: LayoutDashboard },
  { title: "Users", url: "/admin/users", icon: Users },
  { title: "Organizations", url: "/admin/organizations", icon: Building2 },
  { title: "Roles & Permissions", url: "/admin/roles", icon: Shield },
  { title: "Retreats", url: "/admin/retreats", icon: Mountain },
  { title: "Analytics", url: "/admin/analytics", icon: BarChart3 },
  { title: "Settings", url: "/admin/settings", icon: Settings },
];

const AdminDashboard = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const location = useLocation();

  const isActive = (url: string) => location.pathname === url;

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
      case "approved":
        return <Badge className="bg-emerald-100 text-emerald-700 border-emerald-200"><CheckCircle className="h-3 w-3 mr-1" /> {status}</Badge>;
      case "pending":
        return <Badge className="bg-amber-100 text-amber-700 border-amber-200"><Clock className="h-3 w-3 mr-1" /> Pending</Badge>;
      case "suspended":
        return <Badge className="bg-rose-100 text-rose-700 border-rose-200"><XCircle className="h-3 w-3 mr-1" /> Suspended</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getRoleBadge = (role: PlatformRole) => {
    const info = ROLE_INFO[role];
    if (!info) return <Badge variant="outline">{role}</Badge>;
    const colorMap: Record<string, string> = {
      Host: "bg-primary/10 text-primary border-primary/20",
      Guest: "bg-accent/10 text-accent border-accent/20",
      Platform: "bg-orange-100 text-orange-700 border-orange-200"
    };
    return <Badge className={colorMap[info.category]}>{info.label}</Badge>;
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
            <h1 className="text-xl font-bold text-foreground">Platform Overview</h1>
            <p className="text-sm text-muted-foreground">Manage users, organizations, and platform settings</p>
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
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0 }}>
              <Card className="bg-card border-border hover:border-primary/30 transition-colors hover-lift">
                <CardContent className="p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Total Users</p>
                      <p className="text-3xl font-bold text-foreground mt-1">1,248</p>
                      <p className="text-xs text-emerald-600 mt-2 flex items-center gap-1">
                        <TrendingUp className="h-3 w-3" /> +12% this month
                      </p>
                    </div>
                    <div className="p-3 rounded-xl bg-primary/10">
                      <Users className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
              <Card className="bg-card border-border hover:border-accent/30 transition-colors hover-lift">
                <CardContent className="p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Organizations</p>
                      <p className="text-3xl font-bold text-foreground mt-1">156</p>
                      <p className="text-xs text-emerald-600 mt-2 flex items-center gap-1">
                        <TrendingUp className="h-3 w-3" /> +8% this month
                      </p>
                    </div>
                    <div className="p-3 rounded-xl bg-accent/10">
                      <Building2 className="h-6 w-6 text-accent" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
              <Card className="bg-card border-border hover:border-emerald-500/30 transition-colors hover-lift">
                <CardContent className="p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Active Retreats</p>
                      <p className="text-3xl font-bold text-foreground mt-1">423</p>
                      <p className="text-xs text-emerald-600 mt-2 flex items-center gap-1">
                        <TrendingUp className="h-3 w-3" /> +15% this month
                      </p>
                    </div>
                    <div className="p-3 rounded-xl bg-emerald-100">
                      <Mountain className="h-6 w-6 text-emerald-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
              <Card className="bg-card border-border hover:border-amber-500/30 transition-colors hover-lift">
                <CardContent className="p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Revenue (MTD)</p>
                      <p className="text-3xl font-bold text-foreground mt-1">$48.5K</p>
                      <p className="text-xs text-emerald-600 mt-2 flex items-center gap-1">
                        <TrendingUp className="h-3 w-3" /> +23% this month
                      </p>
                    </div>
                    <div className="p-3 rounded-xl bg-amber-100">
                      <DollarSign className="h-6 w-6 text-amber-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Alerts */}
          <Card className="bg-card border-border">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-foreground text-base flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-amber-500" />
                  Recent Alerts
                </CardTitle>
                <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                  View All
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {sampleAlerts.map((alert) => (
                  <div key={alert.id} className={cn(
                    "flex items-start gap-3 p-3 rounded-lg",
                    alert.type === "warning" && "bg-amber-50 border border-amber-200",
                    alert.type === "info" && "bg-primary/5 border border-primary/20",
                    alert.type === "error" && "bg-rose-50 border border-rose-200"
                  )}>
                    {alert.type === "warning" && <AlertTriangle className="h-4 w-4 text-amber-600 mt-0.5" />}
                    {alert.type === "info" && <Activity className="h-4 w-4 text-primary mt-0.5" />}
                    {alert.type === "error" && <XCircle className="h-4 w-4 text-rose-600 mt-0.5" />}
                    <div className="flex-1">
                      <p className="text-sm text-foreground">{alert.message}</p>
                      <p className="text-xs text-muted-foreground mt-1">{alert.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Main Tabs */}
          <Tabs defaultValue="users" className="space-y-4">
            <TabsList className="bg-muted/50 border border-border">
              <TabsTrigger value="users" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                <Users className="h-4 w-4 mr-2" /> Users
              </TabsTrigger>
              <TabsTrigger value="organizations" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                <Building2 className="h-4 w-4 mr-2" /> Organizations
              </TabsTrigger>
              <TabsTrigger value="roles" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                <Shield className="h-4 w-4 mr-2" /> Roles
              </TabsTrigger>
            </TabsList>

            {/* Users Tab */}
            <TabsContent value="users">
              <Card className="bg-card border-border">
                <CardHeader className="pb-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="relative flex-1 max-w-sm">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Search users..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-9 bg-background border-border"
                      />
                    </div>
                    <div className="flex items-center gap-2">
                      <Select>
                        <SelectTrigger className="w-[140px] bg-background border-border">
                          <Filter className="h-4 w-4 mr-2" />
                          <SelectValue placeholder="Role" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Roles</SelectItem>
                          {Object.entries(ROLE_INFO).map(([role, info]) => (
                            <SelectItem key={role} value={role}>{info.label}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <Select>
                        <SelectTrigger className="w-[130px] bg-background border-border">
                          <SelectValue placeholder="Status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Status</SelectItem>
                          <SelectItem value="active">Active</SelectItem>
                          <SelectItem value="pending">Pending</SelectItem>
                          <SelectItem value="suspended">Suspended</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-0">
                  <Table>
                    <TableHeader>
                      <TableRow className="border-border hover:bg-muted/50">
                        <TableHead className="text-muted-foreground">User</TableHead>
                        <TableHead className="text-muted-foreground">Organization</TableHead>
                        <TableHead className="text-muted-foreground">Role</TableHead>
                        <TableHead className="text-muted-foreground">Status</TableHead>
                        <TableHead className="text-muted-foreground">Joined</TableHead>
                        <TableHead className="text-right text-muted-foreground">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {sampleUsers.map((user) => (
                        <TableRow key={user.id} className="border-border hover:bg-muted/30">
                          <TableCell>
                            <div className="flex items-center gap-3">
                              <Avatar className="h-8 w-8 ring-2 ring-border">
                                <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`} />
                                <AvatarFallback className="bg-primary/10 text-primary text-xs">
                                  {user.name.split(' ').map(n => n[0]).join('')}
                                </AvatarFallback>
                              </Avatar>
                              <div>
                                <p className="font-medium text-sm text-foreground">{user.name}</p>
                                <p className="text-xs text-muted-foreground">{user.email}</p>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell className="text-muted-foreground text-sm">{user.organization}</TableCell>
                          <TableCell>{getRoleBadge(user.role)}</TableCell>
                          <TableCell>{getStatusBadge(user.status)}</TableCell>
                          <TableCell className="text-muted-foreground text-sm">{format(new Date(user.created_at), "MMM d, yyyy")}</TableCell>
                          <TableCell className="text-right">
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon" className="h-8 w-8">
                                  <MoreVertical className="h-4 w-4 text-muted-foreground" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end" className="w-48">
                                <DropdownMenuItem><Eye className="h-4 w-4 mr-2" /> View Details</DropdownMenuItem>
                                <DropdownMenuItem><Edit className="h-4 w-4 mr-2" /> Edit User</DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem><Ban className="h-4 w-4 mr-2" /> Suspend</DropdownMenuItem>
                                <DropdownMenuItem className="text-destructive"><Trash2 className="h-4 w-4 mr-2" /> Delete</DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Organizations Tab */}
            <TabsContent value="organizations">
              <Card className="bg-card border-border">
                <CardHeader className="pb-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="relative flex-1 max-w-sm">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Search organizations..."
                        className="pl-9 bg-background border-border"
                      />
                    </div>
                    <Select>
                      <SelectTrigger className="w-[130px] bg-background border-border">
                        <SelectValue placeholder="Status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Status</SelectItem>
                        <SelectItem value="approved">Approved</SelectItem>
                        <SelectItem value="pending">Pending</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardHeader>
                <CardContent className="p-0">
                  <Table>
                    <TableHeader>
                      <TableRow className="border-border hover:bg-muted/50">
                        <TableHead className="text-muted-foreground">Organization</TableHead>
                        <TableHead className="text-muted-foreground">Owner</TableHead>
                        <TableHead className="text-muted-foreground">Members</TableHead>
                        <TableHead className="text-muted-foreground">Retreats</TableHead>
                        <TableHead className="text-muted-foreground">Status</TableHead>
                        <TableHead className="text-muted-foreground">Created</TableHead>
                        <TableHead className="text-right text-muted-foreground">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {sampleOrganizations.map((org) => (
                        <TableRow key={org.id} className="border-border hover:bg-muted/30">
                          <TableCell>
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                                <Building2 className="h-4 w-4 text-primary" />
                              </div>
                              <span className="font-medium text-sm text-foreground">{org.name}</span>
                            </div>
                          </TableCell>
                          <TableCell className="text-muted-foreground text-sm">{org.owner}</TableCell>
                          <TableCell className="text-muted-foreground text-sm">{org.members}</TableCell>
                          <TableCell className="text-muted-foreground text-sm">{org.retreats}</TableCell>
                          <TableCell>{getStatusBadge(org.status)}</TableCell>
                          <TableCell className="text-muted-foreground text-sm">{format(new Date(org.created_at), "MMM d, yyyy")}</TableCell>
                          <TableCell className="text-right">
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon" className="h-8 w-8">
                                  <MoreVertical className="h-4 w-4 text-muted-foreground" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end" className="w-48">
                                <DropdownMenuItem><Eye className="h-4 w-4 mr-2" /> View Details</DropdownMenuItem>
                                <DropdownMenuItem><Edit className="h-4 w-4 mr-2" /> Edit</DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem><CheckCircle className="h-4 w-4 mr-2" /> Approve</DropdownMenuItem>
                                <DropdownMenuItem className="text-destructive"><Trash2 className="h-4 w-4 mr-2" /> Delete</DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Roles Tab */}
            <TabsContent value="roles">
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-foreground">Platform Roles</CardTitle>
                  <CardDescription>Manage role definitions and permissions</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {Object.entries(ROLE_INFO).map(([role, info]) => (
                      <Card key={role} className="bg-muted/30 border-border hover:border-primary/20 transition-colors">
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between">
                            <div className="flex items-center gap-3">
                              <div className={cn(
                                "p-2 rounded-lg",
                                info.category === "Host" && "bg-primary/10",
                                info.category === "Guest" && "bg-accent/10",
                                info.category === "Platform" && "bg-orange-100"
                              )}>
                                <Shield className={cn(
                                  "h-4 w-4",
                                  info.category === "Host" && "text-primary",
                                  info.category === "Guest" && "text-accent",
                                  info.category === "Platform" && "text-orange-600"
                                )} />
                              </div>
                              <div>
                                <h4 className="font-medium text-sm text-foreground">{info.label}</h4>
                                <p className="text-xs text-muted-foreground">{info.category}</p>
                              </div>
                            </div>
                            <Button variant="ghost" size="icon" className="h-7 w-7">
                              <Edit className="h-3.5 w-3.5 text-muted-foreground" />
                            </Button>
                          </div>
                          <p className="text-xs text-muted-foreground mt-3 line-clamp-2">{info.description}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
