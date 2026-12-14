import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Globe, Plane, Shield, MapPin, FileText, Upload, 
  CheckCircle, Clock, AlertCircle, ExternalLink, Info,
  Thermometer, Wifi, DollarSign, Users, ChevronRight,
  Download, Eye, Trash2, Plus
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

// Mock visa data - in production this would come from an API
const visaRequirements: Record<string, Record<string, { required: boolean; type: string; processingDays: number; documents: string[]; advisories?: string[] }>> = {
  'US': {
    'Indonesia': { 
      required: true, 
      type: 'Visa on Arrival', 
      processingDays: 0, 
      documents: ['Valid passport (6+ months)', 'Return ticket', 'Proof of accommodation'],
      advisories: ['VOA costs $35 USD', 'Stay up to 30 days']
    },
    'India': { 
      required: true, 
      type: 'e-Visa', 
      processingDays: 4, 
      documents: ['Passport photo', 'Valid passport', 'Travel itinerary'],
      advisories: ['Apply at least 4 days before travel']
    },
    'Iceland': { 
      required: false, 
      type: 'Visa Free', 
      processingDays: 0, 
      documents: ['Valid passport'],
      advisories: ['Part of Schengen area', '90-day limit in 180-day period']
    },
  }
};

const destinationInfo: Record<string, { climate: string; currency: string; connectivity: string; customs: string[]; safety: string }> = {
  'Indonesia': {
    climate: '🌡 Tropical (27-32°C year-round)',
    currency: '💵 Indonesian Rupiah (IDR) • $1 ≈ 15,700 IDR',
    connectivity: '📶 Good 4G coverage • Some resorts have WiFi',
    customs: [
      '🙏 Dress modestly at temples',
      '👐 Use right hand for giving/receiving',
      '🕉 Remove shoes before entering homes',
    ],
    safety: '✅ Generally safe for tourists'
  },
  'India': {
    climate: '🌡 Varies by region • Oct-Mar ideal',
    currency: '💵 Indian Rupee (INR) • $1 ≈ 83 INR',
    connectivity: '📶 Good coverage in cities • Variable in rural',
    customs: [
      '🙏 Namaste is common greeting',
      '👟 Remove shoes at sacred sites',
      '🍽 Eat with right hand traditionally',
    ],
    safety: '✅ Exercise normal precautions'
  },
  'Iceland': {
    climate: '🌡 Cold! (5-15°C summer, -5-5°C winter)',
    currency: '💵 Icelandic Króna (ISK) • Cards widely accepted',
    connectivity: '📶 Excellent coverage • Free WiFi common',
    customs: [
      '👞 Remove shoes indoors',
      '🧖 Shower before using pools',
      '🌍 Respect nature - stay on paths',
    ],
    safety: '✅ Very safe • Weather is main concern'
  }
};

interface UploadedDocument {
  id: string;
  name: string;
  type: 'passport' | 'ticket' | 'insurance' | 'consent' | 'other';
  uploadDate: string;
  expiryDate?: string;
}

interface TravelHubProps {
  retreatDestination?: string;
  passportCountry?: string;
}

