import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  CheckCircle, 
  Clock, 
  Mail, 
  FileText, 
  ArrowRight,
  Sparkles,
  Shield,
  Users
} from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const ApplicationPending = () => {
  const navigate = useNavigate();

  const verificationSteps = [
    {
      icon: FileText,
      title: "Documentation Review",
      description: "Our team is reviewing your submitted documents and credentials",
      status: "in-progress"
    },
    {
      icon: Shield,
      title: "Quality Verification",
      description: "We're verifying your retreat meets our quality standards",
      status: "pending"
    },
    {
      icon: Users,
      title: "Team Review",
      description: "Final review by our partnership team",
      status: "pending"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          {/* Success Header */}
          <div className="text-center mb-12 animate-fade-in">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Application Submitted Successfully!
            </h1>
            <p className="text-xl text-muted-foreground">
              Thank you for choosing to partner with GoICure
            </p>
          </div>

          {/* Main Status Card */}
          <Card className="mb-8 shadow-xl animate-scale-in">
            <CardContent className="p-8">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-foreground mb-2">
                    We're Verifying Your Information
                  </h2>
                  <p className="text-muted-foreground mb-4">
                    Our verification team is carefully reviewing your application to ensure the highest quality standards for our wellness community.
                  </p>
                  <div className="flex items-center gap-2 text-sm">
                    <Sparkles className="w-4 h-4 text-primary" />
                    <span className="font-medium text-primary">Estimated review time: 2-3 business days</span>
                  </div>
                </div>
              </div>

              {/* Progress Steps */}
              <div className="space-y-4 mb-6">
                {verificationSteps.map((step, index) => (
                  <div 
                    key={index}
                    className={`flex items-center gap-4 p-4 rounded-lg border ${
                      step.status === 'in-progress' 
                        ? 'bg-primary/5 border-primary/20' 
                        : 'bg-muted/30 border-muted'
                    }`}
                  >
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      step.status === 'in-progress' 
                        ? 'bg-primary text-white' 
                        : 'bg-muted text-muted-foreground'
                    }`}>
                      <step.icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground">{step.title}</h3>
                      <p className="text-sm text-muted-foreground">{step.description}</p>
                    </div>
                    {step.status === 'in-progress' && (
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                        <span className="text-sm text-primary font-medium">In Progress</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Email Notification */}
              <div className="flex items-center gap-3 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <Mail className="w-5 h-5 text-blue-600" />
                <p className="text-sm text-blue-900">
                  We'll send you an email notification once your application has been reviewed
                </p>
              </div>
            </CardContent>
          </Card>

          {/* What Happens Next */}
          <Card className="mb-8 animate-fade-in" style={{animationDelay: '0.2s'}}>
            <CardContent className="p-8">
              <h3 className="text-xl font-bold text-foreground mb-4">What Happens Next?</h3>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">1</div>
                  <div>
                    <p className="font-medium text-foreground">Verification Process</p>
                    <p className="text-sm text-muted-foreground">Our team reviews your credentials, photos, and retreat details</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">2</div>
                  <div>
                    <p className="font-medium text-foreground">Approval & Onboarding</p>
                    <p className="text-sm text-muted-foreground">You'll receive an approval email with next steps and dashboard access</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">3</div>
                  <div>
                    <p className="font-medium text-foreground">Go Live!</p>
                    <p className="text-sm text-muted-foreground">Your retreat goes live and starts receiving bookings from our global audience</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="grid md:grid-cols-2 gap-4 animate-fade-in" style={{animationDelay: '0.4s'}}>
            <Card className="hover-lift cursor-pointer" onClick={() => navigate('/partner-dashboard')}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-foreground mb-1">View Your Dashboard</h4>
                    <p className="text-sm text-muted-foreground">Preview and manage your listing</p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-primary" />
                </div>
              </CardContent>
            </Card>

            <Card className="hover-lift cursor-pointer" onClick={() => window.location.href = 'mailto:partners@goicure.com'}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-foreground mb-1">Contact Support</h4>
                    <p className="text-sm text-muted-foreground">Have questions? We're here to help</p>
                  </div>
                  <Mail className="w-5 h-5 text-primary" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* CTA */}
          <div className="text-center mt-12">
            <Button 
              size="lg" 
              onClick={() => navigate('/partner-dashboard')}
              className="text-lg px-8"
            >
              Go to Partner Dashboard
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ApplicationPending;
