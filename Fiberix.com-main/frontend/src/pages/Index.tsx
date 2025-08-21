import { ModernNavigation } from '@/components/ModernNavigation';
import { EnhancedHero } from '@/components/EnhancedHero';
import { InteractiveFeatures } from '@/components/InteractiveFeatures';
import { SuccessShowcase } from '@/components/SuccessShowcase';
import { ModernFooter } from '@/components/ModernFooter';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <ModernNavigation />
      <EnhancedHero />
      <InteractiveFeatures />
      <SuccessShowcase />
      <ModernFooter />
    </div>
  );
};

export default Index;
