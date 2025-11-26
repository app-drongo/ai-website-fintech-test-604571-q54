'use client';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Circleee, Shield, Lock, Award } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FOOTER = {
  companyName: 'FinTech Test',
  tagline: 'Revolutionizing finance through intelligent technology and seamless digital solutions',
  copyright: '© 2024 FinTech Test. All rights reserved.',
  compliance: 'Licensed financial technology provider. Member FDIC.',

  // Navigation sections
  productLinks: [
    { label: 'Digital Banking', href: '/banking' },
    { label: 'Investment Platform', href: '/investments' },
    { label: 'Payment Solutions', href: '/payments' },
  ],

  companyLinks: [
    { label: 'About Us', href: '/about' },
    { label: 'Careers', href: '/careers' },
    { label: 'Security', href: '/security' },
  ],

  legalLinks: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
    { label: 'Compliance', href: '/compliance' },
  ],

  // Social media
  linkedinUrl: 'https://linkedin.com/company/fintech-test',

  // Contact
  supportEmail: 'support@fintechtest.com',
  supportPhone: '1-800-FINTECH',
} as const;

type FooterProps = Partial<typeof DEFAULT_FOOTER>;

export default function Footer(props: FooterProps) {
  const config = { ...DEFAULT_FOOTER, ...props };
  const navigate = useSmartNavigation();

  const handleLinkClick = (href: string) => {
    navigate(href);
  };

  const handleSocialClick = (url: string) => {
    if (typeof window !== 'undefined') {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <section id="footer" className="bg-card text-card-foreground border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {/* Main Footer Content */}
        <div className="grid gap-8 lg:gap-12 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Shield className="w-4 h-4 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-bold text-foreground">
                <span data-editable="companyName">{config.companyName}</span>
              </h3>
            </div>
            <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
              <span data-editable="tagline">{config.tagline}</span>
            </p>

            {/* Social Media */}
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleSocialClick(config.linkedinUrl)}
                data-editable-href="linkedinUrl"
                data-href={config.linkedinUrl}
                className="bg-background hover:bg-accent hover:text-accent-foreground"
              >
                <Circleee className="w-4 h-4" />
                <span className="sr-only">LinkedIn</span>
              </Button>
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Products</h4>
            <ul className="space-y-3">
              {config.productLinks.map((link, idx) => (
                <li key={idx}>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleLinkClick(link.href)}
                    data-editable-href={`productLinks[${idx}].href`}
                    data-href={link.href}
                    className="h-auto p-0 text-muted-foreground hover:text-foreground justify-start"
                  >
                    <span data-editable={`productLinks[${idx}].label`}>{link.label}</span>
                  </Button>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Company</h4>
            <ul className="space-y-3">
              {config.companyLinks.map((link, idx) => (
                <li key={idx}>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleLinkClick(link.href)}
                    data-editable-href={`companyLinks[${idx}].href`}
                    data-href={link.href}
                    className="h-auto p-0 text-muted-foreground hover:text-foreground justify-start"
                  >
                    <span data-editable={`companyLinks[${idx}].label`}>{link.label}</span>
                  </Button>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Support */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Legal & Support</h4>
            <ul className="space-y-3 mb-6">
              {config.legalLinks.map((link, idx) => (
                <li key={idx}>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleLinkClick(link.href)}
                    data-editable-href={`legalLinks[${idx}].href`}
                    data-href={link.href}
                    className="h-auto p-0 text-muted-foreground hover:text-foreground justify-start"
                  >
                    <span data-editable={`legalLinks[${idx}].label`}>{link.label}</span>
                  </Button>
                </li>
              ))}
            </ul>

            {/* Contact Info */}
            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Lock className="w-3 h-3" />
                <span data-editable="supportEmail">{config.supportEmail}</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-3 h-3" />
                <span data-editable="supportPhone">{config.supportPhone}</span>
              </div>
            </div>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Bottom Section */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">
              <span data-editable="copyright">{config.copyright}</span>
            </p>
            <p className="text-xs text-muted-foreground">
              <span data-editable="compliance">{config.compliance}</span>
            </p>
          </div>

          {/* Trust Indicators */}
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <Shield className="w-3 h-3" />
              <span>Bank-Level Security</span>
            </div>
            <div className="flex items-center gap-1">
              <Lock className="w-3 h-3" />
              <span>256-bit SSL</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
