import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  PlayCircle, 
  Star, 
  Users, 
  Zap, 
  TrendingUp, 
  Shield, 
  Clock,
  CheckCircle2,
  ArrowRight,
  Sparkles
} from 'lucide-react';
import heroImage from '@/assets/hero-network.jpg';

export const EnhancedHero = () => {
  const [currentStat, setCurrentStat] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const navigate = useNavigate();

  const stats = [
    { number: '1000+', label: 'ISPs Worldwide', icon: Users },
    { number: '50%', label: 'Cost Reduction', icon: TrendingUp },
    { number: '99.9%', label: 'Uptime Guarantee', icon: Shield },
    { number: '24/7', label: 'Expert Support', icon: Clock }
  ];

  const features = [
    'AI-Powered Billing Automation',
    'Real-Time Network Intelligence',
    'Unified Customer Experience',
    'Mobile-First Field Operations'
  ];

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentStat((prev) => (prev + 1) % stats.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Dynamic Background */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-fiber-navy/95 via-fiber-blue/90 to-fiber-teal/85" />
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-glow/20 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className={`text-white space-y-8 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>
            <div className="space-y-6">
              <div className="flex items-center space-x-3">
                <Badge className="bg-primary-glow/20 text-primary-glow border-primary-glow/30 backdrop-blur-sm">
                  <Sparkles className="w-3 h-3 mr-1" />
                  Next-Generation ISP Platform
                </Badge>
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                  ))}
                </div>
              </div>

              <h1 className="text-6xl lg:text-7xl font-bold leading-tight">
                <span className="block">Transform Your</span>
                <span className="block bg-gradient-to-r from-primary-glow to-accent bg-clip-text text-transparent">
                  ISP Operations
                </span>
              </h1>

              <p className="text-xl text-white/90 leading-relaxed max-w-2xl">
                The most advanced ISP management platform built for modern internet providers. 
                Automate everything, delight customers, and scale effortlessly with AI-powered intelligence.
              </p>
            </div>

            {/* Animated Features List */}
            <div className="grid sm:grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <div 
                  key={feature} 
                  className="flex items-center space-x-3 animate-fade-in"
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  <div className="w-6 h-6 bg-gradient-accent rounded-full flex items-center justify-center">
                    <CheckCircle2 className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-white/95 font-medium">{feature}</span>
                </div>
              ))}
            </div>

            {/* Enhanced CTA Section */}
            <div className="flex flex-col sm:flex-row gap-6">
              <Button 
                variant="hero" 
                size="lg" 
                className="text-lg px-10 py-6 hover:scale-105 transition-all duration-300 animate-pulse-glow group"
                onClick={() => navigate('/login')}
              >
                <Zap className="w-5 h-5 mr-2 group-hover:animate-spin transition-transform duration-300" />
                Get Started
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="text-lg px-10 py-6 border-white/30 text-white hover:bg-white/10 hover:border-white/50 backdrop-blur-sm group"
                onClick={() => window.open('http://localhost:8080/dashboard', '_blank')}
              >
                <PlayCircle className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform duration-300" />
                Watch Demo
              </Button>
            </div>

            {/* Rotating Stats */}
            <div className="flex items-center space-x-8 pt-4">
              <div className="flex items-center space-x-3">
                <div className="relative">
                  {stats.map((stat, index) => (
                    <div
                      key={index}
                      className={`absolute inset-0 transition-all duration-500 ${
                        index === currentStat ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-accent rounded-full flex items-center justify-center">
                          <stat.icon className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-white">{stat.number}</div>
                          <div className="text-white/80 text-sm">{stat.label}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                  <div className="w-32 h-16"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content - Interactive Dashboard Preview */}
          <div className="hidden lg:block">
            <div className="relative">
              {/* Main Dashboard Card */}
              <div className="bg-gradient-card rounded-3xl p-8 shadow-glow backdrop-blur-sm border border-white/10 animate-scale-in">
                <div className="space-y-6">
                  {/* Header */}
                  <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-bold text-white">Live Dashboard</h3>
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                      <span className="text-white/80 text-sm">Live</span>
                    </div>
                  </div>

                  {/* Metrics Grid */}
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { label: 'Active Users', value: '2,847', change: '+12%' },
                      { label: 'Revenue', value: '$89.2K', change: '+28%' },
                      { label: 'Network Health', value: '99.8%', change: '+0.2%' },
                      { label: 'Support Tickets', value: '23', change: '-45%' }
                    ].map((metric, index) => (
                      <div 
                        key={metric.label} 
                        className="bg-white/10 rounded-2xl p-4 backdrop-blur-sm animate-fade-in"
                        style={{ animationDelay: `${index * 0.2}s` }}
                      >
                        <div className="text-white/80 text-sm">{metric.label}</div>
                        <div className="text-white text-xl font-bold">{metric.value}</div>
                        <div className="text-accent text-sm">{metric.change}</div>
                      </div>
                    ))}
                  </div>

                  {/* Activity Feed */}
                  <div className="space-y-3">
                    <h4 className="text-white font-semibold">Recent Activity</h4>
                    {[
                      'New customer onboarded automatically',
                      'Payment processed for 127 customers',
                      'Network issue resolved via AI'
                    ].map((activity, index) => (
                      <div 
                        key={index} 
                        className="flex items-center space-x-3 animate-fade-in"
                        style={{ animationDelay: `${index * 0.3}s` }}
                      >
                        <div className="w-2 h-2 bg-accent rounded-full"></div>
                        <span className="text-white/90 text-sm">{activity}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-hero rounded-2xl flex items-center justify-center animate-float">
                <Zap className="w-12 h-12 text-white" />
              </div>
              <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-gradient-accent rounded-2xl flex items-center justify-center animate-float" style={{ animationDelay: '1s' }}>
                <Users className="w-10 h-10 text-white" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="flex flex-col items-center space-y-2 animate-bounce">
          <span className="text-white/60 text-sm">Explore Platform</span>
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  );
};