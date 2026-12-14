import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import AIChat from "@/components/AIChat";
import YogaHome from "./pages/YogaHome";
import YogaClasses from "./pages/YogaClasses";
import Index from "./pages/Index";
import Homepage from "./pages/Homepage";
import RetreatMasterySuite from "./pages/RetreatMasterySuite";
import Blog from "./pages/Blog";
import Contact from "./pages/Contact";
import RetreatDetail from "./pages/RetreatDetail";
import NotFound from "./pages/NotFound";
import PartnerLogin from "./pages/PartnerLogin";
import Search from "./pages/Search";
import Categories from "./pages/Categories";
import Profile from "./pages/Profile";
import Favorites from "./pages/Favorites";

import PartnerDashboard from "./pages/PartnerDashboard";
import BookingSystem from "./pages/BookingSystem";
import MyBookings from "./pages/MyBookings";
import AffiliateProgram from "./pages/AffiliateProgram";
import PartnerRetreatManager from "./pages/PartnerRetreatManager";
import PaymentPlans from "./pages/PaymentPlans";
import EditProfile from "./pages/EditProfile";
import PatientDashboard from "./pages/PatientDashboard";
import PatientEditProfile from "./pages/PatientEditProfile";
import About from "./pages/About";
import Help from "./pages/Help";
import PartnerHelp from "./pages/partner/PartnerHelp";
import Give from "./pages/Give";
import Wishlist from "./pages/Wishlist";
import PartnerBrochure from "./pages/PartnerBrochure";
import PartnerPackages from "./pages/partner/PartnerPackages";
import PartnerCheckIn from "./pages/partner/PartnerCheckIn";
import PartnerRooms from "./pages/partner/PartnerRooms";
import PartnerRewards from "./pages/partner/PartnerRewards";
import Destinations from "./pages/Destinations";
import Terms from "./pages/Terms";
import SpaRelaxation from "./pages/SpaRelaxation";
import NatureRetreats from "./pages/NatureRetreats";
import ThermalSprings from "./pages/ThermalSprings";
import MountainEscapes from "./pages/MountainEscapes";
import AyurvedaWellness from "./pages/AyurvedaWellness";
import MedicalWellness from "./pages/MedicalWellness";
import WomensHealth from "./pages/WomensHealth";
import YogaRetreats from "./pages/YogaRetreats";
import DetoxPrograms from "./pages/DetoxPrograms";
import MindfulnessRetreats from "./pages/MindfulnessRetreats";
import ListYourRetreat from "./pages/ListYourRetreat";
import PartnerApplicationDashboard from "./pages/PartnerApplicationDashboard";
import ApplicationPending from "./pages/ApplicationPending";
import ScrollToTop from "./components/ScrollToTop";
import ManageProfile from "./pages/partner/ManageProfile";
import ManageTeachers from "./pages/partner/ManageTeachers";
import TeamManagement from "./pages/partner/TeamManagement";
import PartnerOnboarding from "./pages/PartnerOnboarding";
import RetreatOnboarding from "./pages/partner/RetreatOnboarding";
import PartnerBookings from "./pages/partner/PartnerBookings";
import PartnerRevenue from "./pages/partner/PartnerRevenue";
import PartnerReviews from "./pages/partner/PartnerReviews";
import PartnerAnalytics from "./pages/partner/PartnerAnalytics";
import PartnerCampaigns from "./pages/partner/PartnerCampaigns";
import PartnerMessages from "./pages/partner/PartnerMessages";
import PartnerSettings from "./pages/partner/PartnerSettings";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminRoles from "./pages/admin/AdminRoles";
import AccountOwnerDashboard from "./pages/partner/dashboards/AccountOwnerDashboard";
import RetreatManagerDashboard from "./pages/partner/dashboards/RetreatManagerDashboard";
import ContentEditorDashboard from "./pages/partner/dashboards/ContentEditorDashboard";
import FinanceManagerDashboard from "./pages/partner/dashboards/FinanceManagerDashboard";
import FacilitatorDashboard from "./pages/partner/dashboards/FacilitatorDashboard";
import OnsiteStaffDashboard from "./pages/partner/dashboards/OnsiteStaffDashboard";
import Auth from "./pages/Auth";
import PartnerResetPassword from "./pages/PartnerResetPassword";
import MiniSite from "./pages/MiniSite";
import ManageMiniSite from "./pages/partner/ManageMiniSite";
import BetaWaitlist from "./pages/BetaWaitlist";
import AdminUsers from "./pages/admin/AdminUsers";
import GuestCoordinatorDashboard from "./pages/coordinator/GuestCoordinatorDashboard";
import PartnerCoordinatorDashboard from "./pages/coordinator/PartnerCoordinatorDashboard";

