'use client';

import { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

interface Deal {
  id: string;
  title: string;
  description: string;
  originalPrice: number;
  discountedPrice: number;
  savings: string;
  image: string;
  alt: string;
  expiresIn: string;
  category: string;
  features: string[];
}

interface FeaturedDealsCarouselProps {
  onDealClick: (dealId: string) => void;
}

const FeaturedDealsCarousel = ({ onDealClick }: FeaturedDealsCarouselProps) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const deals: Deal[] = [
  {
    id: 'golf-stay',
    title: 'Winter Golf & Stay',
    description: 'Two nights accommodation with championship golf rounds',
    originalPrice: 249,
    discountedPrice: 149,
    savings: 'Save €100',
    image: "https://images.unsplash.com/photo-1558982326-13bd1932291e",
    alt: 'Golf course with green fairway and flag on sunny day',
    expiresIn: '3 days',
    category: 'Hotel Package',
    features: ['2 Nights Stay', '2 Golf Rounds', 'Breakfast Included']
  },
  {
    id: 'midweek-explore',
    title: 'Midweek Stay & Explore',
    description: 'Three nights with guided tours and local experiences',
    originalPrice: 299,
    discountedPrice: 199,
    savings: 'Save €100',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_14f912053-1764730744357.png",
    alt: 'Historic stone building with tourists exploring cobblestone street',
    expiresIn: '5 days',
    category: 'Experience Package',
    features: ['3 Nights Stay', 'Guided Tours', 'Museum Passes']
  },
  {
    id: 'cocktails-deal',
    title: '2-for-1 Cocktails',
    description: 'Premium cocktails at Dundalk\'s finest bars',
    originalPrice: 24,
    discountedPrice: 12,
    savings: 'Save 50%',
    image: "https://images.unsplash.com/photo-1689239719024-8f0866438b46",
    alt: 'Colorful cocktails with garnishes on bar counter',
    expiresIn: '7 days',
    category: 'Dining Deal',
    features: ['All Week', 'Multiple Venues', 'Premium Drinks']
  }];


  useEffect(() => {
    if (!isHydrated) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % deals.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [isHydrated, deals.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % deals.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + deals.length) % deals.length);
  };

  return (
    <section className="py-16 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-accent/10 text-accent px-4 py-2 rounded-full mb-4">
            <Icon name="FireIcon" size={20} variant="solid" />
            <span className="font-cta">Exclusive Deals</span>
          </div>
          <h2 className="font-headline font-bold text-4xl sm:text-5xl text-foreground mb-4">
            Limited Time Offers
          </h2>
          <p className="text-xl text-text-secondary font-body max-w-3xl mx-auto">
            Save big on premium experiences with our exclusive local partnerships and seasonal promotions.
          </p>
        </div>

        <div className="relative">
          {/* Carousel Container */}
          <div className="overflow-hidden rounded-2xl">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}>

              {deals.map((deal) =>
              <div key={deal.id} className="w-full flex-shrink-0">
                  <div className="bg-white rounded-2xl overflow-hidden shadow-cta">
                    <div className="grid lg:grid-cols-2 gap-0">
                      {/* Image */}
                      <div className="relative h-64 lg:h-auto overflow-hidden">
                        <AppImage
                        src={deal.image}
                        alt={deal.alt}
                        className="w-full h-full object-cover" />

                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                        
                        {/* Savings Badge */}
                        <div className="absolute top-6 right-6 bg-accent text-accent-foreground px-6 py-3 rounded-xl shadow-cta">
                          <p className="text-2xl font-bold">{deal.savings}</p>
                        </div>

                        {/* Countdown */}
                        <div className="absolute bottom-6 left-6 flex items-center gap-2 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-lg">
                          <Icon name="ClockIcon" size={20} className="text-warning" />
                          <span className="font-semibold text-foreground">Expires in {deal.expiresIn}</span>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-8 lg:p-12 flex flex-col justify-center">
                        <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 py-1 rounded-full w-fit mb-4">
                          <Icon name="TagIcon" size={16} />
                          <span className="text-sm font-semibold">{deal.category}</span>
                        </div>

                        <h3 className="font-headline font-bold text-3xl lg:text-4xl text-foreground mb-4">
                          {deal.title}
                        </h3>
                        <p className="text-lg text-text-secondary font-body mb-6">
                          {deal.description}
                        </p>

                        {/* Features */}
                        <div className="space-y-3 mb-8">
                          {deal.features.map((feature, index) =>
                        <div key={index} className="flex items-center gap-3">
                              <Icon name="CheckCircleIcon" size={20} className="text-success" variant="solid" />
                              <span className="text-foreground font-body">{feature}</span>
                            </div>
                        )}
                        </div>

                        {/* Pricing */}
                        <div className="flex items-end gap-4 mb-6">
                          <div>
                            <p className="text-sm text-text-secondary font-body line-through">
                              €{deal.originalPrice}
                            </p>
                            <p className="text-4xl font-bold text-primary">
                              €{deal.discountedPrice}
                            </p>
                          </div>
                          <p className="text-sm text-text-secondary font-body mb-2">per person</p>
                        </div>

                        <button
                        onClick={() => onDealClick(deal.id)}
                        className="w-full px-8 py-4 bg-primary text-primary-foreground rounded-lg font-cta shadow-cta hover:bg-primary/90 hover:scale-105 transition-default">

                          Book This Deal
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-cta flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-default"
            aria-label="Previous deal">

            <Icon name="ChevronLeftIcon" size={24} />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-cta flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-default"
            aria-label="Next deal">

            <Icon name="ChevronRightIcon" size={24} />
          </button>

          {/* Dots Indicator */}
          <div className="flex items-center justify-center gap-2 mt-6">
            {deals.map((_, index) =>
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-2 h-2 rounded-full transition-default ${
              currentSlide === index ? 'bg-primary w-8' : 'bg-border'}`
              }
              aria-label={`Go to slide ${index + 1}`} />

            )}
          </div>
        </div>
      </div>
    </section>);

};

export default FeaturedDealsCarousel;