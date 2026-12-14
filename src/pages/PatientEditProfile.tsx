import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  User, 
  Camera, 
  MapPin, 
  Phone, 
  Mail, 
  Save,
  ArrowLeft,
  Heart,
  Calendar,
  Shield,
  Bell,
  Eye,
  EyeOff,
  Activity
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

const PatientEditProfile = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [profileData, setProfileData] = useState({
    fullName: 'Sarah Johnson',
    email: 'sarah.johnson@email.com',
    phone: '+1 (555) 123-4567',
    dateOfBirth: '1990-03-15',
    location: 'San Francisco, CA, USA',
    emergencyContactName: 'John Johnson',
    emergencyContactPhone: '+1 (555) 987-6543',
    dietaryPreferences: ['Vegetarian', 'Gluten-free'],
    healthConditions: 'None',
    medications: 'None',
    allergies: 'Nuts',
    wellnessGoals: ['Stress Reduction', 'Physical Fitness', 'Mental Clarity'],
    preferredActivities: ['Yoga', 'Meditation', 'Spa Treatments'],
    travelPreferences: {
      accommodation: 'Luxury',
      transport: 'Flight + Ground',
      groupSize: 'Small groups (5-10 people)'
    },
    privacySettings: {
      shareProfile: true,
      emailNotifications: true,
      smsNotifications: false,
      marketingEmails: true
    }
  });

  const wellnessGoalOptions = [
    'Stress Reduction', 'Physical Fitness', 'Mental Clarity', 'Weight Loss',
    'Spiritual Growth', 'Improved Sleep', 'Better Nutrition', 'Pain Management',
    'Anxiety Management', 'Confidence Building'
  ];

  const activityOptions = [
    'Yoga', 'Meditation', 'Spa Treatments', 'Massage Therapy', 'Ayurveda',
    'Detox Programs', 'Nature Walks', 'Sound Healing', 'Breathwork',
    'Fitness Training', 'Nutrition Counseling', 'Art Therapy'
  ];

  const dietaryOptions = [
    'Vegetarian', 'Vegan', 'Gluten-free', 'Dairy-free', 'Keto',
    'Paleo', 'No restrictions', 'Halal', 'Kosher', 'Raw food'
  ];

  const handleSave = () => {
    toast({
      title: "Profile Updated",
      description: "Your profile has been successfully updated.",
    });
    navigate('/dashboard');
  };

  const handleInputChange = (field: string, value: string | boolean) => {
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

  const toggleArrayItem = (field: string, item: string) => {
    setProfileData(prev => {
      const currentValue = prev[field as keyof typeof prev] as string[];
      return {
        ...prev,
        [field]: currentValue.includes(item)
          ? currentValue.filter((i: string) => i !== item)
          : [...currentValue, item]
      };
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/5">
      <Header />
      
      <main className="container mx-auto px-4 py-8 mt-16 max-w-4xl">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              onClick={() => navigate('/dashboard')}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-goicure-blue-dark">Edit Profile</h1>
              <p className="text-muted-foreground">Update your personal information and preferences</p>
            </div>
          </div>
          <Button onClick={handleSave} className="bg-gradient-to-r from-goicure-blue to-goicure-green hover:from-goicure-blue-dark hover:to-goicure-green-dark">
            <Save className="w-4 h-4 mr-2" />
            Save Changes
          </Button>
        </div>

        <div className="grid gap-6">
          {/* Personal Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5" />
                Personal Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex flex-col md:flex-row items-start gap-6">
                <div className="flex flex-col items-center gap-4">
                  <Avatar className="h-24 w-24 border-2 border-primary/20">
                    <AvatarImage src="/placeholder.svg" alt="Profile" />
                    <AvatarFallback className="text-2xl bg-primary text-primary-foreground">SJ</AvatarFallback>
                  </Avatar>
                  <Button variant="outline" size="sm">
                    <Camera className="w-4 h-4 mr-2" />
                    Change Photo
                  </Button>
                </div>
                
                <div className="flex-1 space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="fullName">Full Name</Label>
                      <Input
                        id="fullName"
                        value={profileData.fullName}
                        onChange={(e) => handleInputChange('fullName', e.target.value)}
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">Email Address</Label>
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
                      <Label htmlFor="phone">Phone Number</Label>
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
                      <Label htmlFor="dateOfBirth">Date of Birth</Label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="dateOfBirth"
                          type="date"
                          value={profileData.dateOfBirth}
                          onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
                          className="pl-10 mt-1"
                        />
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="location">Location</Label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="location"
                        value={profileData.location}
                        onChange={(e) => handleInputChange('location', e.target.value)}
                        className="pl-10 mt-1"
                        placeholder="City, State, Country"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Health & Emergency Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Heart className="w-5 h-5" />
                Health & Emergency Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="emergencyContactName">Emergency Contact Name</Label>
                  <Input
                    id="emergencyContactName"
                    value={profileData.emergencyContactName}
                    onChange={(e) => handleInputChange('emergencyContactName', e.target.value)}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="emergencyContactPhone">Emergency Contact Phone</Label>
                  <Input
                    id="emergencyContactPhone"
                    value={profileData.emergencyContactPhone}
                    onChange={(e) => handleInputChange('emergencyContactPhone', e.target.value)}
                    className="mt-1"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="healthConditions">Health Conditions</Label>
                  <Textarea
                    id="healthConditions"
                    value={profileData.healthConditions}
                    onChange={(e) => handleInputChange('healthConditions', e.target.value)}
                    className="mt-1"
                    rows={3}
                    placeholder="List any health conditions..."
                  />
                </div>
                <div>
                  <Label htmlFor="medications">Current Medications</Label>
                  <Textarea
                    id="medications"
                    value={profileData.medications}
                    onChange={(e) => handleInputChange('medications', e.target.value)}
                    className="mt-1"
                    rows={3}
                    placeholder="List any medications..."
                  />
                </div>
              </div>
              
              <div>
                <Label htmlFor="allergies">Allergies</Label>
                <Input
                  id="allergies"
                  value={profileData.allergies}
                  onChange={(e) => handleInputChange('allergies', e.target.value)}
                  className="mt-1"
                  placeholder="List any allergies..."
                />
              </div>
            </CardContent>
          </Card>

          {/* Wellness Preferences */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="w-5 h-5" />
                Wellness Preferences
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label>Wellness Goals</Label>
                <div className="mt-2 flex flex-wrap gap-2">
                  {wellnessGoalOptions.map(goal => (
                    <Badge
                      key={goal}
                      variant={profileData.wellnessGoals.includes(goal) ? "default" : "outline"}
                      className="cursor-pointer"
                      onClick={() => toggleArrayItem('wellnessGoals', goal)}
                    >
                      {goal}
                    </Badge>
                  ))}
                </div>
              </div>
              
              <div>
                <Label>Preferred Activities</Label>
                <div className="mt-2 flex flex-wrap gap-2">
                  {activityOptions.map(activity => (
                    <Badge
                      key={activity}
                      variant={profileData.preferredActivities.includes(activity) ? "default" : "outline"}
                      className="cursor-pointer"
                      onClick={() => toggleArrayItem('preferredActivities', activity)}
                    >
                      {activity}
                    </Badge>
                  ))}
                </div>
              </div>
              
              <div>
                <Label>Dietary Preferences</Label>
                <div className="mt-2 flex flex-wrap gap-2">
                  {dietaryOptions.map(diet => (
                    <Badge
                      key={diet}
                      variant={profileData.dietaryPreferences.includes(diet) ? "secondary" : "outline"}
                      className="cursor-pointer"
                      onClick={() => toggleArrayItem('dietaryPreferences', diet)}
                    >
                      {diet}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Privacy Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5" />
                Privacy Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Eye className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium">Share Profile with Partners</p>
                    <p className="text-sm text-muted-foreground">Allow retreat partners to view your profile</p>
                  </div>
                </div>
                <Switch
                  checked={profileData.privacySettings.shareProfile}
                  onCheckedChange={(checked) => handleInputChange('privacySettings.shareProfile', checked)}
                />
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium">Email Notifications</p>
                    <p className="text-sm text-muted-foreground">Receive booking confirmations and updates</p>
                  </div>
                </div>
                <Switch
                  checked={profileData.privacySettings.emailNotifications}
                  onCheckedChange={(checked) => handleInputChange('privacySettings.emailNotifications', checked)}
                />
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium">SMS Notifications</p>
                    <p className="text-sm text-muted-foreground">Receive text messages for urgent updates</p>
                  </div>
                </div>
                <Switch
                  checked={profileData.privacySettings.smsNotifications}
                  onCheckedChange={(checked) => handleInputChange('privacySettings.smsNotifications', checked)}
                />
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Bell className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium">Marketing Emails</p>
                    <p className="text-sm text-muted-foreground">Receive newsletters and special offers</p>
                  </div>
                </div>
                <Switch
                  checked={profileData.privacySettings.marketingEmails}
                  onCheckedChange={(checked) => handleInputChange('privacySettings.marketingEmails', checked)}
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default PatientEditProfile;