import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Shield, CheckCircle, AlertTriangle, XCircle, Clock, FileText,
  Eye, Upload, Download, Calendar, MessageSquare, Sparkles,
  RefreshCw, ChevronRight, AlertCircle, Award, Lock, Users
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

interface ComplianceItem {
  id: string;
  partnerName: string;
  type: string;
  documentType: 'license' | 'certification' | 'insurance' | 'identity' | 'safety';
  status: 'valid' | 'expiring' | 'expired' | 'pending' | 'issue';
  expiryDate: string;
  lastUpdated: string;
  priority: 'low' | 'normal' | 'high';
  notes: string;
}

const complianceItems: ComplianceItem[] = [
  { id: '1', partnerName: 'Swiss Mountain Retreat', type: 'Business License', documentType: 'license', status: 'expiring', expiryDate: 'Jan 15, 2026', lastUpdated: 'Jan 2025', priority: 'high', notes: 'License expires in 10 days' },
  { id: '2', partnerName: 'Sedona Healing Center', type: 'Medical Certification', documentType: 'certification', status: 'expired', expiryDate: 'Dec 31, 2025', lastUpdated: 'Dec 2024', priority: 'high', notes: 'Medical certification expired' },
  { id: '3', partnerName: 'Kerala Ayurveda Center', type: 'Liability Insurance', documentType: 'insurance', status: 'valid', expiryDate: 'Jun 2026', lastUpdated: 'Jun 2025', priority: 'low', notes: 'Valid until June 2026' },
  { id: '4', partnerName: 'Bali Wellness Sanctuary', type: 'Safety Inspection', documentType: 'safety', status: 'valid', expiryDate: 'Mar 2026', lastUpdated: 'Mar 2025', priority: 'low', notes: 'Annual inspection complete' },
  { id: '5', partnerName: 'Costa Rica Detox', type: 'Instructor Certification', documentType: 'certification', status: 'pending', expiryDate: 'N/A', lastUpdated: 'Jan 2026', priority: 'normal', notes: 'Awaiting document upload' },
  { id: '6', partnerName: 'Tulum Yoga Collective', type: 'Business Registration', documentType: 'license', status: 'issue', expiryDate: 'Feb 2026', lastUpdated: 'Jan 2026', priority: 'high', notes: 'Document quality issue - resubmit required' },
];

const statusConfig = {
  valid: { label: 'Valid', color: 'bg-emerald-100 text-emerald-700', icon: CheckCircle },
  expiring: { label: 'Expiring Soon', color: 'bg-amber-100 text-amber-700', icon: Clock },
  expired: { label: 'Expired', color: 'bg-rose-100 text-rose-700', icon: XCircle },
  pending: { label: 'Pending', color: 'bg-blue-100 text-blue-700', icon: Clock },
  issue: { label: 'Issue', color: 'bg-rose-100 text-rose-700', icon: AlertTriangle },
};

const typeConfig = {
  license: { icon: FileText, color: 'text-blue-600' },
  certification: { icon: Award, color: 'text-purple-600' },
  insurance: { icon: Shield, color: 'text-emerald-600' },
  identity: { icon: Users, color: 'text-slate-600' },
  safety: { icon: Lock, color: 'text-amber-600' },
};

const ethicsFlags = [
  { id: '1', partner: 'Mountain Healing Clinic', issue: '"This retreat cures depression"', suggestion: '"Supportive environment for emotional healing & clarity"', status: 'pending' },
  { id: '2', partner: 'Wellness Oasis', issue: '"Guaranteed weight loss results"', suggestion: '"Holistic approach to healthy living"', status: 'pending' },
];

