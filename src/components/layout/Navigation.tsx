'use client';

import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, X, TrendingUp, Shield, Zap } from 'lucide-react';
import { useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_NAVIGATION = {
  brandName: 'FinTech Pro',
  brandTagline: 'Smart Finance Solutions',
  navItems: [
    { label: 'Home', href: '#hero', icon: 'TrendingUp' },
    { label: 'Solutions', href: '/solutions', icon: 'Shield' },
    { label: 'Platform', href: '/platform', icon: 'Zap' },
  ],
  ctaText: 'Get Started',
  ctaHref: '/signup',
  loginText: 'Sign In',
  loginHref: '/login',
} as const;

type NavigationProps = Partial<typeof DEFAULT_NAVIGATION>;

export default function Navigation(props: NavigationProps) {
  const config = { ...DEFAULT_NAVIGATION, ...props };
  const navigate = useSmartNavigation();
  const [isOpen, setIsOpen] = useState(false);

  const getIcon = (iconName: string) => {
    const icons = {
      TrendingUp: TrendingUp,
      Shield: Shield,
      Zap: Zap,
    };
    const IconComponent = icons[iconName as keyof typeof icons] || TrendingUp;
    return <IconComponent className="h-4 w-4" />;
  };

  const handleNavClick = (href: string) => {
    navigate(href);
    setIsOpen(false);
  };

  return (
    <section id="navigation">
      <nav className="bg-background/95 backdrop-blur-sm border-b border-border sticky top-0 z-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Brand */}
            <div className="flex items-center space-x-3">
              <div className="bg-primary text-primary-foreground p-2 rounded-lg">
                <TrendingUp className="h-6 w-6" />
              </div>
              <div className="flex flex-col">
                <span
                  className="text-lg font-bold text-foreground cursor-pointer hover:text-primary transition-colors"
                  onClick={() => handleNavClick('#hero')}
                  data-editable="brandName"
                >
                  {config.brandName}
                </span>
                <span
                  className="text-xs text-muted-foreground hidden sm:block"
                  data-editable="brandTagline"
                >
                  {config.brandTagline}
                </span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <div className="flex items-center space-x-6">
                {config.navItems.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleNavClick(item.href)}
                    className="flex items-center space-x-2 text-muted-foreground hover:text-foreground transition-colors duration-200 group"
                    data-editable-href={`navItems[${idx}].href`}
                    data-href={item.href}
                  >
                    <span className="group-hover:text-primary transition-colors">
                      {getIcon(item.icon)}
                    </span>
                    <span data-editable={`navItems[${idx}].label`}>{item.label}</span>
                  </button>
                ))}
              </div>

              <div className="flex items-center space-x-3">
                <Button
                  variant="ghost"
                  onClick={() => handleNavClick(config.loginHref)}
                  className="text-muted-foreground hover:text-foreground"
                  data-editable-href="loginHref"
                  data-href={config.loginHref}
                >
                  <span data-editable="loginText">{config.loginText}</span>
                </Button>
                <Button
                  onClick={() => handleNavClick(config.ctaHref)}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg hover:shadow-xl transition-all duration-200"
                  data-editable-href="ctaHref"
                  data-href={config.ctaHref}
                >
                  <span data-editable="ctaText">{config.ctaText}</span>
                </Button>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <Sheet open={isOpen} onOpenChange={setIsOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="sm" className="p-2">
                    <Menu className="h-6 w-6" />
                    <span className="sr-only">Open menu</span>
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-80 bg-card text-card-foreground">
                  <div className="flex flex-col h-full">
                    {/* Mobile Header */}
                    <div className="flex items-center justify-between pb-6 border-b border-border">
                      <div className="flex items-center space-x-3">
                        <div className="bg-primary text-primary-foreground p-2 rounded-lg">
                          <TrendingUp className="h-5 w-5" />
                        </div>
                        <div>
                          <span
                            className="font-bold text-card-foreground"
                            data-editable="brandName"
                          >
                            {config.brandName}
                          </span>
                          <p className="text-xs text-muted-foreground" data-editable="brandTagline">
                            {config.brandTagline}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Mobile Navigation */}
                    <div className="flex-1 py-6">
                      <div className="space-y-4">
                        {config.navItems.map((item, idx) => (
                          <button
                            key={idx}
                            onClick={() => handleNavClick(item.href)}
                            className="flex items-center space-x-3 w-full p-3 rounded-lg hover:bg-accent hover:text-accent-foreground transition-colors duration-200 group"
                            data-editable-href={`navItems[${idx}].href`}
                            data-href={item.href}
                          >
                            <span className="text-primary group-hover:text-accent-foreground">
                              {getIcon(item.icon)}
                            </span>
                            <span className="font-medium" data-editable={`navItems[${idx}].label`}>
                              {item.label}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Mobile CTA */}
                    <div className="border-t border-border pt-6 space-y-3">
                      <Button
                        variant="outline"
                        onClick={() => handleNavClick(config.loginHref)}
                        className="w-full"
                        data-editable-href="loginHref"
                        data-href={config.loginHref}
                      >
                        <span data-editable="loginText">{config.loginText}</span>
                      </Button>
                      <Button
                        onClick={() => handleNavClick(config.ctaHref)}
                        className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                        data-editable-href="ctaHref"
                        data-href={config.ctaHref}
                      >
                        <span data-editable="ctaText">{config.ctaText}</span>
                      </Button>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </nav>
    </section>
  );
}
