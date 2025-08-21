import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  CreditCard, 
  Wifi, 
  Users, 
  HeadphonesIcon, 
  Calendar,
  BarChart3,
  Brain,
  Smartphone,
  Globe,
  Shield,
  Zap,
  ArrowRight,
  ChevronRight,
  Sparkles,
  Target,
  Rocket,
  TrendingUp
} from 'lucide-react';

const platformFeatures = [
  {
    icon: Brain,
    title: 'AI-Powered Intelligence',
    description: 'Machine learning algorithms that optimize your operations automatically.',
    features: [
      'Predictive billing analytics',
      'Automated customer insights', 
      'Smart network optimization',
      'Intelligent support routing'
    ],
    color: 'text-purple-500',
    gradient: 'from-purple-500 to-pink-500'
  },
  {
    icon: Smartphone,
    title: 'Mobile-First Experience',
    description: 'Built for the mobile era with responsive design and native apps.',
    features: [
      'Native iOS & Android apps',
      'Offline-capable field tools',
      'Real-time notifications',
      'Touch-optimized interface'
    ],
    color: 'text-blue-500',
    gradient: 'from-blue-500 to-cyan-500'
  },
  {
    icon: Globe,
    title: 'Global Scale Ready',
    description: 'Enterprise-grade infrastructure that scales with your growth.',
    features: [
      'Multi-region deployment',
      'Enterprise security',
      'API-first architecture',
      'White-label solutions'
    ],
    color: 'text-green-500',
    gradient: 'from-green-500 to-emerald-500'
  }
];

const businessSolutions = [
  {
    icon: Target,
    title: 'Revenue Optimization',
    subtitle: 'Maximize every dollar',
    description: 'AI-driven pricing strategies, automated upselling, and predictive churn prevention help you maximize revenue from every customer.',
    metrics: { primary: '35%', secondary: 'Revenue Increase' },
    features: ['Dynamic pricing', 'Upsell automation', 'Churn prediction']
  },
  {
    icon: Rocket,
    title: 'Operational Excellence',
    subtitle: 'Streamline everything',
    description: 'End-to-end automation from customer onboarding to support resolution, freeing your team to focus on growth.',
    metrics: { primary: '60%', secondary: 'Time Saved' },
    features: ['Process automation', 'Workflow optimization', 'Resource allocation']
  },
  {
    icon: TrendingUp,
    title: 'Customer Delight',
    subtitle: 'Exceed expectations',
    description: 'Proactive support, personalized experiences, and self-service capabilities that turn customers into advocates.',
    metrics: { primary: '4.9/5', secondary: 'Customer Satisfaction' },
    features: ['Proactive monitoring', 'Self-service portal', 'Personalization engine']
  }
];

