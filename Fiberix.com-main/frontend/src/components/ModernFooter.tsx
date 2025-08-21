import { useState } from 'react';
import { 
  Wifi, 
  Facebook, 
  Twitter, 
  Youtube, 
  Linkedin,
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const footerSections = [
  {
    title: 'Platform',
    links: [
      { name: 'AI Billing Engine', href: '#' },
      { name: 'Network Intelligence', href: '#' },
      { name: 'Customer Experience', href: '#' },
      { name: 'Field Operations', href: '#' },
      { name: 'Business Analytics', href: '#' }
    ]
  },
  {
    title: 'Solutions',
    links: [
      { name: 'Enterprise ISPs', href: '#' },
      { name: 'Rural WISPs', href: '#' },
      { name: 'Fiber Networks', href: '#' },
      { name: 'Cable Providers', href: '#' },
      { name: 'Municipal Networks', href: '#' }
    ]
  },
  {
    title: 'Resources',
    links: [
      { name: 'Success Stories', href: '#' },
      { name: 'Knowledge Hub', href: '#' },
      { name: 'API Documentation', href: '#' },
      { name: 'Video Tutorials', href: '#' },
      { name: 'Community Forum', href: '#' }
    ]
  },
  {
    title: 'Company',
    links: [
      { name: 'About Fiberix', href: '#' },
      { name: 'Leadership Team', href: '#' },
      { name: 'Careers', href: '#' },
      { name: 'Press & Media', href: '#' },
      { name: 'Partner Program', href: '#' }
    ]
  }
];

const socialLinks = [
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Youtube, href: '#', label: 'YouTube' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' }
];

const contactInfo = [
  { icon: Phone, text: '+1 (555) 123-4567', href: 'tel:+15551234567' },
  { icon: Mail, text: 'hello@fiberixconnect.com', href: 'mailto:hello@fiberixconnect.com' },
  { icon: MapPin, text: 'San Francisco, CA', href: '#' }
];

export const ModernFooter = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail('');
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  return (
    <footer className="bg-fiber-navy text-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-glow/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-accent/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10">
        {/* Newsletter Section */}
        <div className="border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="flex items-center space-x-2 mb-4">
                  <Sparkles className="w-6 h-6 text-accent" />
                  <span className="text-accent font-semibold">Stay Updated</span>
                </div>
                <h3 className="text-3xl font-bold mb-4">
                  Get the latest ISP insights & platform updates
                </h3>
                <p className="text-white/80 leading-relaxed">
                  Join 10,000+ ISP professionals receiving our monthly newsletter with 
                  industry trends, best practices, and product updates.
                </p>
              </div>

              <div className="space-y-6">
                <form onSubmit={handleSubscribe} className="flex gap-3">
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="flex-1 bg-white/10 border-white/20 text-white placeholder:text-white/60 focus:border-accent"
                    required
                  />
                  <Button 
                    type="submit" 
                    variant="accent" 
                    className="hover:scale-105 transition-transform duration-300"
                    disabled={isSubscribed}
                  >
                    {isSubscribed ? (
                      'Subscribed! ✓'
                    ) : (
                      <>
                        Subscribe
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </>
                    )}
                  </Button>
                </form>
                
                <p className="text-white/60 text-sm">
                  No spam, unsubscribe anytime. Read our privacy policy.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid lg:grid-cols-6 gap-12">
            {/* Brand Section */}
            <div className="lg:col-span-2 space-y-6">
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <div className="w-12 h-12 bg-gradient-hero rounded-xl flex items-center justify-center">
                    <img src="/fiberix-logo.svg" alt="Fiberix Logo" className="w-7 h-7" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-hero rounded-xl blur-lg opacity-30"></div>
                </div>
                <div>
                  <span className="text-2xl font-bold bg-gradient-to-r from-white to-accent bg-clip-text text-transparent">
                    Fiberix
                  </span>
                  <div className="text-white/60 text-sm">Next-Gen ISP Platform</div>
                </div>
              </div>
              
              <p className="text-white/80 leading-relaxed">
                Empowering internet service providers worldwide with AI-powered automation, 
                intelligent insights, and seamless customer experiences.
              </p>

              {/* Contact Info */}
              <div className="space-y-3">
                {contactInfo.map((contact, index) => (
                  <a
                    key={index}
                    href={contact.href}
                    className="flex items-center space-x-3 text-white/80 hover:text-white transition-colors group"
                  >
                    <contact.icon className="w-5 h-5 text-accent group-hover:scale-110 transition-transform duration-300" />
                    <span>{contact.text}</span>
                  </a>
                ))}
              </div>

              {/* Social Links */}
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center hover:bg-accent hover:scale-110 transition-all duration-300 group"
                  >
                    <social.icon className="w-5 h-5 group-hover:text-white transition-colors duration-300" />
                  </a>
                ))}
              </div>
            </div>

            {/* Links Sections */}
            {footerSections.map((section) => (
              <div key={section.title} className="space-y-4">
                <h4 className="font-semibold text-lg text-white">{section.title}</h4>
                <ul className="space-y-3">
                  {section.links.map((link) => (
                    <li key={link.name}>
                      <a 
                        href={link.href} 
                        className="text-white/70 hover:text-accent transition-colors duration-300 hover:translate-x-1 inline-block"
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-6">
                <p className="text-white/60 text-sm">
                  © 2024 Fiberix. Revolutionizing ISP operations worldwide.
                </p>
                <div className="flex space-x-6">
                  <a href="#" className="text-white/60 hover:text-white text-sm transition-colors">
                    Privacy Policy
                  </a>
                  <a href="#" className="text-white/60 hover:text-white text-sm transition-colors">
                    Terms of Service
                  </a>
                  <a href="#" className="text-white/60 hover:text-white text-sm transition-colors">
                    Cookie Policy
                  </a>
                </div>
              </div>

              <div className="flex items-center space-x-2 text-white/60 text-sm">
                <span>Powered by</span>
                <span className="text-accent font-semibold">fiberixconnect.com</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};