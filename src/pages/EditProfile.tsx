import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  User, 
  Camera, 
  MapPin, 
  Phone, 
  Mail, 
  Globe, 
  Save,
  ArrowLeft,
  Upload,
  Building,
  Users,
  Award,
  Star
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

const EditProfile = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [profileData, setProfileData] = useState({
    businessName: 'Serenity Wellness Retreats',
    ownerName: 'Maria Rodriguez',
    email: 'maria@serenityretreat.com',
    phone: '+1 (555) 234-5678',
    website: 'www.serenityretreat.com',
    description: 'Premium wellness retreats focused on holistic healing, mindfulness practices, and sustainable living in beautiful natural settings.',
    location: 'Costa Rica & Bali',
    address: '123 Wellness Lane, San José, Costa Rica',
    yearsInBusiness: '8',
    specializations: ['Yoga', 'Meditation', 'Ayurveda', 'Detox'],
    certifications: ['RYT-500', 'Ayurveda Practitioner', 'Wellness Coach'],
    languages: ['English', 'Spanish', 'Indonesian'],
    capacity: '50',
    priceRange: '$1500-$3000',
    socialMedia: {
      instagram: '@serenityretreat',
      facebook: 'SerenityWellnessRetreats',
      youtube: 'SerenityRetreats'
    },
    businessLicense: 'CR-WR-2024-001',
    insurance: 'Wellness Retreat Insurance Policy #12345',
    emergencyContact: '+1 (555) 987-6543'
  });

  const [selectedSpecializations, setSelectedSpecializations] = useState(profileData.specializations);
  const [selectedCertifications, setSelectedCertifications] = useState(profileData.certifications);

  const availableSpecializations = [
    'Yoga', 'Meditation', 'Ayurveda', 'Detox', 'Spa & Wellness', 'Nutrition', 
    'Mindfulness', 'Fitness', 'Nature Therapy', 'Sound Healing', 'Reiki', 'Massage Therapy'
  ];

  const availableCertifications = [
    'RYT-200', 'RYT-500', 'E-RYT-500', 'Ayurveda Practitioner', 'Wellness Coach',
    'Nutrition Specialist', 'Meditation Teacher', 'Sound Healing Practitioner',
    'Reiki Master', 'Massage Therapist', 'Fitness Trainer'
  ];

  const handleSave = () => {
    toast({
      title: "Profile Updated",
      description: "Your partner profile has been successfully updated.",
    });
    navigate('/partner-dashboard');
  };

  const handleInputChange = (field: string, value: string) => {
    if (field.includes('.')) {
      const [parent, child] = field.split('.');
      setProfileData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent as keyof typeof prev] as any,
          [child]: value
        }
      }));
    } else {
      setProfileData(prev => ({ ...prev, [field]: value }));
    }
  };

  const addSpecialization = (spec: string) => {
    if (!selectedSpecializations.includes(spec)) {
      setSelectedSpecializations([...selectedSpecializations, spec]);
    }
  };

  const removeSpecialization = (spec: string) => {
    setSelectedSpecializations(selectedSpecializations.filter(s => s !== spec));
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              onClick={() => navigate('/partner-dashboard')}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-goicure-blue-dark">Edit Partner Profile</h1>
              <p className="text-muted-foreground">Update your business information and retreat details</p>
            </div>
          </div>
          <Button
            onClick={handleSave}
            variant="default"
          >
            <Save className="w-4 h-4 mr-2" />
            Save Changes
          </Button>
        </div>

        <div className="grid gap-6">
          {/* Business Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building className="w-5 h-5" />
                Business Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center gap-6">
                <div className="relative">
                  <div className="w-24 h-24 rounded-lg bg-gradient-to-br from-goicure-blue to-goicure-green flex items-center justify-center text-white text-xl font-semibold">
                    SR
                  </div>
                  <Button 
                    size="sm" 
                    variant="default"
                  >
                    <Camera className="w-4 h-4" />
                  </Button>
                </div>
                <div>
                  <h3 className="font-semibold text-lg">{profileData.businessName}</h3>
                  <p className="text-muted-foreground">Partner since March 2020</p>
                  <div className="flex gap-2 mt-2">
                    <Badge variant="secondary" className="bg-green-100 text-green-800">
                      <Award className="w-3 h-3 mr-1" />
                      Verified Partner
                    </Badge>
                    <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
                      <Star className="w-3 h-3 mr-1" />
                      Premium Partner
                    </Badge>
                  </div>
                </div>
              </div>

              <Separator />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="businessName">Business Name</Label>
                  <Input
                    id="businessName"
                    value={profileData.businessName}
                    onChange={(e) => handleInputChange('businessName', e.target.value)}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="ownerName">Owner/Manager Name</Label>
                  <Input
                    id="ownerName"
                    value={profileData.ownerName}
                    onChange={(e) => handleInputChange('ownerName', e.target.value)}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="email">Business Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      value={profileData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className="pl-10 mt-1"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="phone">Business Phone</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="phone"
                      value={profileData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      className="pl-10 mt-1"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="website">Website</Label>
                  <div className="relative">
                    <Globe className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="website"
                      value={profileData.website}
                      onChange={(e) => handleInputChange('website', e.target.value)}
                      className="pl-10 mt-1"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="location">Primary Location</Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="location"
                      value={profileData.location}
                      onChange={(e) => handleInputChange('location', e.target.value)}
                      className="pl-10 mt-1"
                    />
                  </div>
                </div>
              </div>

              <div>
                <Label htmlFor="description">Business Description</Label>
                <Textarea
                  id="description"
                  value={profileData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  rows={4}
                  className="mt-1"
                  placeholder="Describe your wellness retreat business..."
                />
              </div>

              <div>
                <Label htmlFor="address">Business Address</Label>
                <Input
                  id="address"
                  value={profileData.address}
                  onChange={(e) => handleInputChange('address', e.target.value)}
                  className="mt-1"
                />
              </div>
            </CardContent>
          </Card>

          {/* Business Details */}
          <Card>
            <CardHeader>
              <CardTitle>Business Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <Label htmlFor="yearsInBusiness">Years in Business</Label>
                  <Input
                    id="yearsInBusiness"
                    type="number"
                    value={profileData.yearsInBusiness}
                    onChange={(e) => handleInputChange('yearsInBusiness', e.target.value)}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="capacity">Maximum Capacity</Label>
                  <div className="relative">
                    <Users className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="capacity"
                      value={profileData.capacity}
                      onChange={(e) => handleInputChange('capacity', e.target.value)}
                      className="pl-10 mt-1"
                      placeholder="50 guests"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="priceRange">Price Range</Label>
                  <Input
                    id="priceRange"
                    value={profileData.priceRange}
                    onChange={(e) => handleInputChange('priceRange', e.target.value)}
                    className="mt-1"
                    placeholder="$1000-$3000"
                  />
                </div>
              </div>

              <div>
                <Label>Specializations</Label>
                <div className="mt-2 space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {selectedSpecializations.map(spec => (
                      <Badge 
                        key={spec} 
                        variant="secondary"
                        className="cursor-pointer hover:bg-red-100"
                        onClick={() => removeSpecialization(spec)}
                      >
                        {spec} ×
                      </Badge>
                    ))}
                  </div>
                  <Select onValueChange={addSpecialization}>
                    <SelectTrigger>
                      <SelectValue placeholder="Add specialization..." />
                    </SelectTrigger>
                    <SelectContent>
                      {availableSpecializations.map(spec => (
                        <SelectItem key={spec} value={spec} disabled={selectedSpecializations.includes(spec)}>
                          {spec}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label>Certifications</Label>
                <div className="mt-2 space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {selectedCertifications.map(cert => (
                      <Badge 
                        key={cert} 
                        variant="outline"
                        className="cursor-pointer hover:bg-red-50"
                        onClick={() => setSelectedCertifications(selectedCertifications.filter(c => c !== cert))}
                      >
                        {cert} ×
                      </Badge>
                    ))}
                  </div>
                  <Select onValueChange={(cert) => setSelectedCertifications([...selectedCertifications, cert])}>
                    <SelectTrigger>
                      <SelectValue placeholder="Add certification..." />
                    </SelectTrigger>
                    <SelectContent>
                      {availableCertifications.map(cert => (
                        <SelectItem key={cert} value={cert} disabled={selectedCertifications.includes(cert)}>
                          {cert}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Social Media & Legal */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Social Media</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="instagram">Instagram</Label>
                  <Input
                    id="instagram"
                    value={profileData.socialMedia.instagram}
                    onChange={(e) => handleInputChange('socialMedia.instagram', e.target.value)}
                    className="mt-1"
                    placeholder="@username"
                  />
                </div>
                <div>
                  <Label htmlFor="facebook">Facebook</Label>
                  <Input
                    id="facebook"
                    value={profileData.socialMedia.facebook}
                    onChange={(e) => handleInputChange('socialMedia.facebook', e.target.value)}
                    className="mt-1"
                    placeholder="Page Name"
                  />
                </div>
                <div>
                  <Label htmlFor="youtube">YouTube</Label>
                  <Input
                    id="youtube"
                    value={profileData.socialMedia.youtube}
                    onChange={(e) => handleInputChange('socialMedia.youtube', e.target.value)}
                    className="mt-1"
                    placeholder="Channel Name"
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Legal & Insurance</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="businessLicense">Business License</Label>
                  <Input
                    id="businessLicense"
                    value={profileData.businessLicense}
                    onChange={(e) => handleInputChange('businessLicense', e.target.value)}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="insurance">Insurance Policy</Label>
                  <Input
                    id="insurance"
                    value={profileData.insurance}
                    onChange={(e) => handleInputChange('insurance', e.target.value)}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="emergencyContact">Emergency Contact</Label>
                  <Input
                    id="emergencyContact"
                    value={profileData.emergencyContact}
                    onChange={(e) => handleInputChange('emergencyContact', e.target.value)}
                    className="mt-1"
                  />
                </div>
                <Button variant="outline" className="w-full">
                  <Upload className="w-4 h-4 mr-2" />
                  Upload Documents
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default EditProfile;