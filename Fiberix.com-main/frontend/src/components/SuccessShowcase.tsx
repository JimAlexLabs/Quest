import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Star, 
  ArrowRight, 
  Quote,
  TrendingUp,
  Users,
  DollarSign,
  Zap,
  Award,
  ChevronLeft,
  ChevronRight,
  Building,
  MapPin
} from 'lucide-react';

const successStories = [
  {
    company: 'TechNet Solutions',
    location: 'Austin, Texas',
    type: 'Rural WISP',
    challenge: 'Manual billing processes and network monitoring',
    solution: 'Complete platform automation with AI-powered insights',
    results: {
      revenue: '+45%',
      efficiency: '+70%',
      satisfaction: '4.9/5'
    },
    quote: "Fiberix transformed our entire operation. We've automated 90% of our manual processes and our customers are happier than ever.",
    author: 'Sarah Johnson',
    role: 'CEO, TechNet Solutions',
    image: '👩‍💼'
  },
  {
    company: 'MetroFiber Networks',
    location: 'Sydney, Australia',
    type: 'Urban Fiber ISP',
    challenge: 'Customer onboarding bottlenecks and support ticket overflow',
    solution: 'Streamlined workflows and intelligent support automation',
    results: {
      onboarding: '5x faster',
      tickets: '-60%',
      churn: '-40%'
    },
    quote: "The onboarding automation alone saved us 20 hours per week. Our support team can now focus on complex issues while AI handles routine requests.",
    author: 'Marcus Chen',
    role: 'Operations Director',
    image: '👨‍💻'
  },
  {
    company: 'ConnectAfrica',
    location: 'Cape Town, South Africa',
    type: 'Emerging Market ISP',
    challenge: 'Payment collection and service reliability in emerging markets',
    solution: 'Multi-channel payment integration and proactive network monitoring',
    results: {
      collection: '+85%',
      uptime: '99.8%',
      growth: '+120%'
    },
    quote: "Fiberix helped us overcome the unique challenges of emerging markets. Our payment collection improved dramatically and network reliability is now world-class.",
    author: 'Amara Okafor',
    role: 'Founder & CTO',
    image: '👩‍🔬'
  }
];

const impactMetrics = [
  {
    metric: '1000+',
    label: 'ISPs Worldwide',
    description: 'Trust our platform',
    icon: Building,
    growth: '+200% YoY'
  },
  {
    metric: '$2.3B+',
    label: 'Revenue Managed',
    description: 'Through our platform',
    icon: DollarSign,
    growth: '+150% YoY'
  },
  {
    metric: '50M+',
    label: 'End Customers',
    description: 'Served globally',
    icon: Users,
    growth: '+180% YoY'
  },
  {
    metric: '99.9%',
    label: 'Platform Uptime',
    description: 'Enterprise reliability',
    icon: Zap,
    growth: 'Consistent'
  }
];

const awards = [
  { name: 'ISP Technology Leader', year: '2024', org: 'Broadband Now' },
  { name: 'Best SaaS Platform', year: '2024', org: 'TechCrunch' },
  { name: 'Customer Choice Award', year: '2023', org: 'G2' },
  { name: 'Innovation Excellence', year: '2023', org: 'ISP World' }
];

