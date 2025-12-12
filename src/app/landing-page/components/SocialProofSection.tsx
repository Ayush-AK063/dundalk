'use client';

import { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  comment: string;
  image: string;
  alt: string;
  verified: boolean;
  visitDate: string;
}

interface SocialProofSectionProps {
  className?: string;
}

const SocialProofSection = ({ className = '' }: SocialProofSectionProps) => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [annualVisitors] = useState(50000);
  const [averageRating] = useState(4.8);
  const [localBusinesses] = useState(120);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Murphy',
    location: 'Dublin, Ireland',
    rating: 5,
    comment: 'Dundalk exceeded all expectations! The perfect weekend getaway with authentic Irish charm and incredible value. The Carrickdale Hotel was stunning and the local pubs had amazing live music.',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_10df5a971-1765003957966.png",
    alt: 'Professional woman with brown hair smiling in casual attire',
    verified: true,
    visitDate: 'November 2024'
  },
  {
    id: '2',
    name: 'James O\'Connor',
    location: 'Belfast, UK',
    rating: 5,
    comment: 'As a business traveler, I appreciate Dundalk\'s strategic location and excellent facilities. Great restaurants, comfortable hotels, and much more affordable than staying in Dublin.',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1e3ad406b-1763291914343.png",
    alt: 'Professional man with short dark hair in business casual shirt',
    verified: true,
    visitDate: 'December 2024'
  },
  {
    id: '3',
    name: 'Emma Wilson',
    location: 'London, UK',
    rating: 5,
    comment: 'Our family loved exploring Proleek Dolmen and the historic sites. The locals were incredibly welcoming and the food scene is fantastic. Already planning our return visit!',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1387e39bc-1765229993079.png",
    alt: 'Smiling woman with blonde hair in outdoor setting',
    verified: true,
    visitDate: 'October 2024'
  }];


  const stats = [
  { label: 'Annual Visitors', value: annualVisitors.toLocaleString(), icon: 'UsersIcon' },
  { label: 'Average Rating', value: averageRating.toFixed(1), icon: 'StarIcon' },
  { label: 'Local Businesses', value: localBusinesses.toString(), icon: 'BuildingStorefrontIcon' }];


  const partnerships = [
  { name: 'Tourism Ireland', icon: 'CheckBadgeIcon' },
  { name: 'Fáilte Ireland', icon: 'ShieldCheckIcon' },
  { name: 'Louth Tourism', icon: 'BuildingLibraryIcon' }];


  return (
    <section className={`py-16 bg-background ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Stats Section */}
        <div className="grid sm:grid-cols-3 gap-6 mb-16">
          {stats.map((stat, index) =>
          <div key={index} className="bg-surface border border-border rounded-2xl p-8 text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Icon name={stat.icon as any} size={32} className="text-primary" />
              </div>
              <p className="text-4xl font-bold text-foreground mb-2">
                {isHydrated ? stat.value : '---'}
              </p>
              <p className="text-text-secondary font-body">{stat.label}</p>
            </div>
          )}
        </div>

        {/* Testimonials */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="font-headline font-bold text-4xl sm:text-5xl text-foreground mb-4">
              What Visitors Say
            </h2>
            <p className="text-xl text-text-secondary font-body max-w-3xl mx-auto">
              Real experiences from verified travelers who discovered Dundalk's authentic charm.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial) =>
            <div key={testimonial.id} className="bg-white rounded-2xl p-6 border border-border shadow-cta">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0">
                    <AppImage
                    src={testimonial.image}
                    alt={testimonial.alt}
                    className="w-full h-full object-cover" />

                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-headline font-semibold text-foreground">
                        {testimonial.name}
                      </h3>
                      {testimonial.verified &&
                    <Icon name="CheckBadgeIcon" size={16} className="text-success" variant="solid" />
                    }
                    </div>
                    <p className="text-sm text-text-secondary font-body">{testimonial.location}</p>
                  </div>
                </div>

                <div className="flex items-center gap-1 mb-3">
                  {[...Array(testimonial.rating)].map((_, i) =>
                <Icon key={i} name="StarIcon" size={16} className="text-accent" variant="solid" />
                )}
                </div>

                <p className="text-text-secondary font-body mb-4">
                  "{testimonial.comment}"
                </p>

                <p className="text-xs text-text-secondary font-body">
                  Visited {testimonial.visitDate}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Partnerships */}
        <div className="bg-muted rounded-2xl p-8 border border-border">
          <div className="text-center mb-8">
            <h3 className="font-headline font-bold text-2xl text-foreground mb-2">
              Trusted Partnerships
            </h3>
            <p className="text-text-secondary font-body">
              Certified and endorsed by Ireland's leading tourism authorities
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-8">
            {partnerships.map((partner, index) =>
            <div key={index} className="flex items-center gap-3 bg-white px-6 py-3 rounded-lg border border-border">
                <Icon name={partner.icon as any} size={24} className="text-primary" variant="solid" />
                <span className="font-body font-semibold text-foreground">{partner.name}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>);

};

export default SocialProofSection;