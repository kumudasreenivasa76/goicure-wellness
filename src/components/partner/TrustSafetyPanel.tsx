import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Shield, CheckCircle, AlertTriangle, Clock, 
  FileText, Upload, Award, Heart, Users
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

interface Certification {
  id: string;
  name: string;
  status: 'verified' | 'pending' | 'expired' | 'missing';
  expiryDate?: string;
  document?: string;
}

const certifications: Certification[] = [
  { id: '1', name: 'Yoga Alliance Certification', status: 'verified', expiryDate: '2026-03-15' },
  { id: '2', name: 'First Aid Training', status: 'verified', expiryDate: '2025-08-20' },
  { id: '3', name: 'Insurance Coverage', status: 'pending', document: 'Awaiting verification' },
  { id: '4', name: 'Food Safety Certificate', status: 'expired', expiryDate: '2024-12-01' },
  { id: '5', name: 'Business Registration', status: 'verified' },
  { id: '6', name: 'Health Disclaimers', status: 'missing' },
];

const safetyChecklist = [
  { item: 'Emergency Contact Listed', completed: true },
  { item: 'First Aid Kit Available', completed: true },
  { item: 'Emergency Procedures Posted', completed: true },
  { item: 'Staff Safety Training', completed: false },
  { item: 'Guest Waiver Template', completed: true },
  { item: 'Medical Support Plan', completed: false },
];

const statusConfig = {
  verified: { color: 'bg-emerald-100 text-emerald-700 border-emerald-200', icon: CheckCircle },
  pending: { color: 'bg-amber-100 text-amber-700 border-amber-200', icon: Clock },
  expired: { color: 'bg-rose-100 text-rose-700 border-rose-200', icon: AlertTriangle },
  missing: { color: 'bg-slate-100 text-slate-600 border-slate-200', icon: FileText },
};

export function TrustSafetyPanel() {
  const verifiedCount = certifications.filter(c => c.status === 'verified').length;
  const totalCount = certifications.length;
  const trustScore = Math.round((verifiedCount / totalCount) * 100);
  const completedChecks = safetyChecklist.filter(s => s.completed).length;

  const handleUpload = (certId: string) => {
    toast.success('Document upload started...');
  };

  return (
    <div className="space-y-6">
      {/* Trust Score */}
      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="border-border/50 bg-gradient-to-br from-primary/5 to-transparent">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-2xl bg-primary/10">
                <Shield className="h-8 w-8 text-primary" />
              </div>
              <div>
                <p className="text-4xl font-bold">{trustScore}%</p>
                <p className="text-sm text-muted-foreground">Trust Score</p>
              </div>
            </div>
            <Progress value={trustScore} className="mt-4" />
          </CardContent>
        </Card>

        <Card className="border-border/50">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-2xl bg-emerald-100">
                <Award className="h-8 w-8 text-emerald-600" />
              </div>
              <div>
                <p className="text-4xl font-bold">{verifiedCount}/{totalCount}</p>
                <p className="text-sm text-muted-foreground">Verified Certifications</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/50">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-2xl bg-blue-100">
                <Heart className="h-8 w-8 text-blue-600" />
              </div>
              <div>
                <p className="text-4xl font-bold">{completedChecks}/{safetyChecklist.length}</p>
                <p className="text-sm text-muted-foreground">Safety Checklist</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Certifications */}
        <Card className="border-border/50">
          <CardHeader>
            <CardTitle className="text-base font-medium flex items-center gap-2">
              <FileText className="h-4 w-4" />
              Certifications & Documents
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {certifications.map((cert, index) => {
              const StatusIcon = statusConfig[cert.status].icon;
              return (
                <motion.div
                  key={cert.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-center justify-between p-3 rounded-lg border border-border/50 hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <StatusIcon className={cn(
                      "h-5 w-5",
                      cert.status === 'verified' && "text-emerald-600",
                      cert.status === 'pending' && "text-amber-600",
                      cert.status === 'expired' && "text-rose-600",
                      cert.status === 'missing' && "text-slate-400"
                    )} />
                    <div>
                      <p className="text-sm font-medium">{cert.name}</p>
                      {cert.expiryDate && (
                        <p className="text-xs text-muted-foreground">
                          {cert.status === 'expired' ? 'Expired: ' : 'Expires: '}
                          {new Date(cert.expiryDate).toLocaleDateString()}
                        </p>
                      )}
                      {cert.document && (
                        <p className="text-xs text-muted-foreground">{cert.document}</p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className={statusConfig[cert.status].color}>
                      {cert.status}
                    </Badge>
                    {(cert.status === 'expired' || cert.status === 'missing') && (
                      <Button size="sm" variant="outline" className="gap-1" onClick={() => handleUpload(cert.id)}>
                        <Upload className="h-3 w-3" />
                        Upload
                      </Button>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </CardContent>
        </Card>

        {/* Safety Checklist */}
        <Card className="border-border/50">
          <CardHeader>
            <CardTitle className="text-base font-medium flex items-center gap-2">
              <Shield className="h-4 w-4" />
              Safety Checklist
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {safetyChecklist.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="flex items-center justify-between p-3 rounded-lg border border-border/50"
              >
                <div className="flex items-center gap-3">
                  {item.completed ? (
                    <CheckCircle className="h-5 w-5 text-emerald-600" />
                  ) : (
                    <div className="h-5 w-5 rounded-full border-2 border-muted-foreground/30" />
                  )}
                  <span className={cn(
                    "text-sm",
                    item.completed ? "text-foreground" : "text-muted-foreground"
                  )}>
                    {item.item}
                  </span>
                </div>
                {!item.completed && (
                  <Button size="sm" variant="outline" onClick={() => toast.info('Opening checklist item...')}>
                    Complete
                  </Button>
                )}
              </motion.div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Identity Verification */}
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle className="text-base font-medium flex items-center gap-2">
            <Users className="h-4 w-4" />
            Identity Verification
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between p-4 rounded-lg bg-emerald-50 border border-emerald-200">
            <div className="flex items-center gap-3">
              <CheckCircle className="h-6 w-6 text-emerald-600" />
              <div>
                <p className="font-medium text-emerald-800">Identity Verified</p>
                <p className="text-sm text-emerald-600">Your identity has been verified on Jan 15, 2024</p>
              </div>
            </div>
            <Badge className="bg-emerald-600">Verified</Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
