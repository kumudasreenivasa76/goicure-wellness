import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import AuthModal from '@/components/auth/AuthModal';
import logo from '@/assets/goiretreat-logo.png';
import { Heart as WishlistIcon, Search as FindIcon } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Menu, 
  X, 
  User, 
  Award,
  LogIn,
  UserPlus,
  Settings,
  Heart,
  Calendar,
  LogOut,
  ChevronDown,
  Building,
  Bell,
  Home,
  Search as SearchIcon,
  Grid3X3,
  Info,
  HelpCircle,
  Plus
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

interface HeaderProps {
  variant?: 'default' | 'dark';
}

const Header: React.FC<HeaderProps> = ({ variant = 'default' }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user: authUser, signOut, loading } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalTab, setAuthModalTab] = useState<'signin' | 'signup'>('signin');
  
  const isDark = variant === 'dark';
  
  // Use real auth state
  const isAuthenticated = !!authUser;
  const user = {
    name: authUser?.user_metadata?.full_name || authUser?.email?.split('@')[0] || 'User',
    email: authUser?.email || '',
    avatar: authUser?.user_metadata?.avatar_url || '',
    notifications: 0
  };

  const navItems: { id: string; label: string; path: string; icon: typeof Home; external?: boolean }[] = [
    { id: 'home', label: 'Home', path: '/wellness', icon: Home },
    { id: 'retreats', label: 'Retreats', path: '/search', icon: SearchIcon },
    { id: 'wishlists', label: 'Wishlists', path: '/wishlist', icon: WishlistIcon },
    { id: 'about', label: 'About', path: '/about', icon: Info },
    { id: 'help', label: 'Help', path: '/help', icon: HelpCircle },
  ];

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const handleNavigation = (path: string) => {
    navigate(path);
    setIsMobileMenuOpen(false);
  };

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  const handleSignIn = () => {
    setAuthModalTab('signin');
    setIsAuthModalOpen(true);
  };

  const handleSignUp = () => {
    setAuthModalTab('signup');
    setIsAuthModalOpen(true);
  };

  const handleAuthSuccess = () => {
    setIsAuthModalOpen(false);
    navigate('/dashboard');
  };

  const isActivePath = (path: string) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <>
    <header className={`sticky top-0 z-50 transition-all duration-300 ${
      isDark 
        ? 'bg-black/95 backdrop-blur-xl border-b border-white/10' 
        : 'bg-white/75 backdrop-blur-xl backdrop-saturate-150 border-b border-white/60 shadow-[0_1px_0_rgba(15,47,37,0.06),0_10px_30px_-18px_rgba(15,47,37,0.35)]'
    }`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <button
              onClick={() => handleNavigation('/')}
              className="flex items-center space-x-3 hover-scale"
            >
              <img 
                src={logo} 
                alt="GoiRetreat Logo" 
                className="h-12 w-auto"
              />
            </button>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={`desktop-${item.id}`}
                onClick={() => handleNavigation(item.path)}
                aria-current={isActivePath(item.path) ? 'page' : undefined}
                className={`rounded-full px-4 py-2 text-[15px] font-medium transition-colors ${
                  isActivePath(item.path)
                    ? isDark ? 'bg-white/10 text-white' : 'bg-[#EAF2EA] text-[#12301F]'
                    : isDark ? 'text-slate-200 hover:text-white' : 'text-neutral-800 hover:bg-neutral-100'
                }`}
              >
                {item.label}
              </button>
            ))}
            <span aria-hidden className={`mx-2 h-5 w-px ${isDark ? 'bg-white/20' : 'bg-neutral-200'}`} />
            <button
              onClick={() => handleNavigation('/list-your-retreat')}
              aria-current={isActivePath('/list-your-retreat') ? 'page' : undefined}
              className={`rounded-full border px-4 py-2 text-[15px] font-medium transition-colors ${
                isDark ? 'border-white/30 text-white hover:bg-white/10' : 'border-[#174D3A]/30 text-[#174D3A] hover:bg-[#EAF2EA]'
              }`}
            >
              Host a Retreat
            </button>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-3">
            <button type="button" aria-label="Search retreats" onClick={() => handleNavigation('/search')} className={`flex h-10 w-10 items-center justify-center rounded-full transition-colors ${isDark ? 'text-slate-200 hover:bg-white/10' : 'text-neutral-800 hover:bg-neutral-100'}`}>
              <FindIcon className="h-5 w-5" />
            </button>
            <button type="button" aria-label="Your wishlist" onClick={() => handleNavigation('/wishlist')} className={`flex h-10 w-10 items-center justify-center rounded-full transition-colors ${isDark ? 'text-slate-200 hover:bg-white/10' : 'text-neutral-800 hover:bg-neutral-100'}`}>
              <WishlistIcon className="h-5 w-5" />
            </button>
            {/* Authentication Section */}
            {!isAuthenticated ? (
              <div className="flex items-center space-x-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleSignIn}
                  className={isDark 
                    ? "text-slate-300 hover:text-emerald-400 hover:bg-slate-800" 
                    : "text-muted-foreground hover:text-primary hover:bg-primary/10"
                  }
                >
                  <LogIn className="w-4 h-4 mr-2" />
                  Sign In
                </Button>
                
                <Button
                  onClick={handleSignUp}
                  className={`text-sm px-4 py-2 font-medium hover-lift ${
                    isDark 
                      ? "bg-emerald-500 hover:bg-emerald-600 text-white" 
                      : ""
                  }`}
                  variant="default"
                  style={isDark ? undefined : { background: "#174D3A", color: "#fff", borderRadius: 9999 }}
                >
                  <UserPlus className="w-4 h-4 mr-2" />
                  Join GoiRetreat
                </Button>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                {/* Notifications */}
                <Button
                  variant="ghost"
                  size="sm"
                  className="relative text-muted-foreground hover:text-primary hover:bg-primary/10"
                >
                  <Bell className="w-4 h-4" />
                  {user.notifications > 0 && (
                    <Badge className="absolute -top-1 -right-1 w-5 h-5 p-0 bg-destructive text-white text-xs flex items-center justify-center rounded-full">
                      {user.notifications}
                    </Badge>
                  )}
                </Button>

                {/* User Menu */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="relative h-10 px-2 hover-scale">
                      <div className="flex items-center space-x-2">
                        <Avatar className="h-8 w-8 border-2 border-primary/30">
                          <AvatarImage src={user.avatar} alt={user.name} />
                          <AvatarFallback className="bg-gradient-primary text-white text-sm">
                            {user.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <ChevronDown className="w-4 h-4 text-muted-foreground" />
                      </div>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="glass-panel w-64 border border-primary/20 shadow-glow" align="end" forceMount>
                    <div className="flex items-center justify-start gap-3 p-4">
                      <Avatar className="h-12 w-12 border-2 border-primary/30">
                        <AvatarImage src={user.avatar} alt={user.name} />
                        <AvatarFallback className="bg-gradient-primary text-white">
                          {user.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex flex-col space-y-1 leading-none">
                        <p className="font-semibold text-sm text-foreground">{user.name}</p>
                        <p className="w-40 truncate text-xs text-muted-foreground">{user.email}</p>
                        <Badge className="w-fit bg-gradient-primary text-white text-xs shadow-md">Premium Member</Badge>
                      </div>
                    </div>
                    <DropdownMenuSeparator />
                    
                   <DropdownMenuItem onClick={() => handleNavigation('/dashboard')} className="cursor-pointer hover:bg-primary/10 focus:bg-primary/10">
                     <User className="mr-3 h-4 w-4 text-primary" />
                     <span>Dashboard</span>
                   </DropdownMenuItem>
                   
                   <DropdownMenuItem onClick={() => handleNavigation('/profile')} className="cursor-pointer hover:bg-primary/10 focus:bg-primary/10">
                     <User className="mr-3 h-4 w-4 text-primary" />
                     <span>My Profile</span>
                   </DropdownMenuItem>
                   
                   <DropdownMenuItem onClick={() => handleNavigation('/bookings')} className="cursor-pointer hover:bg-primary/10 focus:bg-primary/10">
                     <Calendar className="mr-3 h-4 w-4 text-primary" />
                     <span>My Bookings</span>
                   </DropdownMenuItem>
                   
                   <DropdownMenuItem onClick={() => handleNavigation('/favorites')} className="cursor-pointer hover:bg-primary/10 focus:bg-primary/10">
                     <Heart className="mr-3 h-4 w-4 text-primary" />
                     <span>My Favorites</span>
                   </DropdownMenuItem>
                   
                   <DropdownMenuItem onClick={() => handleNavigation('/profile')} className="cursor-pointer hover:bg-primary/10 focus:bg-primary/10">
                     <Settings className="mr-3 h-4 w-4 text-primary" />
                     <span>Account Settings</span>
                   </DropdownMenuItem>
                   
                   <DropdownMenuSeparator />
                   
                   <DropdownMenuItem onClick={() => handleNavigation('/partner-dashboard')} className="cursor-pointer hover:bg-primary/10 focus:bg-primary/10">
                     <Building className="mr-3 h-4 w-4 text-primary" />
                     <span>Partner Dashboard</span>
                   </DropdownMenuItem>
                   
                   <DropdownMenuItem onClick={() => handleNavigation('/affiliate')} className="cursor-pointer hover:bg-primary/10 focus:bg-primary/10">
                     <Award className="mr-3 h-4 w-4 text-primary" />
                     <span>Affiliate Program</span>
                   </DropdownMenuItem>
                    
                    <DropdownMenuSeparator />
                    
                    <DropdownMenuItem onClick={handleSignOut} className="cursor-pointer text-red-600 hover:text-red-700 hover:bg-red-50">
                      <LogOut className="mr-3 h-4 w-4" />
                      <span>Sign out</span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            )}

          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-foreground hover:bg-primary/10"
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="md:hidden overflow-hidden"
            >
              <div className="py-4 border-t border-border/30 backdrop-blur-xl bg-background/95 rounded-b-lg shadow-lg">
                <div className="flex flex-col space-y-1">
                  {navItems.map((item, index) => {
                    const Icon = item.icon;
                    return item.external ? (
                      <motion.a
                        key={`mobile-${item.id}`}
                        href={item.path}
                        target="_blank"
                        rel="noopener noreferrer"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="flex items-center gap-3 text-left py-3 px-4 rounded-lg transition-all font-medium text-foreground hover:bg-primary/10 hover:text-primary"
                      >
                        <Icon className="w-5 h-5" />
                        {item.label}
                      </motion.a>
                    ) : (
                      <motion.button
                        key={`mobile-${item.id}`}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        onClick={() => handleNavigation(item.path)}
                        className={`flex items-center gap-3 text-left py-3 px-4 rounded-lg transition-all font-medium ${
                          isActivePath(item.path) 
                            ? 'bg-primary text-primary-foreground shadow-md' 
                            : 'text-foreground hover:bg-primary/10 hover:text-primary'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                        {item.label}
                      </motion.button>
                    );
                  })}
                  
                  {/* List Your Retreat - Mobile */}
                  <motion.button
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: navItems.length * 0.05 }}
                    onClick={() => handleNavigation('/list-your-retreat')}
                    className="flex items-center gap-3 text-left py-3 px-4 rounded-lg transition-all font-medium text-foreground hover:bg-primary/10 hover:text-primary"
                  >
                    <Plus className="w-5 h-5" />
                    List Your Retreat
                  </motion.button>
                  
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="pt-4 border-t border-border/50 mt-2"
                  >
                    {!isAuthenticated ? (
                      <div className="space-y-3 px-2">
                        <Button
                          onClick={handleSignIn}
                          variant="ghost"
                          className="w-full justify-start text-muted-foreground hover:text-primary hover:bg-primary/10"
                        >
                          <LogIn className="w-4 h-4 mr-3" />
                          Sign In
                        </Button>
                        
                        <Button
                          onClick={handleSignUp}
                          variant="wellness"
                          className="w-full"
                        >
                          <UserPlus className="w-4 h-4 mr-3" />
                          Join GoiRetreat
                        </Button>
                      </div>
                    ) : (
                      <div className="space-y-2 px-2">
                        <div className="flex items-center space-x-3 px-4 py-3 bg-primary/10 rounded-lg">
                          <Avatar className="h-10 w-10 border-2 border-primary/30">
                            <AvatarImage src={user.avatar} alt={user.name} />
                            <AvatarFallback className="bg-primary text-primary-foreground">
                              {user.name.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <p className="font-semibold text-sm text-foreground">{user.name}</p>
                            <p className="text-xs text-muted-foreground">{user.email}</p>
                          </div>
                          {user.notifications > 0 && (
                            <Badge className="bg-destructive text-destructive-foreground text-xs">
                              {user.notifications}
                            </Badge>
                          )}
                        </div>
                        
                        <Button
                          onClick={() => handleNavigation('/dashboard')}
                          variant="ghost"
                          className="w-full justify-start text-muted-foreground hover:text-primary hover:bg-primary/10"
                        >
                          <User className="w-4 h-4 mr-3" />
                          Dashboard
                        </Button>
                        
                        <Button
                          onClick={() => handleNavigation('/favorites')}
                          variant="ghost"
                          className="w-full justify-start text-muted-foreground hover:text-primary hover:bg-primary/10"
                        >
                          <Heart className="w-4 h-4 mr-3" />
                          My Favorites
                        </Button>
                        
                        <Button
                          onClick={() => handleNavigation('/bookings')}
                          variant="ghost"
                          className="w-full justify-start text-muted-foreground hover:text-primary hover:bg-primary/10"
                        >
                          <Calendar className="w-4 h-4 mr-3" />
                          My Bookings
                        </Button>
                        
                        <Button
                          onClick={() => handleNavigation('/profile')}
                          variant="ghost"
                          className="w-full justify-start text-muted-foreground hover:text-primary hover:bg-primary/10"
                        >
                          <Settings className="w-4 h-4 mr-3" />
                          Settings
                        </Button>
                        
                        <div className="pt-2 border-t border-border/50">
                          <Button
                            onClick={handleSignOut}
                            variant="ghost"
                            className="w-full justify-start text-destructive hover:text-destructive hover:bg-destructive/10"
                          >
                            <LogOut className="w-4 h-4 mr-3" />
                            Sign Out
                          </Button>
                        </div>
                      </div>
                    )}
                  </motion.div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
    
    {/* Auth Modal */}
    <AuthModal
      isOpen={isAuthModalOpen}
      onClose={() => setIsAuthModalOpen(false)}
      defaultTab={authModalTab}
      onSuccess={handleAuthSuccess}
    />
    </>
  );
};

export default Header;