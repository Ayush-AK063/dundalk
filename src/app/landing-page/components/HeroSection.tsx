'use client';

import { useState, useEffect } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface HeroSectionProps {
  onSearchClick: () => void;
  onExploreClick: () => void;
}

const HeroSection = ({ onSearchClick, onExploreClick }: HeroSectionProps) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isHydrated, setIsHydrated] = useState(false);
  const [availableRooms] = useState(23);
  const [activeVisitors] = useState(147);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const heroImages = [
  {
    src: "https://images.unsplash.com/photo-1570075669369-c76827a7dca6",
    alt: "Historic stone castle with green hills and blue sky in Irish countryside"
  },
  {
    src: "https://images.unsplash.com/photo-1710943810398-8fc282035b40",
    alt: "Traditional Irish pub exterior with colorful facade and hanging flower baskets"
  },
  {
    src: "https://img.rocket.new/generatedImages/rocket_gen_img_14d202457-1765049757837.png",
    alt: "Cozy hotel lobby with modern furniture and warm lighting"
  }];


  useEffect(() => {
    if (!isHydrated) return;

    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 8000);

    return () => clearInterval(interval);
  }, [isHydrated, heroImages.length]);

  return (
    <section className="relative h-screen min-h-[600px] overflow-hidden">
      {/* Background Image Carousel */}
      <div className="absolute inset-0">
        {heroImages.map((image, index) =>
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
          currentImageIndex === index ? 'opacity-100' : 'opacity-0'}`
          }>

            <AppImage
            src={image.src}
            alt={image.alt}
            className="w-full h-full object-cover" />

            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
          </div>
        )}
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-4xl">
            {/* Tourism Ireland Badge */}
            <div className="inline-flex items-center gap-2 bg-secondary/90 backdrop-blur-sm text-secondary-foreground px-4 py-2 rounded-full mb-6">
              <Icon name="CheckBadgeIcon" size={20} variant="solid" />
              <span className="text-sm font-body font-semibold">Tourism Ireland Certified Destination</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-headline font-bold text-5xl sm:text-6xl lg:text-7xl text-white mb-6 leading-tight">
              Dundalk
              <span className="block text-accent mt-2">Land of Legends</span>
              <span className="block text-3xl sm:text-4xl lg:text-5xl mt-4 text-white/90">
                Between Dublin &amp; Belfast
              </span>
            </h1>

            <p className="text-xl sm:text-2xl text-white/90 mb-8 font-body max-w-2xl">
              Your strategic gateway to authentic Irish experiences. 90 minutes from Dublin, 60 minutes from Belfast.
            </p>

            {/* Search Bar */}
            <div className="bg-white rounded-2xl shadow-cta p-4 mb-6 max-w-3xl">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1 flex items-center gap-3 px-4 py-3 bg-muted rounded-lg">
                  <Icon name="MapPinIcon" size={24} className="text-primary" />
                  <input
                    type="text"
                    placeholder="Search hotels, restaurants, activities..."
                    className="flex-1 bg-transparent border-none outline-none text-foreground font-body" />

                </div>
                <button
                  onClick={onSearchClick}
                  className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-cta shadow-cta hover:bg-primary/90 hover:scale-105 transition-default whitespace-nowrap">

                  <span className="flex items-center gap-2">
                    <Icon name="MagnifyingGlassIcon" size={20} />
                    <span>Search Now</span>
                  </span>
                </button>
              </div>

              {/* Quick Stats */}
              <div className="flex items-center gap-6 mt-4 text-sm text-text-secondary">
                <div className="flex items-center gap-2">
                  <Icon name="HomeIcon" size={16} className="text-primary" />
                  <span><span className="font-semibold text-foreground">{availableRooms}</span> rooms available tonight</span>
                </div>
                <div className="flex items-center gap-2">
                  <Icon name="UsersIcon" size={16} className="text-primary" />
                  <span><span className="font-semibold text-foreground">{activeVisitors}</span> visitors browsing now</span>
                </div>
              </div>
            </div>

            {/* Primary CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={onSearchClick}
                className="px-8 py-4 bg-primary text-primary-foreground rounded-lg font-cta shadow-cta hover:bg-primary/90 hover:scale-105 transition-default">

                <span className="flex items-center justify-center gap-2">
                  <Icon name="CalendarIcon" size={24} />
                  <span>Find Tonight's Stay</span>
                </span>
              </button>
              <button
                onClick={onExploreClick}
                className="px-8 py-4 bg-white text-foreground rounded-lg font-cta shadow-cta hover:bg-muted transition-default">

                <span className="flex items-center justify-center gap-2">
                  <Icon name="SparklesIcon" size={24} className="text-primary" />
                  <span>Explore Top Experiences</span>
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="flex flex-col items-center gap-2 text-white animate-bounce">
          <span className="text-sm font-body">Discover More</span>
          <Icon name="ChevronDownIcon" size={24} />
        </div>
      </div>
    </section>);

};

export default HeroSection;