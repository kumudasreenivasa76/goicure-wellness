import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  AlertTriangle, Plus, Clock, CheckCircle, User,
  Plane, Home, Heart, Package, AlertCircle
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

const incidents = [
  { 
    id: '1', 
    type: 'travel', 
    severity: 'high',
    guest: 'Anna Rodriguez',
    title: 'Flight Delayed 6+ Hours',
    description: 'Guest stranded at Singapore airport, feeling overwhelmed',
    status: 'active',
    createdAt: '30 min ago',
    actions: ['Arranged airport lounge access', 'Sent reassurance message']
  },
  { 
    id: '2', 
    type: 'emotional', 
    severity: 'medium',
    guest: 'Sarah Mitchell',
    title: 'Pre-Travel Anxiety',
    description: 'First-time solo traveler expressing concern about safety',
    status: 'monitoring',
    createdAt: '3 hours ago',
    actions: ['Daily check-in calls scheduled']
  },
  { 
    id: '3', 
    type: 'accommodation', 
    severity: 'low',
    guest: 'Michael Chen',
    title: 'Room Change Request',
    description: 'Requested quieter room due to light sleeping',
    status: 'resolved',
    createdAt: '1 day ago',
    actions: ['Moved to garden view room', 'Provided earplugs']
  },
];

const typeConfig = {
  travel: { icon: Plane, color: 'bg-blue-100 text-blue-600' },
  emotional: { icon: Heart, color: 'bg-rose-100 text-rose-600' },
  accommodation: { icon: Home, color: 'bg-amber-100 text-amber-600' },
  health: { icon: AlertCircle, color: 'bg-red-100 text-red-600' },
  baggage: { icon: Package, color: 'bg-purple-100 text-purple-600' },
};

const severityConfig = {
  high: { label: 'High', color: 'bg-rose-100 text-rose-700 border-rose-200' },
  medium: { label: 'Medium', color: 'bg-amber-100 text-amber-700 border-amber-200' },
  low: { label: 'Low', color: 'bg-slate-100 text-slate-600 border-slate-200' },
};

const statusConfig = {
  active: { label: 'Active', color: 'bg-rose-100 text-rose-700' },
  monitoring: { label: 'Monitoring', color: 'bg-amber-100 text-amber-700' },
  resolved: { label: 'Resolved', color: 'bg-emerald-100 text-emerald-700' },
};

export function IncidentsSafety() {
  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-border/50">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-rose-100">
                <AlertTriangle className="h-5 w-5 text-rose-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">2</p>
                <p className="text-xs text-muted-foreground">Active Incidents</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-amber-100">
                <Clock className="h-5 w-5 text-amber-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">1</p>
                <p className="text-xs text-muted-foreground">Monitoring</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-emerald-100">
                <CheckCircle className="h-5 w-5 text-emerald-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">15</p>
                <p className="text-xs text-muted-foreground">Resolved This Week</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-blue-100">
                <User className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">3</p>
                <p className="text-xs text-muted-foreground">High-Risk Guests</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">Incident Log</h3>
        <Button size="sm" className="gap-2" onClick={() => toast.info('Opening new incident form...')}>
          <Plus className="h-4 w-4" />
          Log Incident
        </Button>
      </div>

      {/* Incidents List */}
      <div className="space-y-4">
        {incidents.map((incident, index) => {
          const TypeIcon = typeConfig[incident.type as keyof typeof typeConfig]?.icon || AlertTriangle;
          return (
            <motion.div
              key={incident.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className={cn(
                "border-border/50",
                incident.severity === 'high' && incident.status === 'active' && "border-l-4 border-l-rose-500"
              )}>
                <CardContent className="p-4">
                  <div className="flex items-start gap-4">
                    <div className={cn("p-3 rounded-xl", typeConfig[incident.type as keyof typeof typeConfig]?.color || 'bg-slate-100')}>
                      <TypeIcon className="h-5 w-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <h4 className="font-medium">{incident.title}</h4>
                        <Badge variant="outline" className={cn("text-[10px]", severityConfig[incident.severity as keyof typeof severityConfig].color)}>
                          {severityConfig[incident.severity as keyof typeof severityConfig].label}
                        </Badge>
                        <Badge className={cn("text-[10px]", statusConfig[incident.status as keyof typeof statusConfig].color)}>
                          {statusConfig[incident.status as keyof typeof statusConfig].label}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">
                        <span className="font-medium text-foreground">{incident.guest}</span> · {incident.description}
                      </p>
                      
                      {/* Actions Taken */}
                      <div className="mt-3 p-3 rounded-lg bg-muted/50">
                        <p className="text-xs text-muted-foreground mb-2">Actions Taken:</p>
                        <ul className="space-y-1">
                          {incident.actions.map((action, i) => (
                            <li key={i} className="text-sm flex items-center gap-2">
                              <CheckCircle className="h-3 w-3 text-emerald-500" />
                              {action}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex items-center justify-between mt-3">
                        <span className="text-xs text-muted-foreground">{incident.createdAt}</span>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" onClick={() => toast.info('Adding action...')}>
                            Add Action
                          </Button>
                          {incident.status !== 'resolved' && (
                            <Button size="sm" onClick={() => toast.success('Incident resolved!')}>
                              Mark Resolved
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