export const InteractiveFeatures = () => {
  const [selectedFeature, setSelectedFeature] = useState(0);
  const [hoveredSolution, setHoveredSolution] = useState<number | null>(null);

  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-20">
          <Badge className="mb-6 bg-primary/10 text-primary border-primary/20">
            <Sparkles className="w-3 h-3 mr-1" />
            Next-Generation Platform
          </Badge>
          <h2 className="text-5xl font-bold mb-6">
            Built for the
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"> Future</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Experience the most advanced ISP management platform with cutting-edge technology, 
            intuitive design, and powerful automation that transforms how you operate.
          </p>
        </div>

        {/* Interactive Platform Features */}
        <div className="mb-24">
          <h3 className="text-3xl font-bold text-center mb-12">Platform Capabilities</h3>
          
          {/* Feature Tabs */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {platformFeatures.map((feature, index) => (
              <button
                key={index}
                onClick={() => setSelectedFeature(index)}
                className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                  selectedFeature === index
                    ? 'bg-primary text-primary-foreground shadow-glow'
                    : 'bg-secondary/50 text-foreground hover:bg-secondary'
                }`}
              >
                <feature.icon className="w-5 h-5 inline mr-2" />
                {feature.title}
              </button>
            ))}
          </div>

          {/* Selected Feature Content */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="flex items-center space-x-3">
                <div className={`w-12 h-12 bg-gradient-to-br ${platformFeatures[selectedFeature].gradient} rounded-xl flex items-center justify-center`}>
                  {(() => {
                    const IconComponent = platformFeatures[selectedFeature].icon;
                    return <IconComponent className="w-6 h-6 text-white" />;
                  })()}
                </div>
                <h4 className="text-2xl font-bold">{platformFeatures[selectedFeature].title}</h4>
              </div>
              
              <p className="text-lg text-muted-foreground leading-relaxed">
                {platformFeatures[selectedFeature].description}
              </p>
              
              <div className="grid sm:grid-cols-2 gap-3">
                {platformFeatures[selectedFeature].features.map((feature, idx) => (
                  <div key={idx} className="flex items-center space-x-2">
                    <ChevronRight className="w-4 h-4 text-primary" />
                    <span className="text-foreground">{feature}</span>
                  </div>
                ))}
              </div>

              <Button 
                variant="outline" 
                className="group"
                onClick={() => window.location.href = '/login'}
              >
                Learn More
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
              </Button>
            </div>

            <div className="relative">
              <div className="bg-gradient-card rounded-3xl p-8 shadow-card border border-border">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h5 className="text-xl font-semibold">Feature Showcase</h5>
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    {[1, 2, 3, 4].map((item) => (
                      <div key={item} className="bg-secondary/50 rounded-lg p-4 animate-fade-in" style={{ animationDelay: `${item * 0.1}s` }}>
                        <div className="h-3 bg-primary/20 rounded mb-2"></div>
                        <div className="h-2 bg-primary/10 rounded w-3/4"></div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="h-32 bg-gradient-to-br from-primary/20 to-accent/20 rounded-xl flex items-center justify-center">
                    {(() => {
                      const IconComponent = platformFeatures[selectedFeature].icon;
                      return <IconComponent className={`w-16 h-16 ${platformFeatures[selectedFeature].color}`} />;
                    })()}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Business Solutions */}
        <div>
          <h3 className="text-3xl font-bold text-center mb-12">Business Impact</h3>
          <div className="grid lg:grid-cols-3 gap-8">
            {businessSolutions.map((solution, index) => (
              <Card 
                key={index}
                className={`hover:shadow-glow transition-all duration-500 hover:-translate-y-2 cursor-pointer ${
                  hoveredSolution === index ? 'scale-105' : ''
                }`}
                onMouseEnter={() => setHoveredSolution(index)}
                onMouseLeave={() => setHoveredSolution(null)}
              >
                <CardHeader className="pb-4">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-12 h-12 bg-gradient-hero rounded-xl flex items-center justify-center">
                      <solution.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-xl">{solution.title}</CardTitle>
                      <CardDescription className="text-accent font-medium">{solution.subtitle}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-6">
                  <p className="text-muted-foreground leading-relaxed">{solution.description}</p>
                  
                  <div className="bg-gradient-card rounded-xl p-4 border border-border">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-primary mb-1">{solution.metrics.primary}</div>
                      <div className="text-sm text-muted-foreground">{solution.metrics.secondary}</div>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    {solution.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center space-x-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-20">
          <div className="bg-gradient-hero rounded-3xl p-12 text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-shimmer"></div>
            <div className="relative z-10">
              <h3 className="text-3xl font-bold mb-4">Ready to revolutionize your ISP?</h3>
              <p className="text-white/90 mb-8 max-w-2xl mx-auto">
                Join the future of ISP management with our comprehensive platform
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  variant="accent" 
                  size="lg" 
                  className="text-lg px-8 py-4"
                  onClick={() => window.location.href = '/login'}
                >
                  <Zap className="w-5 h-5 mr-2" />
                  Start Free Trial
                </Button>
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="text-lg px-8 py-4 border-white/30 text-white hover:bg-white/10"
                  onClick={() => window.open('http://localhost:8080/dashboard', '_blank')}
                >
                  Schedule Demo
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};