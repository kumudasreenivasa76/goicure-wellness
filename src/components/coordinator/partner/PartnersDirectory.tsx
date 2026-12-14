import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Building2, Search, Filter, MapPin, Star, TrendingUp, TrendingDown,
  Eye, MessageSquare, MoreVertical, ChevronRight, Users, Calendar,
  DollarSign, CheckCircle, AlertTriangle, Phone, Mail, Globe
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

interface Partner {
  id: string;
  name: string;
  type: 'Retreat' | 'Clinic' | 'Wellness Center';
  location: string;
  country: string;
  tier: 'Free' | 'Growth' | 'Pro' | 'Enterprise';
  rating: number;
  reviewCount: number;
  conversionRate: number;
  trend: 'up' | 'down' | 'stable';
  status: 'active' | 'pending' | 'suspended';
  complianceStatus: 'compliant' | 'expiring' | 'issue';
  totalBookings: number;
  revenue: number;
  joinedDate: string;
}

const partners: Partner[] = [
  { id: '1', name: 'Bali Wellness Sanctuary', type: 'Retreat', location: 'Ubud', country: 'Indonesia', tier: 'Pro', rating: 4.9, reviewCount: 234, conversionRate: 8.2, trend: 'up', status: 'active', complianceStatus: 'compliant', totalBookings: 156, revenue: 45200, joinedDate: 'Jan 2024' },
  { id: '2', name: 'Kerala Ayurveda Center', type: 'Clinic', location: 'Kochi', country: 'India', tier: 'Growth', rating: 4.7, reviewCount: 189, conversionRate: 6.5, trend: 'up', status: 'active', complianceStatus: 'compliant', totalBookings: 98, revenue: 32100, joinedDate: 'Mar 2024' },
  { id: '3', name: 'Swiss Mountain Retreat', type: 'Retreat', location: 'Zermatt', country: 'Switzerland', tier: 'Pro', rating: 4.8, reviewCount: 156, conversionRate: 5.8, trend: 'down', status: 'active', complianceStatus: 'expiring', totalBookings: 87, revenue: 28900, joinedDate: 'Feb 2024' },
  { id: '4', name: 'Costa Rica Detox', type: 'Wellness Center', location: 'Nosara', country: 'Costa Rica', tier: 'Free', rating: 4.5, reviewCount: 78, conversionRate: 4.2, trend: 'up', status: 'active', complianceStatus: 'compliant', totalBookings: 45, revenue: 18500, joinedDate: 'Apr 2024' },
  { id: '5', name: 'Sedona Healing Center', type: 'Clinic', location: 'Sedona', country: 'USA', tier: 'Growth', rating: 4.6, reviewCount: 112, conversionRate: 5.1, trend: 'stable', status: 'active', complianceStatus: 'issue', totalBookings: 67, revenue: 24300, joinedDate: 'Jan 2024' },
  { id: '6', name: 'Tulum Yoga Collective', type: 'Retreat', location: 'Tulum', country: 'Mexico', tier: 'Pro', rating: 4.8, reviewCount: 203, conversionRate: 7.3, trend: 'up', status: 'active', complianceStatus: 'compliant', totalBookings: 134, revenue: 38700, joinedDate: 'Dec 2023' },
];

