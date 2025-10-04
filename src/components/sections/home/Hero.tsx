// components/hero/SplitHero.tsx
'use client';
import { Button } from '@/components/ui/button';
import { ArrowRight, CheckCircle2, Play } from 'lucide-react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function Hero() {
  const router = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false);

  // ACTION_PLACEHOLDER_START
  const handlePrimaryAction = () => {
    router.push('/pricing');
  };

  const handleSecondaryAction = () => {
    setIsModalOpen(true);
  };
  // ACTION_PLACEHOLDER_END

  return (
    <section className="relative overflow-hidden bg-background">
      {/* African-inspired gradient and pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-accent/5 to-secondary/15" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(139,69,19,0.08)_1px,transparent_1px)] [background-size:32px_32px] opacity-60" />

      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 py-20 sm:py-24 lg:grid-cols-2 lg:gap-20 lg:py-32">
          {/* LEFT: Content */}
          <div className="flex flex-col justify-center">
            {/* Badge */}
            <div className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-primary/30 bg-primary/15 px-4 py-2 text-sm font-medium text-primary">
              <span className="inline-block h-2 w-2 rounded-full bg-accent animate-pulse"></span>
              Celebrating African Heritage
            </div>

            {/* Headline */}
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Embrace the vibrant
              <span className="block bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
                Spirit of Africa
              </span>
            </h1>

            {/* Description */}
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Experience the rich tapestry of African culture through our curated collection of art,
              music, and stories that celebrate the continent's diverse heritage and modern
              innovation.
            </p>

            {/* Feature list */}
            <ul className="mt-6 grid gap-3 text-sm text-muted-foreground sm:grid-cols-2">
              {[
                'Authentic African artworks',
                'Cultural storytelling',
                'Community-driven platform',
                'Supporting local artists',
              ].map(item => (
                <li key={item} className="flex items-center gap-2">
                  <CheckCircle2 className="size-4 text-accent" />
                  {item}
                </li>
              ))}
            </ul>

            {/* CTA buttons */}
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button
                size="lg"
                className="group px-7 text-base bg-primary hover:bg-primary/90 text-primary-foreground"
                onClick={handlePrimaryAction}
                data-action-type="primary-cta"
              >
                Explore Collection
                <ArrowRight className="ml-2 size-5 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-base border-accent text-accent hover:bg-accent/10"
                onClick={handleSecondaryAction}
                data-action-type="secondary-cta"
              >
                <Play className="mr-2 size-5" /> Watch Stories
              </Button>
            </div>
          </div>

          {/* RIGHT: Visual */}
          <div className="relative">
            {/* Mockup container */}
            <div className="relative overflow-hidden rounded-2xl border-2 border-accent/20 bg-card shadow-2xl">
              <div className="aspect-[16/10] relative">
                <Image
                  src="https://images.unsplash.com/photo-1523805009345-7448845a9e53?q=80&w=1920&auto=format&fit=crop"
                  alt="African art and culture showcase"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              {/* Tag overlay */}
              <div className="absolute left-4 top-4 rounded-full bg-primary/90 px-4 py-2 text-xs font-medium text-primary-foreground shadow-lg">
                Featured Gallery
              </div>
            </div>

            {/* Floating accents */}
            <div className="absolute -right-6 -top-6 hidden w-40 rounded-xl border-2 border-secondary/20 bg-background/95 p-4 shadow-xl sm:block">
              <p className="text-xs text-muted-foreground">Artists Supported</p>
              <p className="text-sm">
                <span className="font-bold text-secondary">2,500+</span> Creators
              </p>
            </div>
            <div className="absolute -left-6 -bottom-6 hidden w-40 rounded-xl border-2 border-accent/20 bg-background/95 p-4 shadow-xl sm:block">
              <p className="text-xs text-muted-foreground">Cultural Impact</p>
              <p className="text-sm">
                <span className="font-bold text-accent">54</span> Countries
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
