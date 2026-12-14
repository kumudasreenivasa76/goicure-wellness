import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';
import logo from '@/assets/goiretreat-logo.png';
import { ArrowRight } from 'lucide-react';

const Footer = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [isSubscribing, setIsSubscribing] = useState(false);

  const handleNavigation = (path: string) => {
    navigate(path);
  };

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    
    setIsSubscribing(true);
    await new Promise(resolve => setTimeout(resolve, 800));
    toast.success('Thank you. Our newsletter is not live yet, so nothing has been sent.');
    setEmail('');
    setIsSubscribing(false);
  };

  const footerLinks = {
    discover: [
      { label: 'Find Retreats', path: '/search' },
      { label: 'Yoga Retreats', path: '/search?q=yoga' },
      { label: 'Wishlists', path: '/wishlist' },
      { label: 'Meditation', path: '/mindfulness' },
      { label: 'Spa & Wellness', path: '/spa' }
    ],
    company: [
      { label: 'About Us', path: '/about' },
      { label: 'Blog', path: '/blog' },
      { label: 'Careers', path: '/careers' },
      { label: 'Contact', path: '/contact' },
      { label: 'GoiCure Give', path: '/give' }
    ],
    partners: [
      { label: 'List Your Retreat', path: '/list-your-retreat' },
      { label: 'Partner Brochure', path: '/partner-brochure' },
      { label: 'Partner Dashboard', path: '/partner-dashboard' }
    ],
    support: [
      { label: 'Help Center', path: '/help' },
      { label: 'FAQs', path: '/help' },
      { label: 'Booking Guide', path: '/help' }
    ]
  };

  return (
    <footer className="bg-stone-900 text-white">
      {/* Newsletter + Links Combined */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8">
          {/* Brand + Newsletter */}
          <div className="col-span-2">
            <img 
              src={logo} 
              alt="GoiRetreat" 
              className="h-8 w-auto mb-4"
            />
            <p className="text-stone-400 text-sm leading-relaxed mb-4">
              Wellness retreats, checked and easy to book.
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <Input
                type="email"
                placeholder="Your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-9 bg-stone-800 border-stone-700 text-white placeholder:text-stone-500 rounded-full text-sm px-4"
                required
              />
              <Button 
                type="submit" 
                size="sm"
                disabled={isSubscribing}
                className="h-9 px-4 bg-white text-stone-900 hover:bg-stone-100 rounded-full text-sm"
              >
                <ArrowRight className="w-4 h-4" />
              </Button>
            </form>
          </div>

          {/* Discover */}
          <div>
            <h4 className="text-xs font-medium text-white uppercase tracking-wider mb-3">Discover</h4>
            <ul className="space-y-2">
              {footerLinks.discover.map((link) => (
                <li key={link.path + link.label}>
                  <button
                    onClick={() => handleNavigation(link.path)}
                    className="text-sm text-stone-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-xs font-medium text-white uppercase tracking-wider mb-3">Company</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.path + link.label}>
                  <button
                    onClick={() => handleNavigation(link.path)}
                    className="text-sm text-stone-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Partners */}
          <div>
            <h4 className="text-xs font-medium text-white uppercase tracking-wider mb-3">Partners</h4>
            <ul className="space-y-2">
              {footerLinks.partners.map((link) => (
                <li key={link.path + link.label}>
                  <button
                    onClick={() => handleNavigation(link.path)}
                    className="text-sm text-stone-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-xs font-medium text-white uppercase tracking-wider mb-3">Support</h4>
            <ul className="space-y-2">
              {footerLinks.support.map((link) => (
                <li key={link.path + link.label}>
                  <button
                    onClick={() => handleNavigation(link.path)}
                    className="text-sm text-stone-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-stone-800">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-3">
            <p className="text-xs text-stone-500">
              © {new Date().getFullYear()} GoiRetreat. All rights reserved.
            </p>
            
            <div className="flex flex-wrap justify-center gap-4 text-xs">
              {[
                { label: 'Privacy', path: '/privacy' },
                { label: 'Terms', path: '/terms' },
                { label: 'Cookies', path: '/cookies' }
              ].map((link) => (
                <button
                  key={link.path}
                  onClick={() => handleNavigation(link.path)}
                  className="text-stone-500 hover:text-white transition-colors"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
