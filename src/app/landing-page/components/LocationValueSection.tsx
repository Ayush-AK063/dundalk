'use client';

import { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

interface LocationValueSectionProps {
  className?: string;
}

const LocationValueSection = ({ className = '' }: LocationValueSectionProps) => {
  const [selectedTransport, setSelectedTransport] = useState<'car' | 'train' | 'bus'>('car');

  const transportOptions = [
    { id: 'car' as const, label: 'By Car', icon: 'TruckIcon', time: '90 min from Dublin' },
    { id: 'train' as const, label: 'By Train', icon: 'BuildingOfficeIcon', time: '75 min from Dublin' },
    { id: 'bus' as const, label: 'By Bus', icon: 'BuildingStorefrontIcon', time: '100 min from Dublin' }
  ];

  const keyLocations = [
    { name: 'Dublin', distance: '90 min', direction: 'South', color: 'text-primary' },
    { name: 'Belfast', distance: '60 min', direction: 'North', color: 'text-secondary' },
    { name: 'Dublin Airport', distance: '75 min', direction: 'South', color: 'text-accent' },
    { name: 'Newry', distance: '20 min', direction: 'North', color: 'text-success' }
  ];

  return (
    <section id="location-value" className={`py-16 bg-background ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-headline font-bold text-4xl sm:text-5xl text-foreground mb-4">
            Your Strategic Gateway
          </h2>
          <p className="text-xl text-text-secondary font-body max-w-3xl mx-auto">
            Perfectly positioned between Ireland's two major cities, Dundalk offers unmatched accessibility and authentic local experiences.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Interactive Map */}
          <div className="bg-muted rounded-2xl p-8 shadow-cta">
            <div className="aspect-square relative bg-white rounded-xl overflow-hidden">
              <iframe
                width="100%"
                height="100%"
                loading="lazy"
                title="Dundalk Strategic Location Map"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.google.com/maps?q=54.0000,-6.4167&z=9&output=embed"
                className="border-0"
              />
            </div>

            {/* Transport Options */}
            <div className="mt-6 space-y-3">
              {transportOptions.map((option) => (
                <button
                  key={option.id}
                  onClick={() => setSelectedTransport(option.id)}
                  className={`w-full flex items-center justify-between p-4 rounded-lg border transition-default ${
                    selectedTransport === option.id
                      ? 'bg-primary text-primary-foreground border-primary shadow-cta'
                      : 'bg-background text-foreground border-border hover:border-primary'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon name={option.icon as any} size={24} />
                    <span className="font-body font-semibold">{option.label}</span>
                  </div>
                  <span className="text-sm">{option.time}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Key Locations & Benefits */}
          <div className="space-y-8">
            <div className="grid sm:grid-cols-2 gap-4">
              {keyLocations.map((location) => (
                <div key={location.name} className="bg-surface border border-border rounded-xl p-6">
                  <div className="flex items-start justify-between mb-3">
                    <Icon name="MapPinIcon" size={24} className={location.color} />
                    <span className="text-xs text-text-secondary font-body">{location.direction}</span>
                  </div>
                  <h3 className="font-headline font-semibold text-lg text-foreground mb-1">
                    {location.name}
                  </h3>
                  <p className="text-2xl font-bold text-primary">{location.distance}</p>
                </div>
              ))}
            </div>

            {/* Value Propositions */}
            <div className="space-y-4">
              <div className="flex items-start gap-4 p-4 bg-white rounded-lg border border-border">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon name="CurrencyEuroIcon" size={24} className="text-primary" />
                </div>
                <div>
                  <h4 className="font-headline font-semibold text-foreground mb-1">
                    Save 40% vs Dublin
                  </h4>
                  <p className="text-sm text-text-secondary font-body">
                    Enjoy premium accommodations and dining at significantly lower prices than major cities.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-white rounded-lg border border-border">
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon name="ClockIcon" size={24} className="text-secondary" />
                </div>
                <div>
                  <h4 className="font-headline font-semibold text-foreground mb-1">
                    Perfect Stopover
                  </h4>
                  <p className="text-sm text-text-secondary font-body">
                    Ideal break point for Dublin-Belfast journeys with easy access to both cities.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-white rounded-lg border border-border">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon name="HeartIcon" size={24} className="text-accent" />
                </div>
                <div>
                  <h4 className="font-headline font-semibold text-foreground mb-1">
                    Authentic Ireland
                  </h4>
                  <p className="text-sm text-text-secondary font-body">
                    Experience genuine Irish culture away from tourist crowds and commercialization.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationValueSection;