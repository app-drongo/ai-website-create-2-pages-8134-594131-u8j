'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check, Star, Zap, Shield, Users, Headphones } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function Pricing() {
  const router = useRouter();
  const [isAnnual, setIsAnnual] = useState(false);

  // ACTION_PLACEHOLDER_START
  const handleStarterPlan = () => {
    router.push('/');
  };
  const handleProfessionalPlan = () => {
    router.push('/');
  };
  const handleEnterprisePlan = () => {
    router.push('/');
  };
  const handleScheduleDemo = () => {
    router.push('/');
  };
  // ACTION_PLACEHOLDER_END

  const plans = [
    {
      name: 'Baobab',
      description: 'Perfect for emerging entrepreneurs and small ventures',
      price: isAnnual ? 'Free' : 'Free',
      originalPrice: null,
      period: '',
      badge: null,
      features: [
        'Up to 5 cultural projects',
        'Traditional design templates',
        'Community marketplace access',
        '2GB secure storage',
        'Basic heritage analytics',
        'Mobile-first design',
      ],
      cta: 'Start Your Journey',
      popular: false,
      icon: Shield,
      handler: handleStarterPlan,
    },
    {
      name: 'Savanna',
      description: 'Ideal for growing businesses embracing African innovation',
      price: isAnnual ? '$23' : '$29',
      originalPrice: isAnnual ? '$29' : null,
      period: '/month',
      badge: 'Most Chosen',
      features: [
        'Unlimited cultural projects',
        'Premium Afrocentric templates',
        'Priority heritage support',
        '150GB cloud storage',
        'Advanced market analytics',
        'Custom domain integration',
        'Team collaboration tools',
        'API access & integrations',
        'Multi-language support',
      ],
      cta: 'Embrace Innovation',
      popular: true,
      icon: Users,
      handler: handleProfessionalPlan,
    },
    {
      name: 'Ubuntu',
      description: 'For large organizations building continental impact',
      price: 'Custom',
      originalPrice: null,
      period: '',
      badge: 'Enterprise Ready',
      features: [
        'Everything in Savanna plan',
        'Unlimited secure storage',
        '24/7 dedicated support',
        'Custom African integrations',
        'Enterprise-grade security',
        'SLA with 99.9% uptime',
        'Dedicated success manager',
        'Custom training programs',
        'White-label solutions',
      ],
      cta: 'Build Together',
      popular: false,
      icon: Headphones,
      handler: handleEnterprisePlan,
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-background via-accent/5 to-primary/5">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2 border-primary/30 text-primary">
            Investment Plans
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Transparent Pricing for
            <span className="block bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
              African Excellence
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8">
            Choose the plan that grows with your vision. Built for African entrepreneurs, designed
            for global impact. No hidden costs, just honest value.
          </p>

          {/* Billing Toggle */}
          <div className="inline-flex items-center p-1 bg-muted/50 rounded-lg border border-primary/20">
            <button
              onClick={() => setIsAnnual(false)}
              className={cn(
                'px-4 py-2 text-sm font-medium rounded-md transition-all',
                !isAnnual
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              Monthly
            </button>
            <button
              onClick={() => setIsAnnual(true)}
              className={cn(
                'px-4 py-2 text-sm font-medium rounded-md transition-all flex items-center gap-2',
                isAnnual
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              Annual
              <Badge variant="secondary" className="text-xs bg-accent/20 text-accent-foreground">
                Save 20%
              </Badge>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {plans.map((plan, index) => {
            const IconComponent = plan.icon;
            return (
              <Card
                key={index}
                className={cn(
                  'relative overflow-hidden transition-all duration-300 hover:shadow-xl',
                  plan.popular
                    ? 'border-primary/50 shadow-lg shadow-primary/10 scale-105 bg-gradient-to-br from-card via-primary/5 to-accent/5'
                    : 'border-border/50 hover:border-primary/30 bg-card/50 backdrop-blur-sm'
                )}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <Badge className="bg-gradient-to-r from-primary to-accent text-primary-foreground px-4 py-1 shadow-lg">
                      <Star className="size-3 mr-1 fill-current" />
                      {plan.badge}
                    </Badge>
                  </div>
                )}

                <CardHeader className="relative text-center pb-8">
                  {plan.badge && !plan.popular && (
                    <Badge
                      variant="outline"
                      className="mb-4 mx-auto w-fit border-accent/50 text-accent"
                    >
                      {plan.badge}
                    </Badge>
                  )}

                  <div className="mb-4 mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <IconComponent className="size-6 text-primary" />
                  </div>

                  <CardTitle className="text-2xl mb-2 text-foreground">{plan.name}</CardTitle>
                  <CardDescription className="text-base mb-6 text-muted-foreground">
                    {plan.description}
                  </CardDescription>

                  <div className="flex items-end justify-center gap-1">
                    <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                    {plan.period && (
                      <span className="text-muted-foreground mb-1">{plan.period}</span>
                    )}
                  </div>
                  {plan.originalPrice && (
                    <div className="text-sm text-muted-foreground mt-1">
                      <span className="line-through">{plan.originalPrice}/month</span>
                    </div>
                  )}
                </CardHeader>

                <CardContent className="relative space-y-6">
                  {/* Features List */}
                  <ul className="space-y-3">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center gap-3">
                        <div className="size-5 rounded-full bg-primary/15 flex items-center justify-center flex-shrink-0 border border-primary/20">
                          <Check className="size-3 text-primary" />
                        </div>
                        <span className="text-sm text-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA Button */}
                  <Button
                    onClick={plan.handler}
                    className={cn(
                      'w-full text-base py-6 font-semibold transition-all duration-300',
                      plan.popular
                        ? 'bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 shadow-lg hover:shadow-xl'
                        : 'border-primary/30 hover:bg-primary/5'
                    )}
                    variant={plan.popular ? 'default' : 'outline'}
                  >
                    {plan.popular && <Zap className="size-4 mr-2" />}
                    {plan.cta}
                  </Button>

                  {plan.name === 'Savanna' && (
                    <p className="text-center text-sm text-muted-foreground">
                      14-day free trial • No payment required • Cancel anytime
                    </p>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Bottom Section */}
        <div className="text-center mt-16 max-w-2xl mx-auto">
          <div className="p-8 rounded-2xl bg-gradient-to-r from-primary/10 via-accent/10 to-secondary/10 border border-primary/20">
            <h3 className="text-xl font-semibold mb-4 text-foreground">
              Building Something Unique?
            </h3>
            <p className="text-muted-foreground mb-6">
              We create custom solutions for organizations making continental impact. Let's
              collaborate to bring your vision to life with African innovation at its core.
            </p>
            <Button
              onClick={handleScheduleDemo}
              variant="outline"
              size="lg"
              className="border-primary/30 hover:bg-primary/5 hover:border-primary/50"
            >
              Schedule Discovery Call
            </Button>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 text-center">
          <p className="text-sm text-muted-foreground mb-4">
            Trusted by 10,000+ African entrepreneurs
          </p>
          <div className="flex justify-center items-center gap-8 opacity-60">
            <div className="text-xs font-medium">🌍 Pan-African</div>
            <div className="text-xs font-medium">🔒 Bank-Grade Security</div>
            <div className="text-xs font-medium">📱 Mobile-First</div>
            <div className="text-xs font-medium">🚀 99.9% Uptime</div>
          </div>
        </div>
      </div>
    </section>
  );
}
