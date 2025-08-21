import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { 
  ChevronRight, 
  Search, 
  Globe, 
  Zap, 
  Menu, 
  X,
  Wifi,
  BarChart3,
  Users,
  CreditCard,
  Shield,
  Activity,
  Settings,
  Headphones,
  Smartphone,
  Monitor,
  Server,
  Database,
  Cloud,
  Zap as Lightning
} from 'lucide-react';

const megaMenuItems = [
  {
    category: 'Network Management',
    items: [
      { name: 'AI Billing Engine', description: 'Automated billing with intelligent insights', icon: CreditCard },
      { name: 'Network Intelligence', description: 'Real-time monitoring and analytics', icon: BarChart3 },
      { name: 'Customer Experience', description: 'Seamless customer interactions', icon: Users },
      { name: 'Field Operations', description: 'Mobile workforce management', icon: Smartphone }
    ]
  },
  {
    category: 'Business Solutions',
    items: [
      { name: 'Business Analytics', description: 'Comprehensive reporting dashboard', icon: Activity },
      { name: 'Security & Compliance', description: 'Enterprise-grade security', icon: Shield },
      { name: 'API Integration', description: 'Connect with existing systems', icon: Server },
      { name: 'Cloud Infrastructure', description: 'Scalable cloud solutions', icon: Cloud }
    ]
  }
];

export const ModernNavigation = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-background/95 backdrop-blur-lg border-b border-border shadow-soft' 
        : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Enhanced Logo */}
          <div className="flex items-center space-x-3 group cursor-pointer">
            <div className="relative">
              <div className="w-10 h-10 bg-gradient-hero rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <img src="/fiberix-logo.svg" alt="Fiberix Logo" className="w-6 h-6" />
              </div>
              <div className="absolute inset-0 bg-gradient-hero rounded-xl blur-lg opacity-30 group-hover:opacity-50 transition-opacity duration-300"></div>
            </div>
            <div>
              <span className="text-2xl font-bold bg-gradient-to-r from-fiber-blue to-fiber-teal bg-clip-text text-transparent">
                Fiberix
              </span>
              <div className="text-xs text-muted-foreground font-medium">ISP Platform</div>
            </div>
          </div>

          {/* Desktop Mega Menu */}
          <div className="hidden lg:flex items-center space-x-8">
            {/* Platform Dropdown */}
            <div className="relative group">
              <button className="flex items-center space-x-2 px-4 py-2 rounded-lg text-foreground hover:text-primary transition-all duration-300 hover:bg-secondary/50">
                <span className="font-medium">Platform</span>
                <ChevronRight className="w-4 h-4 group-hover:rotate-90 transition-transform duration-300" />
              </button>
              
              {/* Mega Menu */}
              <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 w-[800px] bg-background/95 backdrop-blur-xl border border-border rounded-2xl shadow-card p-8 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                <div className="grid grid-cols-2 gap-8">
                  {megaMenuItems.map((category) => (
                    <div key={category.category}>
                      <h3 className="text-lg font-semibold text-primary mb-4">{category.category}</h3>
                      <div className="space-y-3">
                        {category.items.map((item) => (
                          <a
                            key={item.name}
                            href="#"
                            className="flex items-start space-x-3 p-3 rounded-xl hover:bg-secondary/50 transition-all duration-300 group/item"
                          >
                            <div className="w-10 h-10 bg-gradient-hero rounded-lg flex items-center justify-center group-hover/item:scale-110 transition-transform duration-300">
                              <item.icon className="w-5 h-5 text-white" />
                            </div>
                            <div className="flex-1">
                              <div className="font-medium text-foreground group-hover/item:text-primary transition-colors duration-300">
                                {item.name}
                              </div>
                              <div className="text-sm text-muted-foreground">{item.description}</div>
                            </div>
                          </a>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="border-t border-border mt-6 pt-6">
                  <div className="flex justify-between items-center">
                    <div>
                      <h4 className="font-semibold text-foreground">Ready to transform your ISP?</h4>
                      <p className="text-sm text-muted-foreground">Join 1000+ ISPs already using Fiberix</p>
                    </div>
                    <Button 
                      variant="hero" 
                      className="animate-pulse-glow"
                      onClick={() => window.location.href = '/login'}
                    >
                      Start Free Trial
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            <a href="#solutions" className="text-foreground hover:text-primary transition-colors font-medium">Solutions</a>
            <a href="#pricing" className="text-foreground hover:text-primary transition-colors font-medium">Pricing</a>
            <a href="#success-stories" className="text-foreground hover:text-primary transition-colors font-medium">Success Stories</a>
            <a href="#resources" className="text-foreground hover:text-primary transition-colors font-medium">Resources</a>
          </div>

          {/* Enhanced CTA Section */}
          <div className="hidden lg:flex items-center space-x-4">
            <button className="p-2 rounded-lg hover:bg-secondary/50 transition-colors">
              <Search className="w-5 h-5 text-muted-foreground" />
            </button>
            <Button 
              variant="outline" 
              className="hover:scale-105 transition-transform duration-300"
              onClick={() => window.open('http://localhost:8080/dashboard', '_blank')}
            >
              <Globe className="w-4 h-4 mr-2" />
              Live Demo
            </Button>
            <Button 
              variant="hero" 
              className="animate-pulse-glow hover:scale-105 transition-transform duration-300"
              onClick={() => window.location.href = '/login'}
            >
              <Zap className="w-4 h-4 mr-2" />
              Get Started
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 rounded-lg hover:bg-secondary/50 transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Enhanced Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 bg-background/95 backdrop-blur-xl border-b border-border animate-slide-up">
            <div className="p-6 space-y-6">
              {megaMenuItems.map((category) => (
                <div key={category.category} className="space-y-3">
                  <h3 className="text-lg font-semibold text-primary">{category.category}</h3>
                  <div className="grid gap-3">
                    {category.items.map((item) => (
                      <a key={item.name} href="#" className="flex items-center space-x-3 p-3 rounded-lg hover:bg-secondary/50 transition-colors">
                        <item.icon className="w-5 h-5 text-primary" />
                        <div>
                          <div className="font-medium text-foreground">{item.name}</div>
                          <div className="text-sm text-muted-foreground">{item.description}</div>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              ))}
              <div className="pt-4 space-y-3">
                <Button 
                  variant="outline" 
                  className="w-full"
                  onClick={() => window.open('http://localhost:8080/dashboard', '_blank')}
                >
                  Live Demo
                </Button>
                <Button 
                  variant="hero" 
                  className="w-full"
                  onClick={() => window.location.href = '/login'}
                >
                  Get Started
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};