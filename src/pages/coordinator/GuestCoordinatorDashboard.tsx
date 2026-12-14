import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { 
  Home, Users, Plane, MessageSquare, Heart, AlertTriangle,
  CheckSquare, Sparkles, BarChart3, Settings, ChevronRight,
  Bell, Search, Menu, X, LogOut, TrendingUp, RefreshCw, 
  MapPin, Clock, Activity, ChevronLeft, Globe, Stethoscope,
  Shield, Zap, FileText, UserCheck, AlertCircle, ArrowUpRight, ArrowDownRight
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

// Import real images for avatars
import testimonialSarah from "@/assets/testimonial-sarah.jpg";
import testimonialMichael from "@/assets/testimonial-michael.jpg";
import testimonialEmma from "@/assets/testimonial-emma.jpg";
import testimonialDavid from "@/assets/testimonial-david.jpg";

// Components
import { GuestJourneysHub } from '@/components/coordinator/guest/GuestJourneysHub';
import { TravelDocuments } from '@/components/coordinator/guest/TravelDocuments';
import { WellbeingCheckins } from '@/components/coordinator/guest/WellbeingCheckins';
import { IncidentsSafety } from '@/components/coordinator/guest/IncidentsSafety';
import { TasksFollowups } from '@/components/coordinator/guest/TasksFollowups';
import { AICareAssistant } from '@/components/coordinator/guest/AICareAssistant';
import { CoordinatorMessages } from '@/components/coordinator/shared/CoordinatorMessages';
import { VisaChecker } from '@/components/coordinator/guest/VisaChecker';

const navItems = [
  { id: 'home', label: 'Overview', icon: Home },
  { id: 'journeys', label: 'Patient Journeys', icon: Users },
  { id: 'travel', label: 'Travel Docs', icon: Plane },
  { id: 'visa', label: 'Visa Status', icon: Globe },
  { id: 'messages', label: 'Messages', icon: MessageSquare, badge: 8 },
  { id: 'wellbeing', label: 'Vitals & Wellbeing', icon: Heart },
  { id: 'incidents', label: 'Incidents', icon: AlertTriangle, badge: 2 },
  { id: 'tasks', label: 'Tasks', icon: CheckSquare, badge: 5 },
];

const secondaryNavItems = [
  { id: 'ai', label: 'AI Assistant', icon: Sparkles },
  { id: 'reports', label: 'Analytics', icon: BarChart3 },
  { id: 'settings', label: 'Settings', icon: Settings },
];

const statusCards = [
  { label: 'Active Patients', value: 42, change: '+5', trend: 'up', icon: UserCheck, targetSection: 'journeys' },
  { label: 'Arrivals Today', value: 12, change: '+3', trend: 'up', icon: Plane, targetSection: 'travel' },
  { label: 'Critical Alerts', value: 3, change: '-1', trend: 'down', icon: AlertCircle, targetSection: 'incidents' },
  { label: 'Pending Tasks', value: 5, change: '0', trend: 'neutral', icon: FileText, targetSection: 'tasks' },
];

const journeyStages = [
  { id: 'intake', label: 'Intake', count: 15, color: 'bg-slate-500' },
  { id: 'admitted', label: 'Admitted', count: 28, color: 'bg-blue-500' },
  { id: 'treatment', label: 'Treatment', count: 18, color: 'bg-cyan-500' },
  { id: 'active', label: 'Active Care', count: 8, color: 'bg-teal-500' },
  { id: 'recovery', label: 'Recovery', count: 12, color: 'bg-emerald-500' },
  { id: 'discharge', label: 'Discharge', count: 6, color: 'bg-green-500' },
];

const criticalAlerts = [
  { 
    id: '1', 
    priority: 'critical',
    message: '3 patients flagged for elevated anxiety markers',
    time: '12 min ago',
    action: 'Review',
    targetSection: 'wellbeing'
  },
  { 
    id: '2', 
    priority: 'warning',
    message: '2 visa documents require immediate attention',
    time: '45 min ago',
    action: 'Process',
    targetSection: 'travel'
  },
  { 
    id: '3', 
    priority: 'info',
    message: 'Weather advisory: Possible delays for Bali arrivals',
    time: '1 hr ago',
    action: 'View',
    targetSection: 'incidents'
  },
];

const recentPatients = [
  { id: '1', name: 'Sarah Mitchell', status: 'in-transit', risk: 'moderate', retreat: 'Bali Wellness Center', eta: 'ETA: 4hrs', avatar: testimonialSarah, initials: 'SM', vitals: 'stable' },
  { id: '2', name: 'Michael Chen', status: 'active-care', risk: 'low', retreat: 'Kerala Medical', eta: 'Day 3', avatar: testimonialMichael, initials: 'MC', vitals: 'normal' },
  { id: '3', name: 'Emma Wilson', status: 'pre-arrival', risk: 'low', retreat: 'Costa Rica Clinic', eta: 'Jan 20', avatar: testimonialEmma, initials: 'EW', vitals: 'pending' },
  { id: '4', name: 'David Park', status: 'admitted', risk: 'low', retreat: 'Swiss Medical', eta: 'Feb 5', avatar: testimonialDavid, initials: 'DP', vitals: 'normal' },
];

const vitalMetrics = [
  { label: 'Patient Satisfaction', value: '98.2%', change: '+1.2%', trend: 'up', icon: Heart },
  { label: 'Avg Response Time', value: '< 8 min', change: '-2 min', trend: 'up', icon: Clock },
  { label: 'Incident Resolution', value: '94%', change: '+3%', trend: 'up', icon: Shield },
  { label: 'Care Quality Score', value: '9.4/10', change: '+0.2', trend: 'up', icon: Stethoscope },
];

export default function GuestCoordinatorDashboard() {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState('home');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'high': return 'text-red-600 bg-red-50 border-red-200';
      case 'moderate': return 'text-amber-600 bg-amber-50 border-amber-200';
      case 'low': return 'text-emerald-600 bg-emerald-50 border-emerald-200';
      default: return 'text-slate-600 bg-slate-50 border-slate-200';
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'in-transit': return 'bg-blue-500/10 text-blue-700 border-blue-200';
      case 'active-care': return 'bg-emerald-500/10 text-emerald-700 border-emerald-200';
      case 'pre-arrival': return 'bg-slate-500/10 text-slate-700 border-slate-200';
      case 'admitted': return 'bg-cyan-500/10 text-cyan-700 border-cyan-200';
      default: return 'bg-slate-500/10 text-slate-700 border-slate-200';
    }
  };

  const getVitalsIndicator = (vitals: string) => {
    switch (vitals) {
      case 'normal': return 'bg-emerald-500';
      case 'stable': return 'bg-blue-500';
      case 'attention': return 'bg-amber-500';
      case 'critical': return 'bg-red-500';
      default: return 'bg-slate-400';
    }
  };

  const getPriorityStyles = (priority: string) => {
    switch (priority) {
      case 'critical': return 'border-l-red-500 bg-red-50/50';
      case 'warning': return 'border-l-amber-500 bg-amber-50/50';
      case 'info': return 'border-l-blue-500 bg-blue-50/50';
      default: return 'border-l-slate-300 bg-slate-50/50';
    }
  };

  const renderContent = () => {
    switch (activeSection) {
      case 'home':
        return (
          <div className="space-y-6">
            {/* Clinical Header */}
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-xl font-semibold text-slate-900 tracking-tight">Patient Care Dashboard</h1>
                <p className="text-sm text-slate-500 mt-0.5">Real-time monitoring • Last updated: 2 min ago</p>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" className="h-8 text-xs gap-1.5 border-slate-200">
                  <RefreshCw className="h-3.5 w-3.5" />
                  Refresh
                </Button>
                <Button size="sm" className="h-8 text-xs gap-1.5 bg-blue-600 hover:bg-blue-700">
                  <Zap className="h-3.5 w-3.5" />
                  Quick Actions
                </Button>
              </div>
            </div>

            {/* Status Cards - Clinical Style */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {statusCards.map((card, i) => (
                <motion.div
                  key={card.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Card 
                    className="border border-slate-200 bg-white shadow-sm hover:shadow-md transition-all cursor-pointer group"
                    onClick={() => setActiveSection(card.targetSection)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="p-2 rounded-lg bg-slate-100 group-hover:bg-blue-50 transition-colors">
                          <card.icon className="h-4 w-4 text-slate-600 group-hover:text-blue-600 transition-colors" />
                        </div>
                        {card.change !== '0' && (
                          <div className={cn(
                            "flex items-center gap-0.5 text-xs font-medium",
                            card.trend === 'up' ? "text-emerald-600" : card.trend === 'down' ? "text-rose-600" : "text-slate-500"
                          )}>
                            {card.trend === 'up' ? <ArrowUpRight className="h-3 w-3" /> : 
                             card.trend === 'down' ? <ArrowDownRight className="h-3 w-3" /> : null}
                            {card.change}
                          </div>
                        )}
                      </div>
                      <p className="text-2xl font-bold text-slate-900 tabular-nums">{card.value}</p>
                      <p className="text-xs text-slate-500 mt-1 font-medium">{card.label}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Patient Pipeline - Clinical Flow */}
            <Card className="border border-slate-200 bg-white shadow-sm">
              <CardContent className="p-5">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-lg bg-blue-50">
                      <Activity className="h-4 w-4 text-blue-600" />
                    </div>
                    <div>
                      <h2 className="text-sm font-semibold text-slate-900">Patient Pipeline</h2>
                      <p className="text-xs text-slate-500">87 active patients across all stages</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" className="text-xs text-blue-600 hover:text-blue-700 hover:bg-blue-50" onClick={() => setActiveSection('journeys')}>
                    View Details <ChevronRight className="h-3.5 w-3.5 ml-1" />
                  </Button>
                </div>
                
                {/* Pipeline Visualization */}
                <div className="relative">
                  <div className="flex items-center gap-1">
                    {journeyStages.map((stage, i) => (
                      <div key={stage.id} className="flex-1 relative group">
                        <button
                          className={cn(
                            "w-full py-4 px-3 rounded-lg transition-all duration-200",
                            stage.color,
                            "hover:scale-[1.02] hover:shadow-md"
                          )}
                          onClick={() => toast.info(`Viewing ${stage.count} patients in ${stage.label}...`)}
                        >
                          <span className="text-2xl font-bold text-white block">{stage.count}</span>
                          <span className="text-[10px] font-medium text-white/90 uppercase tracking-wide">{stage.label}</span>
                        </button>
                        {i < journeyStages.length - 1 && (
                          <div className="absolute -right-1 top-1/2 -translate-y-1/2 z-10">
                            <ChevronRight className="h-4 w-4 text-slate-300" />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Vital Metrics Row */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {vitalMetrics.map((metric, i) => (
                <motion.div
                  key={metric.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.05 }}
                >
                  <Card className="border border-slate-200 bg-gradient-to-br from-slate-50 to-white">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <metric.icon className="h-4 w-4 text-blue-600" />
                        <span className="text-xs font-medium text-slate-600">{metric.label}</span>
                      </div>
                      <div className="flex items-baseline gap-2">
                        <span className="text-lg font-bold text-slate-900">{metric.value}</span>
                        <span className={cn(
                          "text-xs font-medium flex items-center gap-0.5",
                          metric.trend === 'up' ? "text-emerald-600" : "text-slate-500"
                        )}>
                          {metric.trend === 'up' && <ArrowUpRight className="h-3 w-3" />}
                          {metric.change}
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Two Column Layout */}
            <div className="grid lg:grid-cols-5 gap-4">
              {/* Critical Alerts Panel */}
              <div className="lg:col-span-2">
                <Card className="border border-slate-200 bg-white shadow-sm h-full">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <div className="p-1.5 rounded-lg bg-red-50">
                          <AlertTriangle className="h-4 w-4 text-red-600" />
                        </div>
                        <h2 className="text-sm font-semibold text-slate-900">Critical Alerts</h2>
                      </div>
                      <Badge variant="outline" className="text-xs bg-red-50 text-red-700 border-red-200">
                        {criticalAlerts.length} Active
                      </Badge>
                    </div>
                    <div className="space-y-2">
                      {criticalAlerts.map((alert) => (
                        <div
                          key={alert.id}
                          className={cn(
                            "flex items-start gap-3 p-3 rounded-lg border-l-4 transition-all hover:shadow-sm",
                            getPriorityStyles(alert.priority)
                          )}
                        >
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-medium text-slate-900 leading-snug">{alert.message}</p>
                            <p className="text-[10px] text-slate-500 mt-1">{alert.time}</p>
                          </div>
                          <Button 
                            size="sm" 
                            variant="outline" 
                            className="flex-shrink-0 text-xs h-7 px-2.5 border-slate-200 hover:bg-blue-50 hover:text-blue-700 hover:border-blue-200"
                            onClick={() => setActiveSection(alert.targetSection)}
                          >
                            {alert.action}
                          </Button>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Patient Activity Panel */}
              <div className="lg:col-span-3">
                <Card className="border border-slate-200 bg-white shadow-sm h-full">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <div className="p-1.5 rounded-lg bg-emerald-50">
                          <Users className="h-4 w-4 text-emerald-600" />
                        </div>
                        <h2 className="text-sm font-semibold text-slate-900">Active Patients</h2>
                      </div>
                      <Button variant="ghost" size="sm" className="text-xs text-blue-600 hover:text-blue-700 hover:bg-blue-50" onClick={() => setActiveSection('journeys')}>
                        View All <ChevronRight className="h-3.5 w-3.5 ml-1" />
                      </Button>
                    </div>
                    
                    {/* Patient List - Clinical Table Style */}
                    <div className="space-y-1">
                      {/* Table Header */}
                      <div className="grid grid-cols-12 gap-2 px-3 py-2 bg-slate-50 rounded-lg text-[10px] font-semibold text-slate-500 uppercase tracking-wide">
                        <div className="col-span-4">Patient</div>
                        <div className="col-span-2">Status</div>
                        <div className="col-span-3">Facility</div>
                        <div className="col-span-2">Vitals</div>
                        <div className="col-span-1">ETA</div>
                      </div>
                      
                      {recentPatients.map((patient) => (
                        <div
                          key={patient.id}
                          className="grid grid-cols-12 gap-2 items-center px-3 py-2.5 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer group border border-transparent hover:border-slate-200"
                          onClick={() => toast.info(`Opening ${patient.name}'s chart...`)}
                        >
                          <div className="col-span-4 flex items-center gap-2.5">
                            <div className="relative">
                              <Avatar className="h-8 w-8 border-2 border-white shadow-sm">
                                <AvatarImage src={patient.avatar} className="object-cover" />
                                <AvatarFallback className="bg-blue-100 text-blue-700 text-xs font-semibold">
                                  {patient.initials}
                                </AvatarFallback>
                              </Avatar>
                              <div className={cn("absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-white", getVitalsIndicator(patient.vitals))} />
                            </div>
                            <div>
                              <p className="text-xs font-semibold text-slate-900">{patient.name}</p>
                              <Badge variant="outline" className={cn("text-[9px] font-normal px-1.5 py-0 mt-0.5", getRiskColor(patient.risk))}>
                                {patient.risk} risk
                              </Badge>
                            </div>
                          </div>
                          <div className="col-span-2">
                            <Badge variant="outline" className={cn("text-[10px] font-medium px-2 py-0.5", getStatusBadge(patient.status))}>
                              {patient.status.replace('-', ' ')}
                            </Badge>
                          </div>
                          <div className="col-span-3">
                            <div className="flex items-center gap-1">
                              <MapPin className="h-3 w-3 text-slate-400" />
                              <span className="text-xs text-slate-600 truncate">{patient.retreat}</span>
                            </div>
                          </div>
                          <div className="col-span-2">
                            <div className="flex items-center gap-1.5">
                              <div className={cn("w-1.5 h-1.5 rounded-full", getVitalsIndicator(patient.vitals))} />
                              <span className="text-xs text-slate-600 capitalize">{patient.vitals}</span>
                            </div>
                          </div>
                          <div className="col-span-1 text-right">
                            <span className="text-xs font-medium text-slate-700">{patient.eta}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        );

      case 'journeys':
        return <GuestJourneysHub />;
      case 'travel':
        return <TravelDocuments />;
      case 'visa':
        return <VisaChecker />;
      case 'messages':
        return <CoordinatorMessages type="guest" />;
      case 'wellbeing':
        return <WellbeingCheckins />;
      case 'incidents':
        return <IncidentsSafety />;
      case 'tasks':
        return <TasksFollowups />;
      case 'ai':
        return <AICareAssistant />;
      case 'reports':
        return (
          <div className="flex flex-col items-center justify-center py-16 bg-slate-50 rounded-xl border border-slate-200">
            <div className="p-4 rounded-2xl bg-white shadow-sm border border-slate-200 mb-4">
              <BarChart3 className="h-8 w-8 text-slate-400" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900">Analytics & Reports</h3>
            <p className="text-sm text-slate-500 mt-1">Advanced reporting coming soon...</p>
          </div>
        );
      case 'settings':
        return (
          <div className="flex flex-col items-center justify-center py-16 bg-slate-50 rounded-xl border border-slate-200">
            <div className="p-4 rounded-2xl bg-white shadow-sm border border-slate-200 mb-4">
              <Settings className="h-8 w-8 text-slate-400" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900">System Settings</h3>
            <p className="text-sm text-slate-500 mt-1">Configure your care coordinator preferences...</p>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex">
      {/* Sidebar - Clinical Design */}
      <aside 
        className={cn(
          "hidden lg:flex flex-col bg-white border-r border-slate-200 transition-all duration-300 fixed left-0 top-0 h-full z-50",
          sidebarCollapsed ? "w-16" : "w-60"
        )}
      >
        {/* Sidebar Header */}
        <div className={cn(
          "flex items-center h-14 border-b border-slate-200",
          sidebarCollapsed ? "justify-center px-2" : "px-4"
        )}>
          {!sidebarCollapsed && (
            <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => navigate('/wellness')}>
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center shadow-sm flex-shrink-0">
                <Stethoscope className="h-4 w-4 text-white" />
              </div>
              <div className="min-w-0">
                <h1 className="font-semibold text-sm text-slate-900 leading-tight">Care Portal</h1>
                <p className="text-[10px] text-slate-500 leading-tight">Patient Coordinator</p>
              </div>
            </div>
          )}
          {sidebarCollapsed && (
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center shadow-sm cursor-pointer" onClick={() => navigate('/wellness')}>
              <Stethoscope className="h-4 w-4 text-white" />
            </div>
          )}
        </div>

        {/* Main Navigation */}
        <nav className="flex-1 py-3 px-2 space-y-0.5 overflow-y-auto">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={cn(
                "w-full flex items-center gap-2.5 h-9 rounded-lg text-sm font-medium transition-all relative",
                activeSection === item.id 
                  ? "text-blue-700 bg-blue-50" 
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-100",
                sidebarCollapsed ? "justify-center px-2" : "px-3"
              )}
            >
              <item.icon className="h-4 w-4 flex-shrink-0" />
              {!sidebarCollapsed && (
                <>
                  <span className="flex-1 text-left text-xs">{item.label}</span>
                  {item.badge && (
                    <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-blue-600 text-white">
                      {item.badge}
                    </span>
                  )}
                </>
              )}
              {sidebarCollapsed && item.badge && (
                <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-blue-600 rounded-full" />
              )}
            </button>
          ))}
        </nav>

        {/* Secondary Navigation */}
        <div className="py-3 px-2 border-t border-slate-200 space-y-0.5">
          {secondaryNavItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={cn(
                "w-full flex items-center gap-2.5 h-9 rounded-lg text-sm font-medium transition-all",
                activeSection === item.id 
                  ? "text-blue-700 bg-blue-50" 
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-100",
                sidebarCollapsed ? "justify-center px-2" : "px-3"
              )}
            >
              <item.icon className="h-4 w-4 flex-shrink-0" />
              {!sidebarCollapsed && <span className="text-xs">{item.label}</span>}
            </button>
          ))}
        </div>

        {/* Collapse Toggle */}
        <div className="p-2 border-t border-slate-200">
          <Button
            variant="ghost"
            size="sm"
            className={cn("w-full h-8 text-xs text-slate-600 hover:text-slate-900 hover:bg-slate-100", sidebarCollapsed && "px-2")}
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          >
            {sidebarCollapsed ? (
              <ChevronRight className="h-4 w-4" />
            ) : (
              <>
                <ChevronLeft className="h-4 w-4 mr-1.5" />
                Collapse
              </>
            )}
          </Button>
        </div>
      </aside>

      {/* Mobile Header */}
      <header className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-white border-b border-slate-200 h-14">
        <div className="flex items-center justify-between h-full px-4">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </Button>
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center shadow-sm">
              <Stethoscope className="h-4 w-4 text-white" />
            </div>
            <span className="text-sm font-semibold text-slate-900">Care Portal</span>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="h-8 w-8 relative">
              <Bell className="h-4 w-4 text-slate-600" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
            </Button>
            <Avatar className="h-8 w-8 border-2 border-blue-100">
              <AvatarImage src={testimonialSarah} className="object-cover" />
              <AvatarFallback className="bg-blue-100 text-blue-700 text-xs">JD</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
          className="lg:hidden fixed inset-y-0 left-0 w-64 z-40 bg-white border-r border-slate-200 pt-14"
        >
          <nav className="py-3 px-2 space-y-0.5">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveSection(item.id);
                  setMobileMenuOpen(false);
                }}
                className={cn(
                  "w-full flex items-center gap-2.5 h-10 rounded-lg px-3 text-sm font-medium transition-all",
                  activeSection === item.id 
                    ? "text-blue-700 bg-blue-50" 
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                )}
              >
                <item.icon className="h-4 w-4" />
                <span className="flex-1 text-left text-xs">{item.label}</span>
                {item.badge && (
                  <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-blue-600 text-white">
                    {item.badge}
                  </span>
                )}
              </button>
            ))}
          </nav>
          <div className="py-3 px-2 border-t border-slate-200 space-y-0.5">
            {secondaryNavItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveSection(item.id);
                  setMobileMenuOpen(false);
                }}
                className={cn(
                  "w-full flex items-center gap-2.5 h-10 rounded-lg px-3 text-sm font-medium transition-all",
                  activeSection === item.id 
                    ? "text-blue-700 bg-blue-50" 
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                )}
              >
                <item.icon className="h-4 w-4" />
                <span className="text-xs">{item.label}</span>
              </button>
            ))}
          </div>
          <div className="p-2 border-t border-slate-200">
            <Button
              variant="ghost"
              size="sm"
              className="w-full h-9 text-xs text-slate-600 hover:text-slate-900"
              onClick={() => navigate('/')}
            >
              <LogOut className="h-4 w-4 mr-1.5" />
              Exit Dashboard
            </Button>
          </div>
        </motion.div>
      )}

      {/* Main Content */}
      <main className={cn(
        "flex-1 min-h-screen transition-all duration-300",
        sidebarCollapsed ? "lg:ml-16" : "lg:ml-60",
        "pt-14 lg:pt-0"
      )}>
        {/* Desktop Top Bar - Clinical Style */}
        <div className="hidden lg:flex items-center justify-between h-14 px-6 border-b border-slate-200 bg-white">
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input 
                placeholder="Search patients, records..." 
                className="pl-10 h-9 w-64 text-sm bg-slate-50 border-slate-200 focus:bg-white"
              />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" className="h-9 w-9 relative">
              <Bell className="h-4 w-4 text-slate-600" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
            </Button>
            <div className="h-6 w-px bg-slate-200" />
            <div className="flex items-center gap-2.5">
              <Avatar className="h-8 w-8 border-2 border-blue-100 cursor-pointer">
                <AvatarImage src={testimonialSarah} className="object-cover" />
                <AvatarFallback className="bg-blue-100 text-blue-700 text-xs">JD</AvatarFallback>
              </Avatar>
              <div className="hidden xl:block">
                <p className="text-xs font-semibold text-slate-900">Dr. Jane Doe</p>
                <p className="text-[10px] text-slate-500">Care Coordinator</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="h-8 text-xs text-slate-600 hover:text-slate-900"
              onClick={() => navigate('/')}
            >
              <LogOut className="h-4 w-4 mr-1.5" />
              Exit
            </Button>
          </div>
        </div>

        {/* Content Area */}
        <div className="p-6">
          {renderContent()}
        </div>
      </main>
    </div>
  );
}