export function PartnersDirectory() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPartner, setSelectedPartner] = useState<Partner | null>(null);
  const [filterType, setFilterType] = useState('all');
  const [filterTier, setFilterTier] = useState('all');

  const filteredPartners = partners.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         p.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = filterType === 'all' || p.type === filterType;
    const matchesTier = filterTier === 'all' || p.tier === filterTier;
    return matchesSearch && matchesType && matchesTier;
  });

  return (
    <div className="space-y-6">
      {/* Header & Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search partners..." 
            className="pl-9"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Select value={filterType} onValueChange={setFilterType}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="Retreat">Retreat</SelectItem>
            <SelectItem value="Clinic">Clinic</SelectItem>
            <SelectItem value="Wellness Center">Wellness Center</SelectItem>
          </SelectContent>
        </Select>
        <Select value={filterTier} onValueChange={setFilterTier}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Tier" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Tiers</SelectItem>
            <SelectItem value="Free">Free</SelectItem>
            <SelectItem value="Growth">Growth</SelectItem>
            <SelectItem value="Pro">Pro</SelectItem>
            <SelectItem value="Enterprise">Enterprise</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Partner List */}
        <div className="lg:col-span-2 space-y-4">
          {filteredPartners.map((partner, i) => (
            <motion.div
              key={partner.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Card 
                className={cn(
                  "border-border/50 hover:shadow-md transition-all cursor-pointer",
                  selectedPartner?.id === partner.id && "ring-2 ring-primary"
                )}
                onClick={() => setSelectedPartner(partner)}
              >
                <CardContent className="p-4">
                  <div className="flex items-start gap-4">
                    <Avatar className="h-14 w-14 rounded-xl">
                      <AvatarFallback className="rounded-xl bg-primary/10 text-primary">
                        {partner.name.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold truncate">{partner.name}</h3>
                        <Badge variant="outline" className="text-[10px]">{partner.type}</Badge>
                        <Badge className={cn(
                          "text-[10px]",
                          partner.tier === 'Pro' && "bg-purple-100 text-purple-700",
                          partner.tier === 'Growth' && "bg-blue-100 text-blue-700",
                          partner.tier === 'Enterprise' && "bg-amber-100 text-amber-700",
                          partner.tier === 'Free' && "bg-slate-100 text-slate-600"
                        )}>
                          {partner.tier}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {partner.location}, {partner.country}
                      </p>
                      <div className="flex items-center gap-4 mt-2">
                        <div className="flex items-center gap-1 text-sm">
                          <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                          <span className="font-medium">{partner.rating}</span>
                          <span className="text-muted-foreground">({partner.reviewCount})</span>
                        </div>
                        <div className="flex items-center gap-1 text-sm">
                          {partner.trend === 'up' ? (
                            <TrendingUp className="h-4 w-4 text-emerald-500" />
                          ) : partner.trend === 'down' ? (
                            <TrendingDown className="h-4 w-4 text-rose-500" />
                          ) : (
                            <div className="h-4 w-4 text-slate-400">—</div>
                          )}
                          <span className="font-medium">{partner.conversionRate}%</span>
                          <span className="text-muted-foreground text-xs">conv.</span>
                        </div>
                        <Badge variant="outline" className={cn(
                          "text-[10px]",
                          partner.complianceStatus === 'compliant' && "border-emerald-300 text-emerald-700",
                          partner.complianceStatus === 'expiring' && "border-amber-300 text-amber-700",
                          partner.complianceStatus === 'issue' && "border-rose-300 text-rose-700"
                        )}>
                          {partner.complianceStatus === 'compliant' && <CheckCircle className="h-3 w-3 mr-1" />}
                          {partner.complianceStatus === 'expiring' && <AlertTriangle className="h-3 w-3 mr-1" />}
                          {partner.complianceStatus === 'issue' && <AlertTriangle className="h-3 w-3 mr-1" />}
                          {partner.complianceStatus}
                        </Badge>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-emerald-600">${partner.revenue.toLocaleString()}</p>
                      <p className="text-xs text-muted-foreground">{partner.totalBookings} bookings</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Partner Detail Panel */}
        <div className="lg:col-span-1">
          {selectedPartner ? (
            <Card className="border-border/50 sticky top-6">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base">Partner Details</CardTitle>
                  <Button variant="ghost" size="icon">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <Avatar className="h-16 w-16 rounded-xl">
                    <AvatarFallback className="rounded-xl bg-primary/10 text-primary text-xl">
                      {selectedPartner.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold">{selectedPartner.name}</h3>
                    <p className="text-sm text-muted-foreground">{selectedPartner.type}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-lg bg-muted/50">
                    <p className="text-xs text-muted-foreground">Revenue</p>
                    <p className="text-lg font-bold">${selectedPartner.revenue.toLocaleString()}</p>
                  </div>
                  <div className="p-3 rounded-lg bg-muted/50">
                    <p className="text-xs text-muted-foreground">Bookings</p>
                    <p className="text-lg font-bold">{selectedPartner.totalBookings}</p>
                  </div>
                  <div className="p-3 rounded-lg bg-muted/50">
                    <p className="text-xs text-muted-foreground">Rating</p>
                    <p className="text-lg font-bold flex items-center gap-1">
                      <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                      {selectedPartner.rating}
                    </p>
                  </div>
                  <div className="p-3 rounded-lg bg-muted/50">
                    <p className="text-xs text-muted-foreground">Conversion</p>
                    <p className="text-lg font-bold">{selectedPartner.conversionRate}%</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    {selectedPartner.location}, {selectedPartner.country}
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    Joined {selectedPartner.joinedDate}
                  </div>
                </div>

                <div className="space-y-2 pt-2">
                  <Button className="w-full gap-2" onClick={() => toast.success('Opening partner profile...')}>
                    <Eye className="h-4 w-4" />
                    View Full Profile
                  </Button>
                  <Button variant="outline" className="w-full gap-2" onClick={() => toast.success('Opening message composer...')}>
                    <MessageSquare className="h-4 w-4" />
                    Send Message
                  </Button>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm" className="flex-1 gap-1" onClick={() => toast.info('Calling partner...')}>
                      <Phone className="h-3 w-3" />
                      Call
                    </Button>
                    <Button variant="ghost" size="sm" className="flex-1 gap-1" onClick={() => toast.info('Opening email...')}>
                      <Mail className="h-3 w-3" />
                      Email
                    </Button>
                    <Button variant="ghost" size="sm" className="flex-1 gap-1" onClick={() => toast.info('Opening website...')}>
                      <Globe className="h-3 w-3" />
                      Web
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card className="border-border/50 p-8 text-center">
              <Building2 className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">Select a partner to view details</p>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
