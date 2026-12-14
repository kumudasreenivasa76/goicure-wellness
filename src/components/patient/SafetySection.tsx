import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Shield, Phone, Hospital, Heart, AlertTriangle, 
  FileText, HeartPulse, MessageCircle
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

interface EmergencyContact {
  id: string;
  label: string;
  number: string;
  icon: typeof Phone;
}

interface SafetySectionProps {
  retreatName?: string;
  retreatLocation?: string;
  emergencyContacts?: EmergencyContact[];
}

const defaultContacts: EmergencyContact[] = [
  { id: 'retreat', label: 'Retreat Emergency', number: '+62 811 2345 6789', icon: Phone },
  { id: 'local', label: 'Local Emergency', number: '112', icon: AlertTriangle },
  { id: 'hospital', label: 'Nearest Hospital', number: '+62 361 975 6789', icon: Hospital },
];

export const SafetySection = ({ 
  retreatName = 'Mindful Yoga Retreat',
  retreatLocation = 'Ubud, Bali',
  emergencyContacts = defaultContacts 
}: SafetySectionProps) => {
  return (
    <Card className="border-border/50 shadow-sm">
      <CardHeader className="pb-3 bg-gradient-to-r from-primary/5 to-primary/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center shadow-lg shadow-primary/20">
            <Shield className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <CardTitle className="text-lg font-outfit">Safety & Support</CardTitle>
            <p className="text-xs text-muted-foreground mt-0.5">Your wellbeing is our priority</p>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="p-6 space-y-4">
        {/* Emergency contacts */}
        <div className="space-y-2">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Emergency Contacts</p>
          
          {emergencyContacts.map((contact, index) => {
            const Icon = contact.icon;
            
            return (
              <motion.a
                key={contact.id}
                href={`tel:${contact.number.replace(/\s/g, '')}`}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ x: 4 }}
                className="flex items-center justify-between p-3 rounded-xl bg-muted/50 border border-border hover:bg-muted hover:border-primary/20 transition-all"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">{contact.label}</p>
                    <p className="text-xs text-muted-foreground">{contact.number}</p>
                  </div>
                </div>
                <Phone className="w-4 h-4 text-muted-foreground" />
              </motion.a>
            );
          })}
        </div>

        {/* Quick access resources */}
        <div className="grid grid-cols-2 gap-2">
          <Button 
            variant="outline" 
            className="h-auto py-3 flex-col gap-1 hover:bg-primary/5 hover:border-primary/30"
            onClick={() => toast.info('Opening health disclosure form...')}
          >
            <HeartPulse className="w-5 h-5 text-primary" />
            <span className="text-xs">Health Disclosure</span>
          </Button>
          <Button 
            variant="outline" 
            className="h-auto py-3 flex-col gap-1 hover:bg-primary/5 hover:border-primary/30"
            onClick={() => toast.info('Viewing contraindications...')}
          >
            <AlertTriangle className="w-5 h-5 text-primary" />
            <span className="text-xs">Contraindications</span>
          </Button>
          <Button 
            variant="outline" 
            className="h-auto py-3 flex-col gap-1 hover:bg-primary/5 hover:border-primary/30"
            onClick={() => toast.info('Opening disclaimers...')}
          >
            <FileText className="w-5 h-5 text-primary" />
            <span className="text-xs">Disclaimers</span>
          </Button>
          <Button 
            variant="outline" 
            className="h-auto py-3 flex-col gap-1 hover:bg-primary/5 hover:border-primary/30"
            onClick={() => toast.info('Accessing emotional support resources...')}
          >
            <Heart className="w-5 h-5 text-primary" />
            <span className="text-xs">Emotional Support</span>
          </Button>
        </div>

        {/* Emotional support guidance */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="p-4 rounded-xl bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/10"
        >
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <Heart className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground mb-1">Emotional Support</p>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Retreats can bring up deep emotions — this is part of the healing process. 
                If you feel overwhelmed at any time, our trained facilitators are here to support you. 
                You're never alone. 💚
              </p>
              <Button 
                size="sm" 
                className="mt-3 gap-2 bg-primary hover:bg-primary/90"
                onClick={() => toast.success('Connecting you with a facilitator...')}
              >
                <MessageCircle className="w-4 h-4" />
                Talk to a Facilitator
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Hospital info */}
        <div className="p-3 rounded-lg bg-primary/5 border border-primary/10">
          <div className="flex items-center gap-2 mb-1">
            <Hospital className="w-4 h-4 text-primary" />
            <p className="text-sm font-medium text-foreground">Nearest Medical Facility</p>
          </div>
          <p className="text-xs text-muted-foreground">
            BIMC Hospital Ubud • 15 minute drive
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            24/7 emergency care • English-speaking staff
          </p>
        </div>

        {/* Trust indicators */}
        <div className="flex items-center justify-center gap-6 pt-3 border-t border-border/50">
          {[
            { label: 'Clear' },
            { label: 'Calm' },
            { label: 'Caring' },
          ].map((item) => (
            <span key={item.label} className="text-xs font-medium text-primary">
              ✓ {item.label}
            </span>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
