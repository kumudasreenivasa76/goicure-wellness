import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { 
  ClipboardList, Clock, CheckCircle, XCircle, AlertTriangle,
  ChevronRight, FileText, User, Building2, CreditCard, Image,
  MessageSquare, Send, Eye, MoreVertical, Calendar
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

interface OnboardingApplication {
  id: string;
  partnerName: string;
  type: string;
  location: string;
  submittedDate: string;
  status: 'pending_review' | 'in_progress' | 'needs_info' | 'approved' | 'rejected';
  progress: number;
  steps: {
    name: string;
    status: 'complete' | 'current' | 'pending' | 'issue';
  }[];
  assignedTo: string;
  priority: 'low' | 'normal' | 'high';
  notes: string;
}

const applications: OnboardingApplication[] = [
  { 
    id: '1', 
    partnerName: 'Sunrise Wellness Bali', 
    type: 'Retreat',
    location: 'Ubud, Indonesia',
    submittedDate: 'Jan 2, 2026',
    status: 'in_progress',
    progress: 65,
    steps: [
      { name: 'Organization Info', status: 'complete' },
      { name: 'Retreat Details', status: 'complete' },
      { name: 'Media & Branding', status: 'current' },
      { name: 'Booking & Payment', status: 'pending' },
      { name: 'Verification', status: 'pending' },
    ],
    assignedTo: 'Paul C.',
    priority: 'high',
    notes: 'Premium partner prospect - fast track requested'
  },
  { 
    id: '2', 
    partnerName: 'Mountain Healing Clinic', 
    type: 'Clinic',
    location: 'Boulder, USA',
    submittedDate: 'Dec 28, 2025',
    status: 'needs_info',
    progress: 40,
    steps: [
      { name: 'Organization Info', status: 'complete' },
      { name: 'Retreat Details', status: 'issue' },
      { name: 'Media & Branding', status: 'pending' },
      { name: 'Booking & Payment', status: 'pending' },
      { name: 'Verification', status: 'pending' },
    ],
    assignedTo: 'Sarah M.',
    priority: 'normal',
    notes: 'Missing medical certifications'
  },
  { 
    id: '3', 
    partnerName: 'Ocean Breeze Yoga', 
    type: 'Retreat',
    location: 'Goa, India',
    submittedDate: 'Jan 1, 2026',
    status: 'pending_review',
    progress: 100,
    steps: [
      { name: 'Organization Info', status: 'complete' },
      { name: 'Retreat Details', status: 'complete' },
      { name: 'Media & Branding', status: 'complete' },
      { name: 'Booking & Payment', status: 'complete' },
      { name: 'Verification', status: 'current' },
    ],
    assignedTo: 'Unassigned',
    priority: 'high',
    notes: 'Ready for final review'
  },
  { 
    id: '4', 
    partnerName: 'Nordic Wellness Spa', 
    type: 'Wellness Center',
    location: 'Stockholm, Sweden',
    submittedDate: 'Dec 20, 2025',
    status: 'approved',
    progress: 100,
    steps: [
      { name: 'Organization Info', status: 'complete' },
      { name: 'Retreat Details', status: 'complete' },
      { name: 'Media & Branding', status: 'complete' },
      { name: 'Booking & Payment', status: 'complete' },
      { name: 'Verification', status: 'complete' },
    ],
    assignedTo: 'Paul C.',
    priority: 'normal',
    notes: 'Approved and live on platform'
  },
];

const statusConfig = {
  pending_review: { label: 'Pending Review', color: 'bg-amber-100 text-amber-700', icon: Clock },
  in_progress: { label: 'In Progress', color: 'bg-blue-100 text-blue-700', icon: ClipboardList },
  needs_info: { label: 'Needs Info', color: 'bg-rose-100 text-rose-700', icon: AlertTriangle },
  approved: { label: 'Approved', color: 'bg-emerald-100 text-emerald-700', icon: CheckCircle },
  rejected: { label: 'Rejected', color: 'bg-slate-100 text-slate-600', icon: XCircle },
};

export function OnboardingStatus() {
  const [selectedApp, setSelectedApp] = useState<OnboardingApplication | null>(null);
  const [filter, setFilter] = useState('all');

  const filteredApps = applications.filter(app => 
    filter === 'all' || app.status === filter
  );

  const stats = {
    total: applications.length,
    pending: applications.filter(a => a.status === 'pending_review').length,
    inProgress: applications.filter(a => a.status === 'in_progress').length,
    needsInfo: applications.filter(a => a.status === 'needs_info').length,
    approved: applications.filter(a => a.status === 'approved').length,
  };

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <Card className="border-border/50 cursor-pointer hover:shadow-sm" onClick={() => setFilter('all')}>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold">{stats.total}</p>
            <p className="text-xs text-muted-foreground">Total Applications</p>
          </CardContent>
        </Card>
        <Card className={cn("border-border/50 cursor-pointer hover:shadow-sm", filter === 'pending_review' && "ring-2 ring-primary")} onClick={() => setFilter('pending_review')}>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-amber-600">{stats.pending}</p>
            <p className="text-xs text-muted-foreground">Pending Review</p>
          </CardContent>
        </Card>
        <Card className={cn("border-border/50 cursor-pointer hover:shadow-sm", filter === 'in_progress' && "ring-2 ring-primary")} onClick={() => setFilter('in_progress')}>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-blue-600">{stats.inProgress}</p>
            <p className="text-xs text-muted-foreground">In Progress</p>
          </CardContent>
        </Card>
        <Card className={cn("border-border/50 cursor-pointer hover:shadow-sm", filter === 'needs_info' && "ring-2 ring-primary")} onClick={() => setFilter('needs_info')}>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-rose-600">{stats.needsInfo}</p>
            <p className="text-xs text-muted-foreground">Needs Info</p>
          </CardContent>
        </Card>
        <Card className={cn("border-border/50 cursor-pointer hover:shadow-sm", filter === 'approved' && "ring-2 ring-primary")} onClick={() => setFilter('approved')}>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-emerald-600">{stats.approved}</p>
            <p className="text-xs text-muted-foreground">Approved</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Applications List */}
        <div className="lg:col-span-2 space-y-4">
          {filteredApps.map((app, i) => {
            const StatusIcon = statusConfig[app.status].icon;
            return (
              <motion.div
                key={app.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Card 
                  className={cn(
                    "border-border/50 hover:shadow-md transition-all cursor-pointer",
                    selectedApp?.id === app.id && "ring-2 ring-primary"
                  )}
                  onClick={() => setSelectedApp(app)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-12 w-12 rounded-xl">
                          <AvatarFallback className="rounded-xl bg-primary/10 text-primary">
                            {app.partnerName.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="font-semibold">{app.partnerName}</h3>
                            {app.priority === 'high' && (
                              <Badge variant="destructive" className="text-[10px]">Priority</Badge>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground">{app.type} • {app.location}</p>
                        </div>
                      </div>
                      <Badge className={cn("text-xs", statusConfig[app.status].color)}>
                        <StatusIcon className="h-3 w-3 mr-1" />
                        {statusConfig[app.status].label}
                      </Badge>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Progress</span>
                        <span className="font-medium">{app.progress}%</span>
                      </div>
                      <Progress value={app.progress} className="h-2" />
                    </div>

                    <div className="flex items-center justify-between mt-3 pt-3 border-t text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        Submitted {app.submittedDate}
                      </div>
                      <div className="flex items-center gap-1">
                        <User className="h-3 w-3" />
                        {app.assignedTo}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Detail Panel */}
        <div className="lg:col-span-1">
          {selectedApp ? (
            <Card className="border-border/50 sticky top-6">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base">Application Details</CardTitle>
                  <Button variant="ghost" size="icon">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-semibold">{selectedApp.partnerName}</h3>
                  <p className="text-sm text-muted-foreground">{selectedApp.type}</p>
                </div>

                {/* Steps Progress */}
                <div className="space-y-3">
                  <p className="text-sm font-medium">Onboarding Steps</p>
                  {selectedApp.steps.map((step, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className={cn(
                        "w-6 h-6 rounded-full flex items-center justify-center text-xs",
                        step.status === 'complete' && "bg-emerald-100 text-emerald-700",
                        step.status === 'current' && "bg-blue-100 text-blue-700",
                        step.status === 'pending' && "bg-slate-100 text-slate-400",
                        step.status === 'issue' && "bg-rose-100 text-rose-700"
                      )}>
                        {step.status === 'complete' ? (
                          <CheckCircle className="h-4 w-4" />
                        ) : step.status === 'issue' ? (
                          <AlertTriangle className="h-4 w-4" />
                        ) : (
                          i + 1
                        )}
                      </div>
                      <span className={cn(
                        "text-sm",
                        step.status === 'pending' && "text-muted-foreground"
                      )}>
                        {step.name}
                      </span>
                    </div>
                  ))}
                </div>

                {selectedApp.notes && (
                  <div className="p-3 rounded-lg bg-amber-50 text-amber-800 text-sm">
                    <strong>Note:</strong> {selectedApp.notes}
                  </div>
                )}

                <div className="space-y-2 pt-2">
                  <Button className="w-full gap-2" onClick={() => toast.success('Opening application review...')}>
                    <Eye className="h-4 w-4" />
                    Review Application
                  </Button>
                  <Button variant="outline" className="w-full gap-2" onClick={() => toast.success('Opening message composer...')}>
                    <MessageSquare className="h-4 w-4" />
                    Contact Partner
                  </Button>
                  {selectedApp.status === 'pending_review' && (
                    <div className="flex gap-2">
                      <Button variant="default" size="sm" className="flex-1 bg-emerald-600 hover:bg-emerald-700" onClick={() => toast.success('Application approved!')}>
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Approve
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1" onClick={() => toast.info('Requesting more info...')}>
                        Request Info
                      </Button>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card className="border-border/50 p-8 text-center">
              <ClipboardList className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">Select an application to view details</p>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
