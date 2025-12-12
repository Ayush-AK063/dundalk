'use client';

import { Button, Icon, Image } from '../../atoms';

export interface HeroProps {
  title: string;
  subtitle?: string;
  description?: string;
  imageUrl: string;
  ctaPrimary?: { label: string; onClick: () => void };
  ctaSecondary?: { label: string; onClick: () => void };
  compact?: boolean;
}

const Hero = ({
  title,
  subtitle,
  description,
  imageUrl,
  ctaPrimary,
  ctaSecondary,
  compact = false,
}: HeroProps) => {
  return (
    <section className="relative w-full overflow-hidden bg-muted">
      <div className={`relative ${compact ? 'h-[400px]' : 'h-[600px] lg:h-[700px]'}`}>
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src={imageUrl}
            alt={title}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/70" />
        </div>

        {/* Content */}
        <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
          <div className={`${compact ? 'max-w-2xl' : 'max-w-3xl'}`}>
            {subtitle && (
              <p className="text-accent font-accent text-lg md:text-xl mb-4 flex items-center gap-2">
                <Icon name="SparklesIcon" size={24} />
                {subtitle}
              </p>
            )}
            <h1 className={`font-headline font-bold text-white mb-6 ${compact ? 'text-4xl md:text-5xl' : 'text-5xl md:text-6xl lg:text-7xl'}`}>
              {title}
            </h1>
            {description && (
              <p className="text-white/90 text-lg md:text-xl mb-8 leading-relaxed">
                {description}
              </p>
            )}
            <div className="flex flex-wrap gap-4">
              {ctaPrimary && (
                <Button
                  variant="primary"
                  size="lg"
                  icon="MagnifyingGlassIcon"
                  onClick={ctaPrimary.onClick}
                >
                  {ctaPrimary.label}
                </Button>
              )}
              {ctaSecondary && (
                <Button
                  variant="ghost"
                  size="lg"
                  icon="MapIcon"
                  onClick={ctaSecondary.onClick}
                  className="bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 border-white/30"
                >
                  {ctaSecondary.label}
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        {!compact && (
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
            <Icon name="ChevronDownIcon" size={32} className="text-white" />
          </div>
        )}
      </div>
    </section>
  );
};

export default Hero;
