import React from 'react';
import { useNavigate } from 'react-router-dom';
// Force refresh to clear cache
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  FileText, 
  Users, 
  CreditCard, 
  Shield, 
  AlertTriangle, 
  Globe, 
  Mail, 
  Phone,
  CheckCircle,
  Scale,
  Clock,
  Lock,
  Calendar
} from 'lucide-react';

const Terms = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-primary/10 to-primary/5 py-20">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <Badge className="wellness-gradient text-white border-0 px-6 py-2 text-lg mb-6">
              <FileText className="w-5 h-5 mr-2" />
              Legal Information
            </Badge>
            
            <h1 className="font-playfair text-5xl font-bold text-foreground mb-6">
              GoiRetreat Wellness – Terms of Service
            </h1>
            
            <p className="text-xl text-muted-foreground mb-8">
              Last Modified: [Insert Date]
            </p>
            
            <div className="bg-white/50 backdrop-blur-sm rounded-xl p-6 text-left max-w-2xl mx-auto">
              <div className="flex items-center gap-3 mb-4">
                <Calendar className="w-5 h-5 text-primary" />
                <span className="font-semibold text-foreground">Comprehensive Terms & Conditions</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Please read these terms carefully. By using GoiRetreat's platform, you agree to be bound by these comprehensive terms and conditions.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Introduction */}
          <Card className="p-8 border-0 shadow-card-primary">
            <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-3">
              <FileText className="w-6 h-6 text-primary" />
              Introduction
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                GoiRetreat Technologies Inc. ("GoiRetreat", "we", "us", or "our") provides its Services, including the GoiRetreat Wellness™ platform, a global wellness retreat aggregator that connects guests with wellness centers, yoga/ayurveda retreats, and other related service providers. By accessing or using our Services, you ("User", "you", or "your") agree to be bound by these Terms of Service ("Agreement").
              </p>
              <p>
                GoiRetreat is not a healthcare provider or wellness operator. We act solely as a technology platform and intermediary that facilitates communication, listings, bookings, and payment processing between Users. All liability for wellness, therapeutic, or travel-related services rests exclusively with the respective providers. If you do not agree with these Terms, you must not use the Platform.
              </p>
            </div>
          </Card>

          {/* Definitions */}
          <Card className="p-8 border-0 shadow-card-primary">
            <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-3">
              <Users className="w-6 h-6 text-primary" />
              1. Definitions
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>For clarity, the following terms are defined:</p>
              <div className="space-y-3 ml-4">
                <p><strong className="text-foreground">Account</strong> means the subscription or listing profile created by a Commercial User or Guest on the GoiRetreat Platform.</p>
                <p><strong className="text-foreground">Commercial User</strong> means wellness centers, yoga/ayurveda retreats, or other service providers using the Platform to list their services.</p>
                <p><strong className="text-foreground">Retail User / Guest</strong> means individuals booking wellness or travel services through the Platform.</p>
                <p><strong className="text-foreground">Commercial User Data</strong> means all content, data, and materials uploaded by providers, including credentials, accreditations, retreat details, and guest information.</p>
                <p><strong className="text-foreground">GoiRetreat IP</strong> means all software, artificial intelligence tools, analytics, algorithms, databases, branding, and documentation developed by GoiRetreat.</p>
                <p><strong className="text-foreground">Sensitive Information</strong> includes health records, financial information, passports, biometric data, and other personal data governed by GDPR or other applicable laws.</p>
                <p><strong className="text-foreground">Marketplace</strong> refers to the GoiRetreat global listing portal where guests can view and book retreats and wellness services.</p>
                <p><strong className="text-foreground">Supplementary Products</strong> refers to herbal remedies, plant medicine, yoga, meditation, ayurveda, or alternative therapies offered by providers. GoiRetreat does not supply or assume liability for such products or treatments.</p>
              </div>
            </div>
          </Card>

          {/* Products and Services */}
          <Card className="p-8 border-0 shadow-card-primary">
            <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-3">
              <Globe className="w-6 h-6 text-primary" />
              2. Products and Services
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                GoiRetreat provides a technology platform that allows wellness retreats and other providers to list their services, and enables guests to discover, compare, and book such services. GoiRetreat may also facilitate payment processing and communication tools.
              </p>
              <p>
                GoiRetreat is not responsible for the quality, legality, safety, efficacy, or results of any wellness retreat, alternative therapy, or travel service offered by providers. GoiRetreat does not guarantee that a service will meet a User's expectations or desired outcomes. By using the Platform, you expressly acknowledge and agree that GoiRetreat bears no liability for retreat-related injuries, side effects of treatments, travel risks, visa issues, or any other consequence arising from services delivered by providers.
              </p>
            </div>
          </Card>

          {/* Access and Conditions */}
          <Card className="p-8 border-0 shadow-card-primary">
            <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-3">
              <Lock className="w-6 h-6 text-primary" />
              3. Access and Conditions of Use
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Users may be required to register for an Account to access the Platform. You agree to provide accurate and current information and to maintain the confidentiality of your login credentials.
              </p>
              <p>
                If you are under 18, you may only use the Platform with parental or guardian consent. You are responsible for ensuring compliance with all travel, visa, vaccination, and entry requirements when booking international services.
              </p>
              <p>
                GoiRetreat is not responsible for denied visas, country entry restrictions, missed flights, or other travel issues. Providers are solely responsible for the accuracy of their listings, licenses, and compliance with local laws.
              </p>
            </div>
          </Card>

          {/* Commercial User Responsibilities */}
          <Card className="p-8 border-0 shadow-card-primary">
            <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-3">
              <Shield className="w-6 h-6 text-primary" />
              4. Commercial User Responsibilities and Representations
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Commercial Users (retreats and wellness centers) represent and warrant that all information provided, including licenses, accreditations, credentials, images, and descriptions, is accurate and lawful. Providers must maintain liability insurance and compliance with local wellness regulations.
              </p>
              <p>
                GoiRetreat assumes no responsibility for verifying the accuracy of provider information and is not liable for any misrepresentation, omission, or negligence on the part of providers. Providers indemnify GoiRetreat against any claims, damages, or disputes arising from their services.
              </p>
            </div>
          </Card>

          {/* Commercial User Fees */}
          <Card className="p-8 border-0 shadow-card-primary">
            <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-3">
              <CreditCard className="w-6 h-6 text-primary" />
              5. Commercial User Fees and Payment
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Commercial Users agree to pay SaaS subscription fees or commissions on bookings as set out in their chosen plan. All fees are non-refundable and non-cancellable.
              </p>
              <p>
                GoiRetreat may suspend or terminate access for non-payment. Late fees may apply, and reactivation may require additional charges. All payments are processed in USD. GoiRetreat is not liable for disputes over billing between providers and guests.
              </p>
            </div>
          </Card>

          {/* Limitation of Liability */}
          <Card className="p-8 border-0 shadow-card-primary">
            <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-3">
              <AlertTriangle className="w-6 h-6 text-primary" />
              17. Limitation of Liability
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>To the fullest extent permitted by law:</p>
              <ul className="list-disc ml-6 space-y-2">
                <li>GoiRetreat is not liable for negligence, retreat accidents, side effects of therapies, travel delays, visa issues, or other damages resulting from provider services.</li>
                <li>GoiRetreat is not liable for indirect, incidental, special, or consequential damages including emotional distress, lost income, or reputational harm.</li>
                <li>GoiRetreat's total liability, if any, is strictly limited to the lesser of (i) the total subscription fees paid by a provider in the last 12 months, or (ii) USD $500 for guests.</li>
              </ul>
            </div>
          </Card>

          {/* General */}
          <Card className="p-8 border-0 shadow-card-primary">
            <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-3">
              <Scale className="w-6 h-6 text-primary" />
              18. General
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>These Terms are governed by the laws of the State of Delaware, USA. Any disputes shall be resolved exclusively in the courts of Delaware.</p>
              <p>Force majeure applies to pandemics, natural disasters, wars, and travel bans.</p>
              <p>This Agreement constitutes the entire agreement between you and GoiRetreat.</p>
            </div>
          </Card>

          {/* Exhibits Note */}
          <Card className="p-8 bg-primary/5 border-primary/20">
            <h3 className="text-xl font-bold text-foreground mb-4">Exhibits</h3>
            <div className="space-y-2 text-muted-foreground text-sm">
              <p><strong>Exhibit A:</strong> Acceptable Use Policy</p>
              <p><strong>Exhibit B:</strong> Data Management Policy</p>
              <p><strong>Exhibit C:</strong> Privacy Policy</p>
              <p><strong>Exhibit D:</strong> Marketplace for Hosts</p>
              <p><strong>Exhibit E:</strong> Service Levels</p>
              <p><strong>Annex 1:</strong> Sub-Processors – Full list of integrated third-party services</p>
              <p><strong>Annex 2:</strong> Security Measures – Encryption, monitoring, compliance</p>
            </div>
          </Card>

          {/* Contact Section */}
          <Card className="p-8 bg-primary/5 border-primary/20">
            <h3 className="text-xl font-bold text-foreground mb-4">Questions About These Terms?</h3>
            <p className="text-muted-foreground mb-6">
              If you have any questions about these Terms of Service, please contact us at support@goiretreat.com
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                onClick={() => navigate('/help')}
                className="flex items-center gap-2"
              >
                <Mail className="w-4 h-4" />
                Help Center
              </Button>
              <Button 
                variant="outline"
                onClick={() => navigate('/contact')}
                className="flex items-center gap-2"
              >
                <Phone className="w-4 h-4" />
                Contact Support
              </Button>
            </div>
          </Card>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default Terms;