const queryClient = new QueryClient();

const App = () => (
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <AIChat />
            <BrowserRouter>
              <ScrollToTop />
              <Routes>
            <Route path="/" element={<Navigate to="/wellness" replace />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/classes" element={<YogaClasses />} />
            <Route path="/videos" element={<YogaClasses />} />
            <Route path="/wellness" element={<Homepage />} />
            <Route path="/onboarding" element={<Index />} />
            <Route path="/retreat-mastery-suite" element={<RetreatMasterySuite />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:id" element={<Blog />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/retreat/:id" element={<RetreatDetail />} />
            <Route path="/partner-login" element={<PartnerLogin />} />
            <Route path="/partner/reset-password" element={<PartnerResetPassword />} />
            <Route path="/reset-password" element={<PartnerResetPassword />} />
            <Route path="/beta-waitlist" element={<BetaWaitlist />} />
            <Route path="/search" element={<Search />} />
            <Route path="/list-your-retreat" element={<ListYourRetreat />} />
            <Route path="/partner/onboard" element={<PartnerOnboarding />} />
            <Route path="/become-partner" element={<Navigate to="/partner/onboard" replace />} />
            <Route path="/categories" element={<Categories />} />
            <Route path="/destinations" element={<Destinations />} />
            <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
            <Route path="/edit-profile" element={<ProtectedRoute><EditProfile /></ProtectedRoute>} />
            <Route path="/patient-edit-profile" element={<ProtectedRoute><PatientEditProfile /></ProtectedRoute>} />
            <Route path="/create-retreat" element={<Navigate to="/partner/retreats" replace />} />
            <Route path="/application-pending" element={<ApplicationPending />} />
            <Route path="/favorites" element={<ProtectedRoute><Favorites /></ProtectedRoute>} />
            <Route path="/bookings" element={<ProtectedRoute><MyBookings /></ProtectedRoute>} />
            <Route path="/checkout" element={<ProtectedRoute><BookingSystem /></ProtectedRoute>} />
            <Route path="/checkout/:id" element={<ProtectedRoute><BookingSystem /></ProtectedRoute>} />
            <Route path="/dashboard" element={<ProtectedRoute><PatientDashboard /></ProtectedRoute>} />
          
          <Route path="/partner-dashboard" element={<PartnerApplicationDashboard />} />
          <Route path="/partner/dashboard" element={<PartnerDashboard />} />
          <Route path="/partner/mini-site" element={<ManageMiniSite />} />
          <Route path="/p/:slug" element={<MiniSite />} />
          <Route path="/partner/profile" element={<ManageProfile />} />
          <Route path="/partner/teachers" element={<ManageTeachers />} />
          <Route path="/partner/team" element={<TeamManagement />} />
          <Route path="/partner/retreats" element={<RetreatOnboarding />} />
          <Route path="/partner/bookings" element={<PartnerBookings />} />
          <Route path="/partner/revenue" element={<PartnerRevenue />} />
          <Route path="/partner/reviews" element={<PartnerReviews />} />
          <Route path="/partner/analytics" element={<PartnerAnalytics />} />
          <Route path="/partner/campaigns" element={<PartnerCampaigns />} />
          <Route path="/partner/rewards" element={<PartnerRewards />} />
          <Route path="/partner/packages" element={<PartnerPackages />} />
          <Route path="/partner/check-in" element={<PartnerCheckIn />} />
          <Route path="/partner/rooms" element={<PartnerRooms />} />
          <Route path="/partner/messages" element={<PartnerMessages />} />
          <Route path="/partner/settings" element={<PartnerSettings />} />
          <Route path="/partner/help" element={<PartnerHelp />} />
          <Route path="/partner/retreat-onboarding" element={<Navigate to="/partner/retreats" replace />} />
          
          {/* Partner Role-Based Dashboards */}
          <Route path="/partner/dashboard/owner" element={<AccountOwnerDashboard />} />
          <Route path="/partner/dashboard/manager" element={<RetreatManagerDashboard />} />
          <Route path="/partner/dashboard/content" element={<ContentEditorDashboard />} />
          <Route path="/partner/dashboard/finance" element={<FinanceManagerDashboard />} />
          <Route path="/partner/dashboard/facilitator" element={<FacilitatorDashboard />} />
          <Route path="/partner/dashboard/staff" element={<OnsiteStaffDashboard />} />
          
          {/* Admin Routes */}
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/users" element={<AdminUsers />} />
          <Route path="/admin/organizations" element={<AdminDashboard />} />
          <Route path="/admin/roles" element={<AdminRoles />} />
          <Route path="/admin/retreats" element={<AdminDashboard />} />
          <Route path="/admin/analytics" element={<AdminDashboard />} />
          <Route path="/admin/settings" element={<AdminDashboard />} />
          
          <Route path="/payment-plans" element={<PaymentPlans />} />
          <Route path="/booking/:id" element={<BookingSystem />} />
          <Route path="/affiliate" element={<AffiliateProgram />} />
          
          {/* Category Routes */}
          <Route path="/yoga" element={<YogaRetreats />} />
          <Route path="/spa" element={<SpaRelaxation />} />
          <Route path="/detox" element={<DetoxPrograms />} />
          <Route path="/ayurveda" element={<AyurvedaWellness />} />
          <Route path="/thermal" element={<ThermalSprings />} />
          <Route path="/nature" element={<NatureRetreats />} />
          <Route path="/medical" element={<MedicalWellness />} />
          <Route path="/mindfulness" element={<MindfulnessRetreats />} />
          <Route path="/luxury" element={<Navigate to="/categories" replace />} />
          <Route path="/womens-health" element={<WomensHealth />} />
          <Route path="/mountain-escapes" element={<MountainEscapes />} />
          
          {/* Footer & Legal Routes */}
          <Route path="/about" element={<About />} />
          <Route path="/help" element={<Help />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/privacy" element={<Terms />} />
          <Route path="/cookies" element={<Terms />} />
          <Route path="/give" element={<Give />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/partner-brochure" element={<PartnerBrochure />} />
          <Route path="/partner-resources" element={<ListYourRetreat />} />
          <Route path="/marketing" element={<ListYourRetreat />} />
          <Route path="/success-stories" element={<Blog />} />
          <Route path="/careers" element={<Contact />} />
          <Route path="/press" element={<Blog />} />
          <Route path="/investors" element={<Contact />} />
          <Route path="/sustainability" element={<Blog />} />
          <Route path="/security" element={<Terms />} />
          <Route path="/accessibility" element={<Terms />} />
          
          {/* Location Routes */}
          <Route path="/retreats/:location" element={<Search />} />
          <Route path="/category/:category" element={<Search />} />
          
          {/* Coordinator Dashboards */}
          <Route path="/coordinator/guest" element={<GuestCoordinatorDashboard />} />
          <Route path="/coordinator/partner" element={<PartnerCoordinatorDashboard />} />
          
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </AuthProvider>
</QueryClientProvider>
);

export default App;
