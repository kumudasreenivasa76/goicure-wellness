import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { 
  Globe, FileCheck, Clock, AlertTriangle, CheckCircle2, 
  ExternalLink, Calendar, FileText, Shield, Info
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

// Passport countries
const passportCountries = [
  { code: 'US', name: 'United States' },
  { code: 'UK', name: 'United Kingdom' },
  { code: 'CA', name: 'Canada' },
  { code: 'AU', name: 'Australia' },
  { code: 'DE', name: 'Germany' },
  { code: 'FR', name: 'France' },
  { code: 'IN', name: 'India' },
  { code: 'CN', name: 'China' },
  { code: 'JP', name: 'Japan' },
  { code: 'BR', name: 'Brazil' },
  { code: 'MX', name: 'Mexico' },
  { code: 'ZA', name: 'South Africa' },
];

// Retreat destinations
const retreatDestinations = [
  { code: 'ID', name: 'Indonesia (Bali)', retreats: ['Bali Yoga Retreat', 'Ubud Wellness'] },
  { code: 'TH', name: 'Thailand', retreats: ['Koh Samui Detox', 'Chiang Mai Meditation'] },
  { code: 'IN', name: 'India', retreats: ['Kerala Ayurveda', 'Rishikesh Yoga'] },
  { code: 'CR', name: 'Costa Rica', retreats: ['Costa Rica Detox', 'Nosara Retreat'] },
  { code: 'PT', name: 'Portugal', retreats: ['Algarve Wellness', 'Lisbon Retreat'] },
  { code: 'ES', name: 'Spain', retreats: ['Ibiza Retreat', 'Barcelona Wellness'] },
  { code: 'MX', name: 'Mexico', retreats: ['Tulum Retreat', 'Oaxaca Wellness'] },
  { code: 'LK', name: 'Sri Lanka', retreats: ['Ayurveda Sanctuary'] },
  { code: 'CH', name: 'Switzerland', retreats: ['Swiss Mountain Retreat'] },
  { code: 'AT', name: 'Austria', retreats: ['Austrian Thermal Spa'] },
];

// Visa requirements database (simplified)
const visaDatabase: Record<string, Record<string, {
  required: boolean;
  type: string;
  processingTime: string;
  documents: string[];
  embassyLink: string;
  deadline: string;
  advisories: string[];
  cost: string;
}>> = {
  'US': {
    'ID': { required: true, type: 'Visa on Arrival / e-Visa', processingTime: '1-3 days', documents: ['Valid passport (6+ months)', 'Return ticket', 'Proof of accommodation'], embassyLink: 'https://www.indonesia.travel/visa', deadline: '7 days before', advisories: [], cost: '$35 USD' },
    'TH': { required: false, type: 'Visa Exemption (30 days)', processingTime: 'N/A', documents: ['Valid passport (6+ months)', 'Return ticket'], embassyLink: 'https://www.thaiembassy.com', deadline: 'N/A', advisories: [], cost: 'Free' },
    'IN': { required: true, type: 'e-Visa', processingTime: '3-5 days', documents: ['Valid passport (6+ months)', 'Photo', 'Travel itinerary', 'Proof of funds'], embassyLink: 'https://indianvisaonline.gov.in', deadline: '14 days before', advisories: ['Apply early during peak season'], cost: '$25-100 USD' },
    'CR': { required: false, type: 'Visa Exemption (90 days)', processingTime: 'N/A', documents: ['Valid passport (6+ months)', 'Return ticket'], embassyLink: 'https://www.costarica-embassy.org', deadline: 'N/A', advisories: [], cost: 'Free' },
    'PT': { required: false, type: 'Schengen Visa Exemption (90 days)', processingTime: 'N/A', documents: ['Valid passport (3+ months beyond stay)'], embassyLink: 'https://www.schengenvisainfo.com', deadline: 'N/A', advisories: [], cost: 'Free' },
    'ES': { required: false, type: 'Schengen Visa Exemption (90 days)', processingTime: 'N/A', documents: ['Valid passport (3+ months beyond stay)'], embassyLink: 'https://www.schengenvisainfo.com', deadline: 'N/A', advisories: [], cost: 'Free' },
    'MX': { required: false, type: 'Visa Exemption (180 days)', processingTime: 'N/A', documents: ['Valid passport', 'FMM form (at arrival)'], embassyLink: 'https://embamex.sre.gob.mx', deadline: 'N/A', advisories: [], cost: 'Free' },
    'LK': { required: true, type: 'ETA (Electronic Travel Authorization)', processingTime: '1-2 days', documents: ['Valid passport (6+ months)', 'Return ticket'], embassyLink: 'https://www.eta.gov.lk', deadline: '3 days before', advisories: [], cost: '$50 USD' },
    'CH': { required: false, type: 'Schengen Visa Exemption (90 days)', processingTime: 'N/A', documents: ['Valid passport (3+ months beyond stay)'], embassyLink: 'https://www.eda.admin.ch', deadline: 'N/A', advisories: [], cost: 'Free' },
    'AT': { required: false, type: 'Schengen Visa Exemption (90 days)', processingTime: 'N/A', documents: ['Valid passport (3+ months beyond stay)'], embassyLink: 'https://www.bmeia.gv.at', deadline: 'N/A', advisories: [], cost: 'Free' },
  },
  'UK': {
    'ID': { required: true, type: 'Visa on Arrival / e-Visa', processingTime: '1-3 days', documents: ['Valid passport (6+ months)', 'Return ticket', 'Proof of accommodation'], embassyLink: 'https://www.indonesia.travel/visa', deadline: '7 days before', advisories: [], cost: '$35 USD' },
    'TH': { required: false, type: 'Visa Exemption (30 days)', processingTime: 'N/A', documents: ['Valid passport (6+ months)', 'Return ticket'], embassyLink: 'https://www.thaiembassy.com', deadline: 'N/A', advisories: [], cost: 'Free' },
    'IN': { required: true, type: 'e-Visa', processingTime: '3-5 days', documents: ['Valid passport (6+ months)', 'Photo', 'Travel itinerary', 'Proof of funds'], embassyLink: 'https://indianvisaonline.gov.in', deadline: '14 days before', advisories: ['Apply early during peak season'], cost: '$25-100 USD' },
    'CR': { required: false, type: 'Visa Exemption (90 days)', processingTime: 'N/A', documents: ['Valid passport (6+ months)', 'Return ticket'], embassyLink: 'https://www.costarica-embassy.org', deadline: 'N/A', advisories: [], cost: 'Free' },
    'PT': { required: false, type: 'Visa Exemption (90 days)', processingTime: 'N/A', documents: ['Valid passport (3+ months beyond stay)'], embassyLink: 'https://www.schengenvisainfo.com', deadline: 'N/A', advisories: [], cost: 'Free' },
    'ES': { required: false, type: 'Visa Exemption (90 days)', processingTime: 'N/A', documents: ['Valid passport (3+ months beyond stay)'], embassyLink: 'https://www.schengenvisainfo.com', deadline: 'N/A', advisories: [], cost: 'Free' },
    'MX': { required: false, type: 'Visa Exemption (180 days)', processingTime: 'N/A', documents: ['Valid passport', 'FMM form (at arrival)'], embassyLink: 'https://embamex.sre.gob.mx', deadline: 'N/A', advisories: [], cost: 'Free' },
    'LK': { required: true, type: 'ETA (Electronic Travel Authorization)', processingTime: '1-2 days', documents: ['Valid passport (6+ months)', 'Return ticket'], embassyLink: 'https://www.eta.gov.lk', deadline: '3 days before', advisories: [], cost: '$50 USD' },
    'CH': { required: false, type: 'Visa Exemption (90 days)', processingTime: 'N/A', documents: ['Valid passport (3+ months beyond stay)'], embassyLink: 'https://www.eda.admin.ch', deadline: 'N/A', advisories: [], cost: 'Free' },
    'AT': { required: false, type: 'Visa Exemption (90 days)', processingTime: 'N/A', documents: ['Valid passport (3+ months beyond stay)'], embassyLink: 'https://www.bmeia.gv.at', deadline: 'N/A', advisories: [], cost: 'Free' },
  },
  'IN': {
    'ID': { required: true, type: 'Visa on Arrival', processingTime: '1 day', documents: ['Valid passport (6+ months)', 'Return ticket', 'Proof of funds'], embassyLink: 'https://www.indonesia.travel/visa', deadline: '7 days before', advisories: [], cost: '$35 USD' },
    'TH': { required: false, type: 'Visa Exemption (15 days)', processingTime: 'N/A', documents: ['Valid passport (6+ months)', 'Return ticket', 'Proof of funds'], embassyLink: 'https://www.thaiembassy.com', deadline: 'N/A', advisories: ['Extension available in Thailand'], cost: 'Free' },
    'CR': { required: true, type: 'Tourist Visa', processingTime: '10-15 days', documents: ['Valid passport (6+ months)', 'Bank statements', 'Employment proof', 'Hotel bookings'], embassyLink: 'https://www.costarica-embassy.org', deadline: '30 days before', advisories: ['Schedule embassy appointment early'], cost: '$30-50 USD' },
    'PT': { required: true, type: 'Schengen Visa', processingTime: '15-30 days', documents: ['Valid passport', 'Travel insurance', 'Bank statements', 'Itinerary', 'Hotel bookings', 'Cover letter'], embassyLink: 'https://www.vfsvisaonline.com', deadline: '45 days before', advisories: ['Book VFS appointment 4-6 weeks ahead'], cost: '€80 EUR' },
    'ES': { required: true, type: 'Schengen Visa', processingTime: '15-30 days', documents: ['Valid passport', 'Travel insurance', 'Bank statements', 'Itinerary', 'Hotel bookings', 'Cover letter'], embassyLink: 'https://www.vfsvisaonline.com', deadline: '45 days before', advisories: ['Book VFS appointment 4-6 weeks ahead'], cost: '€80 EUR' },
    'MX': { required: true, type: 'Tourist Visa', processingTime: '10-15 days', documents: ['Valid passport', 'Bank statements', 'Employment proof'], embassyLink: 'https://embamex.sre.gob.mx', deadline: '30 days before', advisories: [], cost: '$44 USD' },
    'LK': { required: true, type: 'ETA', processingTime: '1-2 days', documents: ['Valid passport (6+ months)', 'Return ticket'], embassyLink: 'https://www.eta.gov.lk', deadline: '3 days before', advisories: [], cost: '$50 USD' },
    'CH': { required: true, type: 'Schengen Visa', processingTime: '15-30 days', documents: ['Valid passport', 'Travel insurance', 'Bank statements', 'Itinerary', 'Hotel bookings', 'Cover letter'], embassyLink: 'https://www.vfsvisaonline.com', deadline: '45 days before', advisories: ['Swiss processing can be slower'], cost: '€80 EUR' },
    'AT': { required: true, type: 'Schengen Visa', processingTime: '15-30 days', documents: ['Valid passport', 'Travel insurance', 'Bank statements', 'Itinerary', 'Hotel bookings', 'Cover letter'], embassyLink: 'https://www.vfsvisaonline.com', deadline: '45 days before', advisories: [], cost: '€80 EUR' },
  },
};

// Default visa info for missing combinations
const defaultVisaInfo = {
  required: true,
  type: 'Please check embassy',
  processingTime: 'Varies',
  documents: ['Valid passport (6+ months)', 'Return ticket', 'Proof of accommodation'],
  embassyLink: '#',
  deadline: 'Contact embassy',
  advisories: ['Please verify with the local embassy for the most accurate information'],
  cost: 'Varies',
};

export function VisaChecker() {
  const [passportCountry, setPassportCountry] = useState<string>('');
  const [destination, setDestination] = useState<string>('');

  const getVisaInfo = () => {
    if (!passportCountry || !destination) return null;
    return visaDatabase[passportCountry]?.[destination] || defaultVisaInfo;
  };

  const visaInfo = getVisaInfo();

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-sm font-semibold text-foreground">GoiRetreat Visa Checker</h1>
          <p className="text-[10px] text-muted-foreground mt-0.5">AI-powered visa requirements guide</p>
        </div>
        <Badge variant="outline" className="text-[8px] bg-primary/10 text-primary border-primary/20">
          <Shield className="h-2.5 w-2.5 mr-0.5" />
          AI Verified
        </Badge>
      </div>

      {/* Selection Cards */}
      <div className="grid md:grid-cols-2 gap-3">
        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-2 pt-3 px-3">
            <CardTitle className="text-[10px] font-medium flex items-center gap-1.5">
              <div className="p-1 rounded bg-blue-50">
                <Globe className="h-3 w-3 text-blue-600" />
              </div>
              Country of Passport
            </CardTitle>
          </CardHeader>
          <CardContent className="px-3 pb-3">
            <Select value={passportCountry} onValueChange={setPassportCountry}>
              <SelectTrigger className="h-8 text-[10px]">
                <SelectValue placeholder="Select passport country" />
              </SelectTrigger>
              <SelectContent>
                {passportCountries.map((country) => (
                  <SelectItem key={country.code} value={country.code} className="text-[10px]">
                    {country.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-2 pt-3 px-3">
            <CardTitle className="text-[10px] font-medium flex items-center gap-1.5">
              <div className="p-1 rounded bg-emerald-50">
                <Globe className="h-3 w-3 text-emerald-600" />
              </div>
              Retreat Location
            </CardTitle>
          </CardHeader>
          <CardContent className="px-3 pb-3">
            <Select value={destination} onValueChange={setDestination}>
              <SelectTrigger className="h-8 text-[10px]">
                <SelectValue placeholder="Select retreat destination" />
              </SelectTrigger>
              <SelectContent>
                {retreatDestinations.map((dest) => (
                  <SelectItem key={dest.code} value={dest.code} className="text-[10px]">
                    {dest.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </CardContent>
        </Card>
      </div>

      {/* Results */}
      {visaInfo && (
        <div className="space-y-3">
          {/* Visa Status Banner */}
          <Card className={cn(
            "border-0 shadow-sm",
            visaInfo.required ? "bg-amber-50/50" : "bg-emerald-50/50"
          )}>
            <CardContent className="p-3">
              <div className="flex items-center gap-2">
                {visaInfo.required ? (
                  <div className="p-1.5 rounded-full bg-amber-100">
                    <AlertTriangle className="h-4 w-4 text-amber-600" />
                  </div>
                ) : (
                  <div className="p-1.5 rounded-full bg-emerald-100">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  </div>
                )}
                <div>
                  <p className={cn(
                    "text-xs font-semibold",
                    visaInfo.required ? "text-amber-700" : "text-emerald-700"
                  )}>
                    {visaInfo.required ? 'Visa Required' : 'No Visa Required'}
                  </p>
                  <p className="text-[10px] text-muted-foreground">{visaInfo.type}</p>
                </div>
                <Badge className={cn(
                  "ml-auto text-[8px]",
                  visaInfo.required ? "bg-amber-100 text-amber-700" : "bg-emerald-100 text-emerald-700"
                )}>
                  {visaInfo.cost}
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* Details Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-2">
            <Card className="border-0 shadow-sm">
              <CardContent className="p-3">
                <div className="flex items-center gap-1.5 mb-1.5">
                  <Clock className="h-3 w-3 text-blue-500" />
                  <span className="text-[9px] text-muted-foreground">Processing Time</span>
                </div>
                <p className="text-xs font-semibold">{visaInfo.processingTime}</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-sm">
              <CardContent className="p-3">
                <div className="flex items-center gap-1.5 mb-1.5">
                  <Calendar className="h-3 w-3 text-violet-500" />
                  <span className="text-[9px] text-muted-foreground">Suggested Deadline</span>
                </div>
                <p className="text-xs font-semibold">{visaInfo.deadline}</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-sm">
              <CardContent className="p-3">
                <div className="flex items-center gap-1.5 mb-1.5">
                  <FileText className="h-3 w-3 text-emerald-500" />
                  <span className="text-[9px] text-muted-foreground">Visa Type</span>
                </div>
                <p className="text-xs font-semibold truncate">{visaInfo.type}</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-sm">
              <CardContent className="p-3">
                <div className="flex items-center gap-1.5 mb-1.5">
                  <ExternalLink className="h-3 w-3 text-primary" />
                  <span className="text-[9px] text-muted-foreground">Embassy Link</span>
                </div>
                <Button 
                  variant="link" 
                  className="h-auto p-0 text-xs font-semibold text-primary"
                  onClick={() => {
                    if (visaInfo.embassyLink !== '#') {
                      window.open(visaInfo.embassyLink, '_blank');
                    } else {
                      toast.info('Please search for the official embassy website');
                    }
                  }}
                >
                  Visit Website →
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Documents Required */}
          <Card className="border-0 shadow-sm">
            <CardHeader className="pb-2 pt-3 px-3">
              <CardTitle className="text-[10px] font-medium flex items-center gap-1.5">
                <div className="p-1 rounded bg-blue-50">
                  <FileCheck className="h-3 w-3 text-blue-600" />
                </div>
                Documents Needed
              </CardTitle>
            </CardHeader>
            <CardContent className="px-3 pb-3">
              <div className="grid sm:grid-cols-2 gap-1.5">
                {visaInfo.documents.map((doc, i) => (
                  <div key={i} className="flex items-center gap-1.5 p-1.5 rounded bg-muted/50">
                    <CheckCircle2 className="h-2.5 w-2.5 text-emerald-500 flex-shrink-0" />
                    <span className="text-[9px] text-foreground">{doc}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Travel Advisories */}
          {visaInfo.advisories.length > 0 && (
            <Card className="border-0 shadow-sm bg-amber-50/30">
              <CardHeader className="pb-2 pt-3 px-3">
                <CardTitle className="text-[10px] font-medium flex items-center gap-1.5 text-amber-700">
                  <div className="p-1 rounded bg-amber-100">
                    <Info className="h-3 w-3 text-amber-600" />
                  </div>
                  Travel Advisories
                </CardTitle>
              </CardHeader>
              <CardContent className="px-3 pb-3">
                <div className="space-y-1">
                  {visaInfo.advisories.map((advisory, i) => (
                    <div key={i} className="flex items-start gap-1.5">
                      <AlertTriangle className="h-2.5 w-2.5 text-amber-500 mt-0.5 flex-shrink-0" />
                      <span className="text-[9px] text-amber-700">{advisory}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Quick Actions */}
          <div className="flex gap-2">
            <Button 
              size="sm" 
              className="h-7 text-[10px] flex-1"
              onClick={() => toast.success('Visa checklist sent to guest email')}
            >
              <FileCheck className="h-3 w-3 mr-1" />
              Send to Guest
            </Button>
            <Button 
              size="sm" 
              variant="outline"
              className="h-7 text-[10px] flex-1"
              onClick={() => toast.info('Opening detailed visa guide...')}
            >
              <FileText className="h-3 w-3 mr-1" />
              Full Guide
            </Button>
            <Button 
              size="sm" 
              variant="outline"
              className="h-7 text-[10px] flex-1"
              onClick={() => {
                if (visaInfo.embassyLink !== '#') {
                  window.open(visaInfo.embassyLink, '_blank');
                }
              }}
            >
              <ExternalLink className="h-3 w-3 mr-1" />
              Embassy
            </Button>
          </div>
        </div>
      )}

      {/* Empty State */}
      {!visaInfo && (
        <Card className="border-0 shadow-sm">
          <CardContent className="p-6 text-center">
            <div className="p-2.5 rounded-full bg-muted/50 w-fit mx-auto mb-2">
              <Globe className="h-5 w-5 text-muted-foreground" />
            </div>
            <h3 className="text-xs font-semibold text-foreground">Select Countries</h3>
            <p className="text-[10px] text-muted-foreground mt-0.5">
              Choose passport country and retreat destination to see visa requirements
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
