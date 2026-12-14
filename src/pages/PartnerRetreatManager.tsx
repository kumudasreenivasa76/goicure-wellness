import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { 
  Plus,
  Save,
  Send,
  Eye,
  Edit,
  Trash2,
  MapPin,
  Calendar,
  Users,
  DollarSign,
  Star,
  Upload,
  Image,
  FileText,
  CheckCircle,
  Clock,
  AlertCircle,
  XCircle,
  Filter,
  Search,
  BarChart3
} from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

const PartnerRetreatManager = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('my-retreats');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  
  // Mock data for partner's retreats
  const retreats = [
    {
      id: 1,
      name: '7-Day Mindfulness & Healing Retreat',
      location: 'Rishikesh, India',
      price: 1299,
      duration: '7 days',
      capacity: 20,
      status: 'published',
      bookings: 15,
      views: 1247,
      rating: 4.8,
      reviews: 23,
      submittedDate: '2024-01-15',
      lastModified: '2024-03-10'
    },
    {
      id: 2,
      name: 'Ayurvedic Detox & Rejuvenation',
      location: 'Kerala, India',
      price: 1899,
      duration: '10 days',
      capacity: 12,
      status: 'pending',
      bookings: 0,
      views: 0,
      rating: 0,
      reviews: 0,
      submittedDate: '2024-03-20',
      lastModified: '2024-03-20'
    },
    {
      id: 3,
      name: 'Mountain Yoga & Nature Immersion',
      location: 'Swiss Alps, Switzerland',
      price: 1799,
      duration: '6 days',
      capacity: 18,
      status: 'draft',
      bookings: 0,
      views: 0,
      rating: 0,
      reviews: 0,
      submittedDate: null,
      lastModified: '2024-03-22'
    },
    {
      id: 4,
      name: 'Spiritual Awakening Journey',
      location: 'Bali, Indonesia',
      price: 2299,
      duration: '14 days',
      capacity: 16,
      status: 'rejected',
      bookings: 0,
      views: 0,
      rating: 0,
      reviews: 0,
      submittedDate: '2024-02-28',
      lastModified: '2024-03-05'
    }
  ];

  const [newRetreat, setNewRetreat] = useState({
    name: '',
    description: '',
    location: '',
    country: '',
    duration: '',
    price: '',
    originalPrice: '',
    capacity: '',
    category: '',
    difficultyLevel: '',
    minAge: '',
    maxAge: '',
    includes: [] as string[],
    amenities: [] as string[],
    schedule: '',
    requirements: '',
    whatToBring: '',
    cancellationPolicy: '',
    images: [] as string[],
    videos: [] as string[]
  });

  const categories = [
    'Yoga & Meditation',
    'Spa & Relaxation',
    'Detox & Cleansing',
    'Ayurveda & Traditional Medicine',
    'Nature & Adventure',
    'Medical Wellness',
    'Mindfulness & Stress Relief',
    'Spiritual Awakening'
  ];

  const amenitiesList = [
    'WiFi', 'Pool', 'Spa', 'Yoga Studio', 'Meditation Hall', 'Garden',
    'Restaurant', 'Vegetarian Meals', 'Airport Transfer', 'Laundry',
    'AC Rooms', 'Private Bathroom', 'Library', 'Gift Shop'
  ];

  const includesList = [
    'Accommodation', 'All Meals', 'Yoga Classes', 'Meditation Sessions',
    'Spa Treatments', 'Airport Transfers', 'Excursions', 'Workshops',
    'Materials & Props', 'Certificate', 'Welcome Kit', 'Farewell Ceremony'
  ];

  const filteredRetreats = retreats.filter(retreat => {
    const matchesSearch = retreat.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         retreat.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || retreat.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleInputChange = (field: string, value: string | string[]) => {
    setNewRetreat(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleArrayToggle = (field: string, item: string) => {
    setNewRetreat(prev => ({
      ...prev,
      [field]: prev[field as keyof typeof prev].includes(item)
        ? (prev[field as keyof typeof prev] as string[]).filter(i => i !== item)
        : [...(prev[field as keyof typeof prev] as string[]), item]
    }));
  };

  const handleSaveDraft = () => {
    console.log('Saving draft:', newRetreat);
    // TODO: Implement save to Supabase
  };

  const handleSubmitForApproval = () => {
    console.log('Submitting for approval:', newRetreat);
    // TODO: Implement submit to Supabase with pending status
  };

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      published: { color: 'bg-green-100 text-green-800', icon: CheckCircle },
      pending: { color: 'bg-yellow-100 text-yellow-800', icon: Clock },
      draft: { color: 'bg-gray-100 text-gray-800', icon: FileText },
      rejected: { color: 'bg-red-100 text-red-800', icon: XCircle }
    };
    
    const config = statusConfig[status as keyof typeof statusConfig];
    const Icon = config.icon;
    
    return (
      <Badge className={config.color}>
        <Icon className="w-3 h-3 mr-1" />
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-playfair text-3xl font-bold text-foreground">Retreat Manager</h1>
            <p className="text-muted-foreground">Create, manage and track your wellness retreat listings</p>
          </div>
          
          <Button 
            onClick={() => setActiveTab('add-retreat')}
            className="wellness-gradient hover:shadow-glow"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add New Retreat
          </Button>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="my-retreats">My Retreats</TabsTrigger>
            <TabsTrigger value="add-retreat">Add Retreat</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="my-retreats" className="space-y-6 mt-8">
            {/* Search and Filter */}
            <Card>
              <CardContent className="p-4">
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      placeholder="Search retreats..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-48">
                      <Filter className="w-4 h-4 mr-2" />
                      <SelectValue placeholder="Filter by status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="published">Published</SelectItem>
                      <SelectItem value="pending">Pending Approval</SelectItem>
                      <SelectItem value="draft">Draft</SelectItem>
                      <SelectItem value="rejected">Rejected</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Retreats List */}
            <div className="space-y-4">
              {filteredRetreats.map((retreat) => (
                <Card key={retreat.id} className="hover-lift border-0 shadow-card-primary">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="font-semibold text-lg text-goicure-blue-dark">{retreat.name}</h3>
                          {getStatusBadge(retreat.status)}
                        </div>
                        
                        <div className="flex items-center text-muted-foreground text-sm mb-2">
                          <MapPin className="w-4 h-4 mr-1" />
                          {retreat.location}
                        </div>
                        
                        <div className="flex items-center gap-6 text-sm text-muted-foreground">
                          <span className="flex items-center">
                            <Calendar className="w-4 h-4 mr-1" />
                            {retreat.duration}
                          </span>
                          <span className="flex items-center">
                            <Users className="w-4 h-4 mr-1" />
                            {retreat.capacity} max guests
                          </span>
                          <span className="flex items-center">
                            <DollarSign className="w-4 h-4 mr-1" />
                            ${retreat.price}
                          </span>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <div className="text-lg font-bold text-goicure-blue mb-1">${retreat.price}</div>
                        {retreat.status === 'published' && (
                          <div className="text-sm text-muted-foreground">
                            {retreat.bookings}/{retreat.capacity} booked
                          </div>
                        )}
                      </div>
                    </div>

                    {retreat.status === 'published' && (
                      <div className="grid grid-cols-4 gap-4 mb-4 p-4 bg-gradient-card rounded-lg">
                        <div className="text-center">
                          <div className="font-semibold text-goicure-blue">{retreat.views}</div>
                          <div className="text-xs text-muted-foreground">Views</div>
                        </div>
                        <div className="text-center">
                          <div className="font-semibold text-goicure-blue">{retreat.bookings}</div>
                          <div className="text-xs text-muted-foreground">Bookings</div>
                        </div>
                        <div className="text-center">
                          <div className="flex items-center justify-center">
                            <Star className="w-4 h-4 text-yellow-400 fill-current mr-1" />
                            <span className="font-semibold text-goicure-blue">{retreat.rating}</span>
                          </div>
                          <div className="text-xs text-muted-foreground">Rating</div>
                        </div>
                        <div className="text-center">
                          <div className="font-semibold text-goicure-blue">{retreat.reviews}</div>
                          <div className="text-xs text-muted-foreground">Reviews</div>
                        </div>
                      </div>
                    )}

                    {retreat.status === 'rejected' && (
                      <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                        <div className="flex items-center text-red-800 mb-1">
                          <AlertCircle className="w-4 h-4 mr-2" />
                          <span className="font-medium">Rejected - Revision Required</span>
                        </div>
                        <p className="text-red-600 text-sm">
                          Please review the feedback and resubmit with necessary changes.
                        </p>
                      </div>
                    )}

                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        <Eye className="w-4 h-4 mr-1" />
                        View
                      </Button>
                      <Button variant="outline" size="sm">
                        <Edit className="w-4 h-4 mr-1" />
                        Edit
                      </Button>
                      {retreat.status === 'draft' && (
                        <Button size="sm" className="wellness-gradient">
                          <Send className="w-4 h-4 mr-1" />
                          Submit for Approval
                        </Button>
                      )}
                      <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700">
                        <Trash2 className="w-4 h-4 mr-1" />
                        Delete
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="add-retreat" className="space-y-8 mt-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Plus className="w-5 h-5 mr-2 text-goicure-blue" />
                  Create New Retreat
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Basic Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Retreat Name *</Label>
                    <Input
                      id="name"
                      placeholder="e.g., 7-Day Mindfulness Retreat"
                      value={newRetreat.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="category">Category *</Label>
                    <Select onValueChange={(value) => handleInputChange('category', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map((category) => (
                          <SelectItem key={category} value={category}>
                            {category}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description *</Label>
                  <Textarea
                    id="description"
                    placeholder="Describe your retreat experience, what makes it unique..."
                    rows={4}
                    value={newRetreat.description}
                    onChange={(e) => handleInputChange('description', e.target.value)}
                  />
                </div>

                {/* Location & Duration */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="location">Location *</Label>
                    <Input
                      id="location"
                      placeholder="e.g., Rishikesh, India"
                      value={newRetreat.location}
                      onChange={(e) => handleInputChange('location', e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="duration">Duration *</Label>
                    <Input
                      id="duration"
                      placeholder="e.g., 7 days"
                      value={newRetreat.duration}
                      onChange={(e) => handleInputChange('duration', e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="capacity">Max Guests *</Label>
                    <Input
                      id="capacity"
                      type="number"
                      placeholder="e.g., 20"
                      value={newRetreat.capacity}
                      onChange={(e) => handleInputChange('capacity', e.target.value)}
                    />
                  </div>
                </div>

                {/* Pricing */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="price">Price per Person *</Label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <Input
                        id="price"
                        type="number"
                        placeholder="1299"
                        value={newRetreat.price}
                        onChange={(e) => handleInputChange('price', e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="originalPrice">Original Price (optional)</Label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <Input
                        id="originalPrice"
                        type="number"
                        placeholder="1599"
                        value={newRetreat.originalPrice}
                        onChange={(e) => handleInputChange('originalPrice', e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>
                </div>

                {/* What's Included */}
                <div className="space-y-4">
                  <Label>What's Included</Label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {includesList.map((item) => (
                      <div key={item} className="flex items-center space-x-2">
                        <Checkbox
                          id={`include-${item}`}
                          checked={newRetreat.includes.includes(item)}
                          onCheckedChange={() => handleArrayToggle('includes', item)}
                        />
                        <Label htmlFor={`include-${item}`} className="text-sm">
                          {item}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Amenities */}
                <div className="space-y-4">
                  <Label>Amenities</Label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {amenitiesList.map((amenity) => (
                      <div key={amenity} className="flex items-center space-x-2">
                        <Checkbox
                          id={`amenity-${amenity}`}
                          checked={newRetreat.amenities.includes(amenity)}
                          onCheckedChange={() => handleArrayToggle('amenities', amenity)}
                        />
                        <Label htmlFor={`amenity-${amenity}`} className="text-sm">
                          {amenity}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Images Upload */}
                <div className="space-y-4">
                  <Label>Retreat Images *</Label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-goicure-blue transition-colors">
                    <Upload className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                    <p className="text-gray-600 mb-2">Drag and drop images here, or click to browse</p>
                    <p className="text-sm text-gray-500">Recommended: High-quality images (minimum 1200x800px)</p>
                    <Button variant="outline" className="mt-4">
                      <Image className="w-4 h-4 mr-2" />
                      Upload Images
                    </Button>
                  </div>
                </div>

                {/* Additional Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="schedule">Daily Schedule</Label>
                    <Textarea
                      id="schedule"
                      placeholder="Describe the typical daily schedule..."
                      rows={4}
                      value={newRetreat.schedule}
                      onChange={(e) => handleInputChange('schedule', e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="requirements">Requirements & Prerequisites</Label>
                    <Textarea
                      id="requirements"
                      placeholder="Any experience level, health requirements..."
                      rows={4}
                      value={newRetreat.requirements}
                      onChange={(e) => handleInputChange('requirements', e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="cancellationPolicy">Cancellation Policy</Label>
                  <Textarea
                    id="cancellationPolicy"
                    placeholder="Describe your cancellation and refund policy..."
                    rows={3}
                    value={newRetreat.cancellationPolicy}
                    onChange={(e) => handleInputChange('cancellationPolicy', e.target.value)}
                  />
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4 pt-6">
                  <Button 
                    variant="outline"
                    onClick={handleSaveDraft}
                    className="flex-1"
                  >
                    <Save className="w-4 h-4 mr-2" />
                    Save as Draft
                  </Button>
                  
                  <Button 
                    onClick={handleSubmitForApproval}
                    className="flex-1 wellness-gradient hover:shadow-glow"
                  >
                    <Send className="w-4 h-4 mr-2" />
                    Submit for Approval
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6 mt-8">
            <Card>
              <CardHeader>
                <CardTitle>Retreat Performance Analytics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <div className="w-16 h-16 mx-auto mb-4 bg-goicure-blue/10 rounded-full flex items-center justify-center">
                    <BarChart3 className="w-8 h-8 text-goicure-blue" />
                  </div>
                  <h3 className="text-lg font-semibold text-goicure-blue-dark mb-2">Analytics Dashboard</h3>
                  <p className="text-muted-foreground mb-4">
                    Detailed analytics will be available once you have published retreats with bookings.
                  </p>
                  <Button variant="outline">
                    View Sample Analytics
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      <Footer />
    </div>
  );
};

export default PartnerRetreatManager;