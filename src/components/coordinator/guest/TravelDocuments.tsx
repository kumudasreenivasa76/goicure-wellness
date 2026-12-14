import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Plane, FileText, CheckCircle, Clock, AlertTriangle,
  Upload, Eye, MapPin, Calendar
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

const arrivals = [
  { id: '1', name: 'Sarah Mitchell', flight: 'SQ 322', from: 'Singapore', eta: '14:30', status: 'on-time', terminal: '2' },
  { id: '2', name: 'John Smith', flight: 'EK 456', from: 'Dubai', eta: '16:45', status: 'delayed', terminal: '1' },
  { id: '3', name: 'Lisa Wong', flight: 'CX 789', from: 'Hong Kong', eta: '18:20', status: 'on-time', terminal: '2' },
];

const documents = [
  { id: '1', guest: 'Sarah Mitchell', type: 'Passport', status: 'verified', expiry: '2028-03-15' },
  { id: '2', guest: 'Sarah Mitchell', type: 'Visa', status: 'pending', expiry: null },
  { id: '3', guest: 'Michael Chen', type: 'Passport', status: 'verified', expiry: '2027-08-22' },
  { id: '4', guest: 'Michael Chen', type: 'Medical Clearance', status: 'verified', expiry: null },
  { id: '5', guest: 'Emma Wilson', type: 'Visa', status: 'expiring', expiry: '2025-02-01' },
];

const statusConfig = {
  verified: { label: 'Verified', color: 'bg-emerald-100 text-emerald-700', icon: CheckCircle },
  pending: { label: 'Pending', color: 'bg-amber-100 text-amber-700', icon: Clock },
  expiring: { label: 'Expiring Soon', color: 'bg-rose-100 text-rose-700', icon: AlertTriangle },
};

export function TravelDocuments() {
  return (
    <div className="space-y-6">
      {/* Arrival Board */}
      <Card className="border-border/50">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <Plane className="h-4 w-4 text-primary" />
            Today's Arrivals
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-2 px-3 font-medium text-muted-foreground">Guest</th>
                  <th className="text-left py-2 px-3 font-medium text-muted-foreground">Flight</th>
                  <th className="text-left py-2 px-3 font-medium text-muted-foreground">From</th>
                  <th className="text-left py-2 px-3 font-medium text-muted-foreground">ETA</th>
                  <th className="text-left py-2 px-3 font-medium text-muted-foreground">Terminal</th>
                  <th className="text-left py-2 px-3 font-medium text-muted-foreground">Status</th>
                </tr>
              </thead>
              <tbody>
                {arrivals.map((arrival) => (
                  <tr key={arrival.id} className="border-b last:border-0 hover:bg-muted/50">
                    <td className="py-3 px-3 font-medium">{arrival.name}</td>
                    <td className="py-3 px-3">{arrival.flight}</td>
                    <td className="py-3 px-3">{arrival.from}</td>
                    <td className="py-3 px-3 font-mono">{arrival.eta}</td>
                    <td className="py-3 px-3">T{arrival.terminal}</td>
                    <td className="py-3 px-3">
                      <Badge className={cn(
                        "text-[10px]",
                        arrival.status === 'on-time' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                      )}>
                        {arrival.status}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Document Tracker */}
      <Card className="border-border/50">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base font-semibold flex items-center gap-2">
              <FileText className="h-4 w-4 text-primary" />
              Document Tracker
            </CardTitle>
            <Button size="sm" className="gap-2">
              <Upload className="h-4 w-4" />
              Upload Document
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {documents.map((doc, index) => {
              const StatusIcon = statusConfig[doc.status as keyof typeof statusConfig].icon;
              return (
                <motion.div
                  key={doc.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-center justify-between p-3 rounded-lg border border-border/50 hover:bg-muted/50"
                >
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "p-2 rounded-lg",
                      statusConfig[doc.status as keyof typeof statusConfig].color
                    )}>
                      <StatusIcon className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="font-medium text-sm">{doc.guest}</p>
                      <p className="text-xs text-muted-foreground">{doc.type}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    {doc.expiry && (
                      <span className="text-xs text-muted-foreground">
                        Exp: {new Date(doc.expiry).toLocaleDateString()}
                      </span>
                    )}
                    <Badge className={cn("text-[10px]", statusConfig[doc.status as keyof typeof statusConfig].color)}>
                      {statusConfig[doc.status as keyof typeof statusConfig].label}
                    </Badge>
                    <Button variant="ghost" size="sm" onClick={() => toast.info('Viewing document...')}>
                      <Eye className="h-4 w-4" />
                    </Button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-3 gap-4">
        <Card className="border-border/50 cursor-pointer hover:shadow-md transition-shadow" onClick={() => toast.info('Opening flight tracker...')}>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="p-2 rounded-lg bg-blue-100">
              <Plane className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <p className="font-medium text-sm">Add Flight</p>
              <p className="text-xs text-muted-foreground">Track guest flights</p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50 cursor-pointer hover:shadow-md transition-shadow" onClick={() => toast.info('Opening visa tracker...')}>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="p-2 rounded-lg bg-purple-100">
              <FileText className="h-5 w-5 text-purple-600" />
            </div>
            <div>
              <p className="font-medium text-sm">Verify Visa</p>
              <p className="text-xs text-muted-foreground">Check visa status</p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50 cursor-pointer hover:shadow-md transition-shadow" onClick={() => toast.info('Opening pickup scheduler...')}>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="p-2 rounded-lg bg-emerald-100">
              <MapPin className="h-5 w-5 text-emerald-600" />
            </div>
            <div>
              <p className="font-medium text-sm">Schedule Pickup</p>
              <p className="text-xs text-muted-foreground">Arrange transfers</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