export function ComplianceCenter() {
  const [selectedItem, setSelectedItem] = useState<ComplianceItem | null>(null);
  const [filter, setFilter] = useState('all');

  const filteredItems = complianceItems.filter(item => 
    filter === 'all' || item.status === filter
  );

  const stats = {
    total: complianceItems.length,
    valid: complianceItems.filter(i => i.status === 'valid').length,
    expiring: complianceItems.filter(i => i.status === 'expiring').length,
    expired: complianceItems.filter(i => i.status === 'expired').length,
    issues: complianceItems.filter(i => i.status === 'issue' || i.status === 'pending').length,
    complianceRate: Math.round((complianceItems.filter(i => i.status === 'valid').length / complianceItems.length) * 100),
  };

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <Card className="border-border/50 col-span-2 md:col-span-1">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <Shield className="h-5 w-5 text-primary" />
              <span className="text-2xl font-bold">{stats.complianceRate}%</span>
            </div>
            <Progress value={stats.complianceRate} className="h-2" />
            <p className="text-xs text-muted-foreground mt-2">Overall Compliance</p>
          </CardContent>
        </Card>
        <Card className={cn("border-border/50 cursor-pointer hover:shadow-sm", filter === 'valid' && "ring-2 ring-primary")} onClick={() => setFilter('valid')}>
          <CardContent className="p-4 text-center">
            <CheckCircle className="h-5 w-5 mx-auto text-emerald-600 mb-1" />
            <p className="text-2xl font-bold text-emerald-600">{stats.valid}</p>
            <p className="text-xs text-muted-foreground">Valid</p>
          </CardContent>
        </Card>
        <Card className={cn("border-border/50 cursor-pointer hover:shadow-sm", filter === 'expiring' && "ring-2 ring-primary")} onClick={() => setFilter('expiring')}>
          <CardContent className="p-4 text-center">
            <Clock className="h-5 w-5 mx-auto text-amber-600 mb-1" />
            <p className="text-2xl font-bold text-amber-600">{stats.expiring}</p>
            <p className="text-xs text-muted-foreground">Expiring</p>
          </CardContent>
        </Card>
        <Card className={cn("border-border/50 cursor-pointer hover:shadow-sm", filter === 'expired' && "ring-2 ring-primary")} onClick={() => setFilter('expired')}>
          <CardContent className="p-4 text-center">
            <XCircle className="h-5 w-5 mx-auto text-rose-600 mb-1" />
            <p className="text-2xl font-bold text-rose-600">{stats.expired}</p>
            <p className="text-xs text-muted-foreground">Expired</p>
          </CardContent>
        </Card>
        <Card className={cn("border-border/50 cursor-pointer hover:shadow-sm", filter === 'issue' && "ring-2 ring-primary")} onClick={() => setFilter('issue')}>
          <CardContent className="p-4 text-center">
            <AlertTriangle className="h-5 w-5 mx-auto text-rose-600 mb-1" />
            <p className="text-2xl font-bold text-rose-600">{stats.issues}</p>
            <p className="text-xs text-muted-foreground">Issues</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="documents">
        <TabsList>
          <TabsTrigger value="documents">Documents</TabsTrigger>
          <TabsTrigger value="ethics">Ethics & Content</TabsTrigger>
        </TabsList>

        <TabsContent value="documents" className="mt-6">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Compliance List */}
            <div className="lg:col-span-2 space-y-4">
              {filteredItems.map((item, i) => {
                const StatusIcon = statusConfig[item.status].icon;
                const TypeIcon = typeConfig[item.documentType].icon;
                
                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Card 
                      className={cn(
                        "border-border/50 hover:shadow-md transition-all cursor-pointer",
                        selectedItem?.id === item.id && "ring-2 ring-primary",
                        (item.status === 'expired' || item.status === 'issue') && "border-rose-200"
                      )}
                      onClick={() => setSelectedItem(item)}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-start gap-4">
                          <div className={cn("p-2 rounded-lg bg-muted", typeConfig[item.documentType].color)}>
                            <TypeIcon className="h-5 w-5" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="font-semibold">{item.partnerName}</h3>
                              {item.priority === 'high' && (
                                <Badge variant="destructive" className="text-[10px]">Urgent</Badge>
                              )}
                            </div>
                            <p className="text-sm text-muted-foreground">{item.type}</p>
                            <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                              <span className="flex items-center gap-1">
                                <Calendar className="h-3 w-3" />
                                Expires: {item.expiryDate}
                              </span>
                            </div>
                          </div>
                          <Badge className={cn("text-xs", statusConfig[item.status].color)}>
                            <StatusIcon className="h-3 w-3 mr-1" />
                            {statusConfig[item.status].label}
                          </Badge>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>

            {/* Detail Panel */}
            <div className="lg:col-span-1">
              {selectedItem ? (
                <Card className="border-border/50 sticky top-6">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base">Document Details</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h3 className="font-semibold">{selectedItem.partnerName}</h3>
                      <p className="text-sm text-muted-foreground">{selectedItem.type}</p>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Status</span>
                        <Badge className={cn("text-xs", statusConfig[selectedItem.status].color)}>
                          {statusConfig[selectedItem.status].label}
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Expiry Date</span>
                        <span>{selectedItem.expiryDate}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Last Updated</span>
                        <span>{selectedItem.lastUpdated}</span>
                      </div>
                    </div>

                    {selectedItem.notes && (
                      <div className={cn(
                        "p-3 rounded-lg text-sm",
                        (selectedItem.status === 'expired' || selectedItem.status === 'issue') 
                          ? "bg-rose-50 text-rose-800" 
                          : selectedItem.status === 'expiring' 
                            ? "bg-amber-50 text-amber-800"
                            : "bg-muted text-muted-foreground"
                      )}>
                        {selectedItem.notes}
                      </div>
                    )}

                    <div className="space-y-2 pt-2">
                      <Button className="w-full gap-2" onClick={() => toast.success('Opening document viewer...')}>
                        <Eye className="h-4 w-4" />
                        View Document
                      </Button>
                      <Button variant="outline" className="w-full gap-2" onClick={() => toast.success('Sending reminder...')}>
                        <MessageSquare className="h-4 w-4" />
                        Send Reminder
                      </Button>
                      <div className="flex gap-2">
                        <Button variant="ghost" size="sm" className="flex-1" onClick={() => toast.info('Downloading...')}>
                          <Download className="h-4 w-4 mr-1" />
                          Download
                        </Button>
                        <Button variant="ghost" size="sm" className="flex-1" onClick={() => toast.info('Request new upload...')}>
                          <Upload className="h-4 w-4 mr-1" />
                          Request
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <Card className="border-border/50 p-8 text-center">
                  <Shield className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">Select an item to view details</p>
                </Card>
              )}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="ethics" className="mt-6">
          <Card className="border-border/50 bg-gradient-to-br from-amber-50 to-transparent">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-amber-600" />
                AI Content Ethics Scanner
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">
                AI automatically scans partner content for unsafe claims, misleading promises, and compliance issues.
              </p>

              {ethicsFlags.map((flag) => (
                <div key={flag.id} className="p-4 rounded-lg bg-white border border-border">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h4 className="font-semibold">{flag.partner}</h4>
                      <Badge variant="outline" className="text-[10px] text-amber-700 border-amber-300 mt-1">
                        Content Issue
                      </Badge>
                    </div>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="p-2 rounded bg-rose-50 text-rose-700">
                      <span className="font-medium">Found:</span> {flag.issue}
                    </div>
                    <div className="p-2 rounded bg-emerald-50 text-emerald-700">
                      <span className="font-medium">Suggest:</span> {flag.suggestion}
                    </div>
                  </div>
                  <div className="flex gap-2 mt-3">
                    <Button size="sm" onClick={() => toast.success('Suggestion applied!')}>
                      Apply Suggestion
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => toast.info('Notifying partner...')}>
                      Notify Partner
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => toast.info('Marked as reviewed')}>
                      Dismiss
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
