import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  Calendar, 
  MapPin, 
  Users, 
  DollarSign,
  Eye,
  Edit,
  MessageSquare,
  FileText,
  Phone,
  Mail,
  Building2,
  TrendingUp,
  Star,
  Image as ImageIcon
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import heroImage from "@/assets/hero-wellness-main.jpg";
import retreatImage from "@/assets/retreat-luxury.jpg";

const PartnerApplicationDashboard = () => {
  const navigate = useNavigate();
  const [applicationData, setApplicationData] = useState<any>(null);

  useEffect(() => {
    // Load application from localStorage
    const storedData = localStorage.getItem("partnerApplication");
    if (storedData) {
      setApplicationData(JSON.parse(storedData));
    } else {
      // Redirect if no application found
      navigate("/list-your-retreat");
    }
  }, [navigate]);

  if (!applicationData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-goicure-blue"></div>
      </div>
    );
  }

  const statusConfig = {
    pending: {
      label: "Under Review",
      icon: Clock,
      color: "bg-yellow-500",
      description: "Your application is being reviewed by our team"
    },
    approved: {
      label: "Approved",
      icon: CheckCircle2,
      color: "bg-goicure-green",
      description: "Congratulations! Your application has been approved"
    },
    rejected: {
      label: "Needs Attention",
      icon: AlertCircle,
      color: "bg-destructive",
      description: "We need some additional information"
    }
  };

  const currentStatus = statusConfig[applicationData.status as keyof typeof statusConfig] || statusConfig.pending;
  const StatusIcon = currentStatus.icon;

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      
      <main className="flex-1 py-8">
        <div className="container max-w-7xl mx-auto px-4">
          {/* Hero Header Section */}
          <div className="mb-8 animate-fade-in">
            <div className="bg-gradient-to-r from-goicure-blue/5 via-white to-goicure-green/5 rounded-2xl p-8 border border-goicure-blue/10">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                  <div className="p-4 rounded-xl bg-white shadow-lg border border-goicure-blue/10">
                    <Building2 className="w-10 h-10 text-goicure-blue" />
                  </div>
                  <div>
                    <h1 className="text-4xl font-playfair font-bold bg-gradient-to-r from-goicure-blue to-goicure-green bg-clip-text text-transparent">
                      Partner Dashboard
                    </h1>
                    <p className="text-muted-foreground text-lg mt-1">Welcome back, {applicationData.contactName}!</p>
                  </div>
                </div>
                
                <Button 
                  size="lg" 
                  onClick={() => navigate("/list-your-retreat")}
                  className="bg-gradient-to-r from-goicure-blue to-goicure-green hover:opacity-90 text-white shadow-lg"
                >
                  <Edit className="w-5 h-5 mr-2" />
                  Edit Application
                </Button>
              </div>
              
              {/* Quick Stats */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
                <div className="bg-white rounded-xl p-6 shadow-md border border-goicure-blue/10 hover:shadow-xl transition-shadow">
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-lg bg-goicure-blue/10">
                      <TrendingUp className="w-8 h-8 text-goicure-blue" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground font-medium">Profile Views</p>
                      <p className="text-2xl font-bold text-foreground">Coming Soon</p>
                    </div>
                  </div>
                </div>
                <div className="bg-white rounded-xl p-6 shadow-md border border-goicure-green/10 hover:shadow-xl transition-shadow">
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-lg bg-goicure-green/10">
                      <Star className="w-8 h-8 text-goicure-green" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground font-medium">Partner Rating</p>
                      <p className="text-2xl font-bold text-foreground">Pending</p>
                    </div>
                  </div>
                </div>
                <div className="bg-white rounded-xl p-6 shadow-md border border-purple-500/10 hover:shadow-xl transition-shadow">
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-lg bg-purple-500/10">
                      <Users className="w-8 h-8 text-purple-500" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground font-medium">Total Bookings</p>
                      <p className="text-2xl font-bold text-foreground">After Approval</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Status Card */}
          <Card className="mb-8 shadow-xl border-2 border-goicure-blue/20 animate-slide-up bg-white">
            <CardContent className="pt-6">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div className="flex items-start gap-5">
                  <div className={`p-4 rounded-2xl ${currentStatus.color} shadow-lg`}>
                    <StatusIcon className="w-10 h-10 text-white" />
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h2 className="text-3xl font-bold text-foreground">{currentStatus.label}</h2>
                      <Badge className="bg-goicure-blue/10 text-goicure-blue border-goicure-blue/20">
                        {applicationData.applicationId}
                      </Badge>
                    </div>
                    <p className="text-muted-foreground text-lg mb-3">{currentStatus.description}</p>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      <span>Submitted {new Date(applicationData.submittedAt).toLocaleDateString('en-US', { 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      })}</span>
                    </div>
                  </div>
                </div>

                <Button 
                  size="lg"
                  className="bg-white border-2 border-goicure-blue text-goicure-blue hover:bg-goicure-blue hover:text-white transition-all"
                >
                  <MessageSquare className="w-5 h-5 mr-2" />
                  Contact Support
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Progress Timeline */}
          <Card className="mb-8 animate-scale-in bg-white shadow-xl border border-goicure-blue/10">
            <CardHeader className="bg-gradient-to-r from-goicure-blue/5 to-goicure-green/5 border-b">
              <CardTitle className="text-2xl">Application Progress</CardTitle>
              <CardDescription className="text-base">Track your journey to becoming a GoICure partner</CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="relative">
                <div className="mb-6">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="font-semibold text-goicure-blue">Step 2 of 4</span>
                    <span className="text-muted-foreground">25% Complete</span>
                  </div>
                  <Progress value={25} className="h-3" />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="relative bg-goicure-green/5 p-4 rounded-xl border border-goicure-green/20">
                    <div className="flex flex-col items-center text-center gap-3">
                      <div className="w-14 h-14 rounded-full bg-goicure-green text-white flex items-center justify-center shadow-lg">
                        <CheckCircle2 className="w-7 h-7" />
                      </div>
                      <div>
                        <p className="font-bold text-lg text-foreground">Submitted</p>
                        <p className="text-sm text-muted-foreground mt-1">Application received</p>
                      </div>
                    </div>
                  </div>

                  <div className="relative bg-yellow-500/5 p-4 rounded-xl border-2 border-yellow-500/30">
                    <div className="flex flex-col items-center text-center gap-3">
                      <div className="w-14 h-14 rounded-full bg-yellow-500 text-white flex items-center justify-center animate-pulse shadow-lg">
                        <Clock className="w-7 h-7" />
                      </div>
                      <div>
                        <p className="font-bold text-lg text-foreground">Under Review</p>
                        <p className="text-sm text-muted-foreground mt-1">2-3 business days</p>
                      </div>
                    </div>
                  </div>

                  <div className="relative bg-gray-50 p-4 rounded-xl border border-gray-200">
                    <div className="flex flex-col items-center text-center gap-3">
                      <div className="w-14 h-14 rounded-full border-2 border-gray-300 bg-white flex items-center justify-center">
                        <Phone className="w-7 h-7 text-gray-400" />
                      </div>
                      <div>
                        <p className="font-bold text-lg text-gray-400">Onboarding Call</p>
                        <p className="text-sm text-gray-400 mt-1">Coming up next</p>
                      </div>
                    </div>
                  </div>

                  <div className="relative bg-gray-50 p-4 rounded-xl border border-gray-200">
                    <div className="flex flex-col items-center text-center gap-3">
                      <div className="w-14 h-14 rounded-full border-2 border-gray-300 bg-white flex items-center justify-center">
                        <CheckCircle2 className="w-7 h-7 text-gray-400" />
                      </div>
                      <div>
                        <p className="font-bold text-lg text-gray-400">Go Live</p>
                        <p className="text-sm text-gray-400 mt-1">Start bookings</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Tabs defaultValue="application" className="space-y-6">
            <TabsList className="grid w-full grid-cols-3 max-w-3xl mx-auto bg-white border shadow-md p-1 h-auto">
              <TabsTrigger value="application" className="data-[state=active]:bg-goicure-blue data-[state=active]:text-white py-3 text-base font-semibold">
                Application Details
              </TabsTrigger>
              <TabsTrigger value="preview" className="data-[state=active]:bg-goicure-blue data-[state=active]:text-white py-3 text-base font-semibold">
                Retreat Preview
              </TabsTrigger>
              <TabsTrigger value="next-steps" className="data-[state=active]:bg-goicure-blue data-[state=active]:text-white py-3 text-base font-semibold">
                Next Steps
              </TabsTrigger>
            </TabsList>

            {/* Application Details Tab */}
            <TabsContent value="application" className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="bg-white shadow-lg border border-goicure-blue/10">
                  <CardHeader className="bg-gradient-to-r from-goicure-blue/5 to-white border-b">
                    <CardTitle className="text-xl flex items-center gap-2">
                      <Building2 className="w-5 h-5 text-goicure-blue" />
                      Business Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4 pt-6">
                    <div className="p-3 rounded-lg bg-goicure-blue/5">
                      <p className="text-xs text-muted-foreground mb-1">Business Name</p>
                      <p className="font-semibold text-lg text-foreground">{applicationData.businessName}</p>
                    </div>
                    <div className="p-3 rounded-lg bg-goicure-green/5">
                      <p className="text-xs text-muted-foreground mb-1">Contact Person</p>
                      <p className="font-semibold text-lg text-foreground">{applicationData.contactName}</p>
                    </div>
                    <div className="p-3 rounded-lg bg-purple-50">
                      <p className="text-xs text-muted-foreground mb-1">Email Address</p>
                      <p className="font-medium flex items-center gap-2 text-foreground">
                        <Mail className="w-4 h-4 text-goicure-blue" />
                        {applicationData.email}
                      </p>
                    </div>
                    <div className="p-3 rounded-lg bg-blue-50">
                      <p className="text-xs text-muted-foreground mb-1">Phone Number</p>
                      <p className="font-medium flex items-center gap-2 text-foreground">
                        <Phone className="w-4 h-4 text-goicure-blue" />
                        {applicationData.phone}
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white shadow-lg border border-goicure-green/10">
                  <CardHeader className="bg-gradient-to-r from-goicure-green/5 to-white border-b">
                    <CardTitle className="text-xl flex items-center gap-2">
                      <MapPin className="w-5 h-5 text-goicure-green" />
                      Retreat Details
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4 pt-6">
                    <div className="p-3 rounded-lg bg-goicure-blue/5">
                      <p className="text-xs text-muted-foreground mb-1">Retreat Title</p>
                      <p className="font-semibold text-lg text-foreground">{applicationData.title || "Not provided"}</p>
                    </div>
                    <div className="p-3 rounded-lg bg-goicure-green/5">
                      <p className="text-xs text-muted-foreground mb-1">Category</p>
                      <Badge className="mt-1 bg-goicure-green text-white">{applicationData.category || "Not specified"}</Badge>
                    </div>
                    <div className="p-3 rounded-lg bg-purple-50">
                      <p className="text-xs text-muted-foreground mb-1">Duration</p>
                      <p className="font-medium flex items-center gap-2 text-foreground">
                        <Calendar className="w-4 h-4 text-goicure-blue" />
                        {applicationData.duration} days
                      </p>
                    </div>
                    <div className="p-3 rounded-lg bg-blue-50">
                      <p className="text-xs text-muted-foreground mb-1">Location</p>
                      <p className="font-medium flex items-center gap-2 text-foreground">
                        <MapPin className="w-4 h-4 text-goicure-green" />
                        {applicationData.cityRegion}, {applicationData.country}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Retreat Preview Tab */}
            <TabsContent value="preview" className="space-y-6">
              <Card className="border-2 shadow-xl overflow-hidden">
                <CardHeader className="bg-gradient-to-r from-goicure-blue/10 to-goicure-green/10 border-b">
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <Eye className="w-5 h-5 text-goicure-blue" />
                        How Your Retreat Will Look
                      </CardTitle>
                      <CardDescription>Preview of your listing on GoICure marketplace</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-6">
                  {/* Enhanced Retreat Preview Card */}
                  <div className="bg-background rounded-xl border-2 border-goicure-blue/20 shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300">
                    {/* Hero Image */}
                    <div className="relative aspect-[21/9] overflow-hidden group">
                      <img 
                        src={retreatImage} 
                        alt="Retreat preview" 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                      <Badge className="absolute top-4 left-4 bg-goicure-blue text-white border-0">
                        {applicationData.category || "Wellness Retreat"}
                      </Badge>
                      {applicationData.logoPreview && (
                        <div className="absolute top-4 right-4 w-16 h-16 bg-white rounded-lg p-2 shadow-lg">
                          <img src={applicationData.logoPreview} alt="Logo" className="w-full h-full object-contain" />
                        </div>
                      )}
                    </div>
                    
                    <div className="p-6">
                      <h3 className="text-3xl font-playfair font-bold mb-4 bg-gradient-to-r from-goicure-blue to-goicure-green bg-clip-text text-transparent">
                        {applicationData.title || "Your Retreat Title"}
                      </h3>
                      
                      <div className="flex flex-wrap items-center gap-4 text-sm mb-5 pb-5 border-b">
                        <span className="flex items-center gap-2 font-medium">
                          <MapPin className="w-4 h-4 text-goicure-blue" />
                          {applicationData.cityRegion || "Location"}, {applicationData.country || "Country"}
                        </span>
                        <span className="flex items-center gap-2 font-medium">
                          <Calendar className="w-4 h-4 text-goicure-blue" />
                          {applicationData.duration || "7"} days
                        </span>
                        <span className="flex items-center gap-2 font-medium">
                          <Users className="w-4 h-4 text-goicure-blue" />
                          Up to {applicationData.maxCapacity || "20"} guests
                        </span>
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          ))}
                          <span className="ml-1 text-muted-foreground">(New)</span>
                        </div>
                      </div>

                      <p className="text-muted-foreground mb-6 leading-relaxed">
                        {applicationData.shortSummary || "Experience a transformative wellness journey in a serene setting. Our expertly curated program combines ancient healing practices with modern wellness techniques to rejuvenate your mind, body, and spirit."}
                      </p>

                      {/* Photo Gallery Preview */}
                      {applicationData.galleryPreviews && applicationData.galleryPreviews.length > 0 ? (
                        <div className="grid grid-cols-4 gap-2 mb-6">
                          {applicationData.galleryPreviews.slice(0, 4).map((img: string, idx: number) => (
                            <div key={idx} className="aspect-square rounded-lg overflow-hidden border">
                              <img src={img} alt={`Gallery ${idx + 1}`} className="w-full h-full object-cover" />
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="grid grid-cols-4 gap-2 mb-6">
                          {[...Array(4)].map((_, idx) => (
                            <div key={idx} className="aspect-square rounded-lg bg-gradient-to-br from-goicure-blue/10 to-goicure-green/10 flex items-center justify-center border border-dashed">
                              <ImageIcon className="w-6 h-6 text-muted-foreground" />
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Price and CTA */}
                      <div className="flex items-center justify-between pt-6 border-t-2">
                        <div>
                          <p className="text-sm text-muted-foreground mb-1">Starting from</p>
                          <div className="flex items-baseline gap-2">
                            <span className="text-3xl font-bold text-goicure-green">
                              {applicationData.currency?.toUpperCase() || "USD"} {applicationData.pricePerPerson || "1,500"}
                            </span>
                            <span className="text-muted-foreground">per person</span>
                          </div>
                        </div>
                        <Button size="lg" className="bg-gradient-to-r from-goicure-blue to-goicure-green hover:opacity-90 text-white px-8">
                          Book Now
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* Tips Section */}
                  <div className="mt-6 grid md:grid-cols-2 gap-4">
                    <div className="p-4 bg-goicure-blue/5 rounded-lg border border-goicure-blue/20">
                      <h4 className="font-semibold mb-2 flex items-center gap-2">
                        <ImageIcon className="w-4 h-4 text-goicure-blue" />
                        Photography Matters
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        Listings with 10+ high-quality photos get 3x more bookings
                      </p>
                    </div>
                    <div className="p-4 bg-goicure-green/5 rounded-lg border border-goicure-green/20">
                      <h4 className="font-semibold mb-2 flex items-center gap-2">
                        <Star className="w-4 h-4 text-goicure-green" />
                        Stand Out
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        Complete profiles with videos rank higher in search results
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Next Steps Tab */}
            <TabsContent value="next-steps" className="space-y-6">
              <Card className="bg-white shadow-xl border border-goicure-blue/10">
                <CardHeader className="bg-gradient-to-r from-goicure-blue/5 to-goicure-green/5 border-b">
                  <CardTitle className="text-2xl">What to Expect</CardTitle>
                  <CardDescription className="text-base">Here's what happens during the review process</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6 pt-8">
                  <div className="space-y-5">
                    <div className="flex gap-5 p-6 rounded-xl bg-white border-2 border-goicure-blue/20 shadow-md hover:shadow-lg transition-shadow">
                      <div className="flex-shrink-0">
                        <div className="p-4 rounded-xl bg-goicure-blue/10">
                          <FileText className="w-8 h-8 text-goicure-blue" />
                        </div>
                      </div>
                      <div>
                        <h3 className="font-bold text-xl mb-2 text-foreground">Documentation Review</h3>
                        <p className="text-muted-foreground leading-relaxed">
                          Our team is verifying your business information, licenses, and retreat details. This typically takes 2-3 business days. We'll email you if we need any additional information.
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-5 p-6 rounded-xl bg-white border-2 border-goicure-green/20 shadow-md hover:shadow-lg transition-shadow">
                      <div className="flex-shrink-0">
                        <div className="p-4 rounded-xl bg-goicure-green/10">
                          <Phone className="w-8 h-8 text-goicure-green" />
                        </div>
                      </div>
                      <div>
                        <h3 className="font-bold text-xl mb-2 text-foreground">Onboarding Call</h3>
                        <p className="text-muted-foreground mb-3">
                          Once approved, we'll schedule a 30-minute call to:
                        </p>
                        <ul className="text-muted-foreground space-y-2 list-none">
                          <li className="flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-goicure-green flex-shrink-0" />
                            Complete your profile setup
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-goicure-green flex-shrink-0" />
                            Optimize your listing for maximum visibility
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-goicure-green flex-shrink-0" />
                            Set up booking calendar and availability
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-goicure-green flex-shrink-0" />
                            Review partnership benefits and commission structure
                          </li>
                        </ul>
                      </div>
                    </div>

                    <div className="flex gap-5 p-6 rounded-xl bg-white border-2 border-purple-500/20 shadow-md hover:shadow-lg transition-shadow">
                      <div className="flex-shrink-0">
                        <div className="p-4 rounded-xl bg-purple-500/10">
                          <CheckCircle2 className="w-8 h-8 text-purple-500" />
                        </div>
                      </div>
                      <div>
                        <h3 className="font-bold text-xl mb-2 text-foreground">Go Live & Start Earning</h3>
                        <p className="text-muted-foreground leading-relaxed">
                          After the onboarding call, your retreat will be published on GoICure and you'll start receiving booking requests immediately. You'll have full access to your partner dashboard to manage bookings and track performance.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="border-t-2 pt-8 mt-8">
                    <div className="bg-gradient-to-r from-goicure-blue/5 to-goicure-green/5 p-6 rounded-xl border border-goicure-blue/10">
                      <h3 className="font-bold text-xl mb-4 text-foreground flex items-center gap-2">
                        <MessageSquare className="w-6 h-6 text-goicure-blue" />
                        Need Help?
                      </h3>
                      <p className="text-muted-foreground mb-4">
                        Our partner success team is here to support you throughout the process
                      </p>
                      <div className="grid md:grid-cols-2 gap-3">
                        <Button size="lg" className="bg-gradient-to-r from-goicure-blue to-goicure-green hover:opacity-90 text-white">
                          <MessageSquare className="w-5 h-5 mr-2" />
                          Chat with Support
                        </Button>
                        <Button size="lg" variant="outline" className="border-2 border-goicure-blue text-goicure-blue hover:bg-goicure-blue hover:text-white">
                          <Mail className="w-5 h-5 mr-2" />
                          Email Us
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default PartnerApplicationDashboard;