export const TravelHub = ({ 
  retreatDestination = 'Indonesia',
  passportCountry = 'US' 
}: TravelHubProps) => {
  const [selectedTab, setSelectedTab] = useState('visa');
  const [selectedPassport, setSelectedPassport] = useState(passportCountry);
  const [selectedDestination, setSelectedDestination] = useState(retreatDestination);
  const [documents, setDocuments] = useState<UploadedDocument[]>([
    { id: '1', name: 'Passport - John Doe', type: 'passport', uploadDate: '2025-01-15', expiryDate: '2030-05-20' },
    { id: '2', name: 'Flight - JFK to DPS', type: 'ticket', uploadDate: '2025-01-20' },
  ]);

  const visaInfo = visaRequirements[selectedPassport]?.[selectedDestination];
  const destInfo = destinationInfo[selectedDestination];

  return (
    <Card className="border-border/50 shadow-sm">
      <CardHeader className="pb-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-100 to-blue-100 flex items-center justify-center">
            <Globe className="w-5 h-5 text-sky-600" />
          </div>
          <div>
            <CardTitle className="text-lg font-outfit">Global Travel Hub</CardTitle>
            <p className="text-xs text-muted-foreground mt-0.5">Everything you need in one place ✈️</p>
          </div>
        </div>
      </CardHeader>
      
      <CardContent>
        <Tabs value={selectedTab} onValueChange={setSelectedTab}>
          <TabsList className="grid w-full grid-cols-5 mb-4">
            <TabsTrigger value="visa" className="text-xs gap-1">
              <FileText className="w-3 h-3" /> Visa
            </TabsTrigger>
            <TabsTrigger value="flights" className="text-xs gap-1">
              <Plane className="w-3 h-3" /> Flights
            </TabsTrigger>
            <TabsTrigger value="insurance" className="text-xs gap-1">
              <Shield className="w-3 h-3" /> Insurance
            </TabsTrigger>
            <TabsTrigger value="destination" className="text-xs gap-1">
              <MapPin className="w-3 h-3" /> Info
            </TabsTrigger>
            <TabsTrigger value="documents" className="text-xs gap-1">
              <Upload className="w-3 h-3" /> Docs
            </TabsTrigger>
          </TabsList>

          {/* VISA TAB */}
          <TabsContent value="visa" className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-muted-foreground mb-1 block">🌎 Passport Country</label>
                <Select value={selectedPassport} onValueChange={setSelectedPassport}>
                  <SelectTrigger className="h-9">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="US">🇺🇸 United States</SelectItem>
                    <SelectItem value="UK">🇬🇧 United Kingdom</SelectItem>
                    <SelectItem value="CA">🇨🇦 Canada</SelectItem>
                    <SelectItem value="AU">🇦🇺 Australia</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-xs text-muted-foreground mb-1 block">📍 Retreat Location</label>
                <Select value={selectedDestination} onValueChange={setSelectedDestination}>
                  <SelectTrigger className="h-9">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Indonesia">🇮🇩 Indonesia (Bali)</SelectItem>
                    <SelectItem value="India">🇮🇳 India</SelectItem>
                    <SelectItem value="Iceland">🇮🇸 Iceland</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {visaInfo && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-3"
              >
                <div className={cn(
                  "p-4 rounded-xl border",
                  visaInfo.required ? "bg-amber-50 border-amber-200" : "bg-emerald-50 border-emerald-200"
                )}>
                  <div className="flex items-center gap-2 mb-2">
                    {visaInfo.required ? (
                      <AlertCircle className="w-5 h-5 text-amber-600" />
                    ) : (
                      <CheckCircle className="w-5 h-5 text-emerald-600" />
                    )}
                    <span className={cn(
                      "font-medium",
                      visaInfo.required ? "text-amber-700" : "text-emerald-700"
                    )}>
                      {visaInfo.required ? 'Visa Required' : 'No Visa Required'}
                    </span>
                    <Badge variant="secondary" className="text-xs">
                      {visaInfo.type}
                    </Badge>
                  </div>
                  
                  {visaInfo.processingDays > 0 && (
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                      <Clock className="w-4 h-4" />
                      Processing time: ~{visaInfo.processingDays} days
                    </div>
                  )}

                  <div className="space-y-2">
                    <p className="text-xs font-medium text-foreground">Documents Needed:</p>
                    {visaInfo.documents.map((doc, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <CheckCircle className="w-3 h-3 text-emerald-500" />
                        {doc}
                      </div>
                    ))}
                  </div>

                  {visaInfo.advisories && (
                    <div className="mt-3 pt-3 border-t border-border/50">
                      <p className="text-xs font-medium text-foreground mb-2">Travel Advisories:</p>
                      {visaInfo.advisories.map((adv, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs text-muted-foreground">
                          <Info className="w-3 h-3 text-sky-500" />
                          {adv}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <Button variant="outline" className="w-full gap-2" onClick={() => toast.info('Connecting you with visa support...')}>
                  <ExternalLink className="w-4 h-4" />
                  Need help with visa documents?
                </Button>
              </motion.div>
            )}
          </TabsContent>

          {/* FLIGHTS TAB */}
          <TabsContent value="flights" className="space-y-4">
            <div className="p-4 rounded-xl border border-dashed border-muted-foreground/30 text-center">
              <Plane className="w-8 h-8 mx-auto text-muted-foreground mb-2" />
              <p className="text-sm text-muted-foreground mb-3">Add your flight details</p>
              <Button variant="outline" size="sm" className="gap-2" onClick={() => toast.info('Opening flight booking form...')}>
                <Plus className="w-4 h-4" />
                Add Flight Booking
              </Button>
            </div>

            <div className="space-y-3">
              <div className="p-3 rounded-lg bg-muted/50 border border-border">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-sky-100 flex items-center justify-center">
                      <Plane className="w-4 h-4 text-sky-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">JFK → DPS</p>
                      <p className="text-xs text-muted-foreground">Singapore Airlines</p>
                    </div>
                  </div>
                  <Badge className="bg-emerald-100 text-emerald-700">Confirmed</Badge>
                </div>
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <span>Mar 14, 2025 • 10:30 AM</span>
                  <span>~23h total</span>
                </div>
              </div>

              <div className="p-3 rounded-lg bg-muted/50 border border-border">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-violet-100 flex items-center justify-center">
                      <Plane className="w-4 h-4 text-violet-600 rotate-180" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">DPS → JFK</p>
                      <p className="text-xs text-muted-foreground">Singapore Airlines</p>
                    </div>
                  </div>
                  <Badge className="bg-emerald-100 text-emerald-700">Confirmed</Badge>
                </div>
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <span>Mar 22, 2025 • 11:45 PM</span>
                  <span>~24h total</span>
                </div>
              </div>
            </div>

            <div className="text-xs text-muted-foreground text-center pt-2">
              🕒 Local time in Bali: UTC+8 (13 hours ahead of EST)
            </div>
          </TabsContent>

          {/* INSURANCE TAB */}
          <TabsContent value="insurance" className="space-y-4">
            <div className="p-4 rounded-xl bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-200">
              <div className="flex items-center gap-2 mb-3">
                <Shield className="w-5 h-5 text-emerald-600" />
                <span className="font-medium text-emerald-700">Travel Insurance Recommended</span>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Protect your wellness journey with comprehensive coverage for medical emergencies, trip cancellation, and more.
              </p>
              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle className="w-4 h-4 text-emerald-500" />
                  Medical emergencies & evacuation
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle className="w-4 h-4 text-emerald-500" />
                  Trip cancellation protection
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle className="w-4 h-4 text-emerald-500" />
                  Lost baggage coverage
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle className="w-4 h-4 text-emerald-500" />
                  24/7 assistance hotline
                </div>
              </div>
              <Button className="w-full gap-2" onClick={() => toast.info('Showing insurance partner options...')}>
                View Partner Insurance Options
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>

            <p className="text-xs text-muted-foreground text-center">
              Insurance is recommended but not required for most retreats
            </p>
          </TabsContent>

          {/* DESTINATION INFO TAB */}
          <TabsContent value="destination" className="space-y-4">
            {destInfo && (
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-lg bg-muted/50 border border-border">
                    <Thermometer className="w-4 h-4 text-orange-500 mb-1" />
                    <p className="text-xs text-muted-foreground">Climate</p>
                    <p className="text-sm font-medium">{destInfo.climate}</p>
                  </div>
                  <div className="p-3 rounded-lg bg-muted/50 border border-border">
                    <DollarSign className="w-4 h-4 text-emerald-500 mb-1" />
                    <p className="text-xs text-muted-foreground">Currency</p>
                    <p className="text-sm font-medium">{destInfo.currency}</p>
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-muted/50 border border-border">
                  <Wifi className="w-4 h-4 text-sky-500 mb-1" />
                  <p className="text-xs text-muted-foreground">Connectivity</p>
                  <p className="text-sm">{destInfo.connectivity}</p>
                </div>

                <div className="p-3 rounded-lg bg-muted/50 border border-border">
                  <Users className="w-4 h-4 text-violet-500 mb-2" />
                  <p className="text-xs text-muted-foreground mb-2">Culture Tips</p>
                  <div className="space-y-1">
                    {destInfo.customs.map((tip, i) => (
                      <p key={i} className="text-sm">{tip}</p>
                    ))}
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200">
                  <p className="text-sm font-medium text-emerald-700">{destInfo.safety}</p>
                </div>

                <p className="text-xs text-muted-foreground italic text-center">
                  "Bali temples require shoulder covering — consider packing a scarf 🌺"
                </p>
              </div>
            )}
          </TabsContent>

          {/* DOCUMENTS TAB */}
          <TabsContent value="documents" className="space-y-4">
            <Button variant="outline" className="w-full gap-2 border-dashed" onClick={() => toast.info('Opening document upload...')}>
              <Upload className="w-4 h-4" />
              Upload Document
            </Button>

            <div className="space-y-2">
              {documents.map((doc) => (
                <motion.div
                  key={doc.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-center justify-between p-3 rounded-lg bg-muted/50 border border-border"
                >
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "w-8 h-8 rounded-lg flex items-center justify-center",
                      doc.type === 'passport' && "bg-sky-100",
                      doc.type === 'ticket' && "bg-violet-100",
                      doc.type === 'insurance' && "bg-emerald-100",
                      doc.type === 'consent' && "bg-amber-100",
                    )}>
                      <FileText className={cn(
                        "w-4 h-4",
                        doc.type === 'passport' && "text-sky-600",
                        doc.type === 'ticket' && "text-violet-600",
                        doc.type === 'insurance' && "text-emerald-600",
                        doc.type === 'consent' && "text-amber-600",
                      )} />
                    </div>
                    <div>
                      <p className="text-sm font-medium">{doc.name}</p>
                      <p className="text-xs text-muted-foreground">
                        Uploaded {doc.uploadDate}
                        {doc.expiryDate && ` • Expires ${doc.expiryDate}`}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <Eye className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <Download className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="p-3 rounded-lg bg-sky-50 border border-sky-200">
              <p className="text-xs text-sky-700 flex items-center gap-2">
                <Shield className="w-4 h-4" />
                Your documents are encrypted and securely stored
              </p>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};