export const SuccessShowcase = () => {
  const [currentStory, setCurrentStory] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const nextStory = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentStory((prev) => (prev + 1) % successStories.length);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const prevStory = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentStory((prev) => (prev - 1 + successStories.length) % successStories.length);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const story = successStories[currentStory];

  return (
    <section className="py-24 bg-gradient-to-br from-secondary/30 via-background to-accent/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <Badge className="mb-6 bg-accent/10 text-accent border-accent/20">
            <Award className="w-3 h-3 mr-1" />
            Customer Success
          </Badge>
          <h2 className="text-5xl font-bold mb-6">
            Transforming ISPs
            <span className="block bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
              Worldwide
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            See how forward-thinking ISPs are revolutionizing their operations and achieving 
            remarkable growth with our platform.
          </p>
        </div>

        {/* Impact Metrics */}
        <div className="grid md:grid-cols-4 gap-8 mb-20">
          {impactMetrics.map((metric, index) => (
            <Card key={index} className="text-center hover:shadow-glow transition-all duration-300 hover:-translate-y-2">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-gradient-hero rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <metric.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-3xl font-bold text-primary mb-2">{metric.metric}</div>
                <div className="font-semibold text-foreground mb-1">{metric.label}</div>
                <div className="text-sm text-muted-foreground mb-3">{metric.description}</div>
                <Badge variant="outline" className="text-accent border-accent/30">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  {metric.growth}
                </Badge>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Featured Success Story */}
        <div className="mb-20">
          <h3 className="text-3xl font-bold text-center mb-12">Featured Success Story</h3>
          
          <div className="relative">
            <Card className="overflow-hidden shadow-glow">
              <CardContent className="p-0">
                <div className="grid lg:grid-cols-2">
                  {/* Story Content */}
                  <div className="p-12 space-y-8">
                    <div className="space-y-4">
                      <div className="flex items-center space-x-3">
                        <div className="text-4xl">{story.image}</div>
                        <div>
                          <h4 className="text-2xl font-bold text-primary">{story.company}</h4>
                          <div className="flex items-center space-x-2 text-muted-foreground">
                            <MapPin className="w-4 h-4" />
                            <span>{story.location}</span>
                            <Badge variant="outline">{story.type}</Badge>
                          </div>
                        </div>
                      </div>

                      <div className="relative">
                        <Quote className="w-8 h-8 text-primary/20 absolute -top-2 -left-2" />
                        <blockquote className="text-lg text-foreground italic leading-relaxed pl-6">
                          {story.quote}
                        </blockquote>
                        <cite className="text-muted-foreground font-medium mt-4 block">
                          — {story.author}, {story.role}
                        </cite>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <h5 className="font-semibold text-foreground mb-2">Challenge</h5>
                        <p className="text-muted-foreground">{story.challenge}</p>
                      </div>
                      <div>
                        <h5 className="font-semibold text-foreground mb-2">Solution</h5>
                        <p className="text-muted-foreground">{story.solution}</p>
                      </div>
                    </div>
                  </div>

                  {/* Results Panel */}
                  <div className="bg-gradient-hero p-12 text-white flex flex-col justify-center">
                    <h5 className="text-2xl font-bold mb-8">Remarkable Results</h5>
                    <div className="space-y-6">
                      {Object.entries(story.results).map(([key, value]) => (
                        <div key={key} className="flex items-center justify-between">
                          <span className="text-white/90 capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                          <span className="text-2xl font-bold text-accent">{value}</span>
                        </div>
                      ))}
                    </div>
                    <Button 
                      variant="accent" 
                      className="mt-8 group"
                      onClick={() => window.open('http://localhost:8080/dashboard', '_blank')}
                    >
                      Read Full Case Study
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Navigation Arrows */}
            <button
              onClick={prevStory}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white shadow-lg rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300"
            >
              <ChevronLeft className="w-6 h-6 text-primary" />
            </button>
            <button
              onClick={nextStory}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white shadow-lg rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300"
            >
              <ChevronRight className="w-6 h-6 text-primary" />
            </button>

            {/* Story Indicators */}
            <div className="flex justify-center space-x-2 mt-6">
              {successStories.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentStory(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentStory ? 'bg-primary' : 'bg-border hover:bg-primary/50'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Awards & Recognition */}
        <div className="text-center">
          <h3 className="text-2xl font-bold mb-8">Awards & Recognition</h3>
          <div className="grid md:grid-cols-4 gap-6">
            {awards.map((award, index) => (
              <div key={index} className="bg-gradient-card rounded-xl p-6 border border-border">
                <Award className="w-8 h-8 text-accent mx-auto mb-3" />
                <div className="font-semibold text-foreground text-sm">{award.name}</div>
                <div className="text-primary font-bold">{award.year}</div>
                <div className="text-xs text-muted-foreground">{award.org}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Final CTA */}
        <div className="text-center mt-20">
          <div className="bg-fiber-navy rounded-3xl p-12 text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-shimmer"></div>
            <div className="relative z-10">
              <h3 className="text-3xl font-bold mb-4">Join the Success Stories</h3>
              <p className="text-white/90 mb-8 max-w-2xl mx-auto">
                Be the next ISP to transform your operations and achieve remarkable growth
              </p>
              <Button 
                variant="accent" 
                size="lg" 
                className="text-lg px-8 py-4 animate-pulse-glow"
                onClick={() => window.location.href = '/login'}
              >
                <Zap className="w-5 h-5 mr-2" />
                Start Your Transformation
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};