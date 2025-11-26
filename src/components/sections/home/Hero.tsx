'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  ArrowRight,
  Shield,
  Zap,
  TrendingUp,
  Users,
  DollarSign,
  Clock,
  Linkedin,
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_HERO = {
  headline: 'Transform Your Financial Future with Next-Gen Technology',
  subheadline:
    'Empowering businesses and individuals with cutting-edge fintech solutions that streamline payments, enhance security, and accelerate growth in the digital economy.',
  description:
    'Join thousands of forward-thinking companies leveraging our AI-powered platform to optimize financial operations, reduce costs, and unlock new revenue streams.',
  ctaText: 'Get Started Today',
  ctaHref: '/signup',
  secondaryCtaText: 'Watch Demo',
  secondaryCtaHref: '/demo',
  features: [
    {
      icon: 'Shield',
      title: 'Bank-Grade Security',
      description: 'Advanced encryption and fraud protection',
    },
    {
      icon: 'Zap',
      title: 'Instant Processing',
      description: 'Real-time transactions and settlements',
    },
    {
      icon: 'TrendingUp',
      title: 'Smart Analytics',
      description: 'AI-powered insights and forecasting',
    },
  ],
  stats: [
    { value: '99.9%', label: 'Uptime Guarantee', icon: 'Clock' },
    { value: '$2.5B+', label: 'Processed Monthly', icon: 'DollarSign' },
    { value: '10K+', label: 'Active Users', icon: 'Users' },
  ],
} as const;

type HeroProps = Partial<typeof DEFAULT_HERO>;

export default function Hero(props: HeroProps) {
  const config = { ...DEFAULT_HERO, ...props };
  const navigate = useSmartNavigation();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handlePrimaryClick = () => {
    navigate(config.ctaHref);
  };

  const handleSecondaryClick = () => {
    navigate(config.secondaryCtaHref);
  };

  const getIcon = (iconName: string) => {
    const icons = {
      Shield: Shield,
      Zap: Zap,
      TrendingUp: TrendingUp,
      Clock: Clock,
      DollarSign: DollarSign,
      Users: Users,
    };
    const IconComponent = icons[iconName as keyof typeof icons] || Shield;
    return <IconComponent className="h-6 w-6" />;
  };

  return (
    <section id="hero" className="bg-background text-foreground min-h-screen flex flex-col">
      {/* Main Hero Content */}
      <div className="flex-1 flex items-center py-20 lg:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            {/* Left Column - Content */}
            <div
              className={`space-y-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            >
              <div className="space-y-6">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                  <span
                    data-editable="headline"
                    className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent"
                  >
                    {config.headline}
                  </span>
                </h1>

                <p className="text-xl sm:text-2xl text-muted-foreground leading-relaxed">
                  <span data-editable="subheadline">{config.subheadline}</span>
                </p>

                <p className="text-lg text-muted-foreground">
                  <span data-editable="description">{config.description}</span>
                </p>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  onClick={handlePrimaryClick}
                  data-editable-href="ctaHref"
                  data-href={config.ctaHref}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 transform hover:scale-105"
                >
                  <span data-editable="ctaText">{config.ctaText}</span>
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>

                <Button
                  variant="outline"
                  size="lg"
                  onClick={handleSecondaryClick}
                  data-editable-href="secondaryCtaHref"
                  data-href={config.secondaryCtaHref}
                  className="border-border hover:bg-accent hover:text-accent-foreground transition-all duration-300"
                >
                  <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
                </Button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 pt-8">
                {config.stats.map((stat, idx) => (
                  <div key={idx} className="text-center">
                    <div className="flex justify-center mb-2 text-primary">
                      {getIcon(stat.icon)}
                    </div>
                    <div className="text-2xl sm:text-3xl font-bold text-foreground">
                      <span data-editable={`stats[${idx}].value`}>{stat.value}</span>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      <span data-editable={`stats[${idx}].label`}>{stat.label}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column - Features */}
            <div
              className={`space-y-6 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            >
              {config.features.map((feature, idx) => (
                <Card
                  key={idx}
                  className="bg-card text-card-foreground border-border hover:bg-accent/5 transition-all duration-300 transform hover:scale-105"
                >
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="bg-primary/10 text-primary p-3 rounded-lg">
                        {getIcon(feature.icon)}
                      </div>
                      <div className="space-y-2">
                        <h3 className="text-xl font-semibold">
                          <span data-editable={`features[${idx}].title`}>{feature.title}</span>
                        </h3>
                        <p className="text-muted-foreground">
                          <span data-editable={`features[${idx}].description`}>
                            {feature.description}
                          </span>
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-muted text-muted-foreground py-8 border-t border-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center">
            <div className="flex items-center space-x-2 text-primary hover:text-primary/80 transition-colors duration-300">
              <Linkedin className="h-6 w-6" />
              <span className="text-sm font-medium">Connect with us</span>
            </div>
          </div>
        </div>
      </footer>
    </section>
  );
}
