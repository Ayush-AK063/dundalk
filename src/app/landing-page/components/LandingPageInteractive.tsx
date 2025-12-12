'use client';

import { useState, useEffect } from 'react';
import FloatingBookingAssistant from '@/components/common/FloatingBookingAssistant';
import SectionProgressIndicator from '@/components/common/SectionProgressIndicator';
import QuickFilterToolbar from '@/components/common/QuickFilterToolbar';
import ConversionTrackingBanner from '@/components/common/ConversionTrackingBanner';
import HeroSection from './HeroSection';
import LocationValueSection from './LocationValueSection';
import QuickActionGrid from './QuickActionGrid';
import CategoryExploration from './CategoryExploration';
import FeaturedDealsCarousel from './FeaturedDealsCarousel';
import SocialProofSection from './SocialProofSection';
import TripPlannerSection from './TripPlannerSection';
import LocalBusinessDirectory from './LocalBusinessDirectory';
import EventCalendarSection from './EventCalendarSection';

const LandingPageInteractive = () => {
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const handleSearchClick = () => {
    const element = document.getElementById('stay-dine');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleExploreClick = () => {
    const element = document.getElementById('discover');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleActionClick = (actionId: string) => {
    console.log('Action clicked:', actionId);
    const element = document.getElementById('stay-dine');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCategorySelect = (categoryId: string) => {
    console.log('Category selected:', categoryId);
  };

  const handleDealClick = (dealId: string) => {
    console.log('Deal clicked:', dealId);
  };

  const handleBusinessClick = (businessId: string) => {
    console.log('Business clicked:', businessId);
  };

  const handleEventClick = (eventId: string) => {
    console.log('Event clicked:', eventId);
  };

  const handleFilterChange = (activeFilters: string[]) => {
    console.log('Active filters:', activeFilters);
  };

  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-text-secondary font-body">Loading Dundalk Tourism...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <ConversionTrackingBanner />
      
      <main>
        <HeroSection 
          onSearchClick={handleSearchClick}
          onExploreClick={handleExploreClick}
        />
        
        <div className="sticky top-20 z-40 bg-background border-b border-border py-4">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionProgressIndicator />
          </div>
        </div>

        <LocationValueSection />
        <QuickActionGrid onActionClick={handleActionClick} />
        
        <QuickFilterToolbar onFilterChange={handleFilterChange} />
        
        <CategoryExploration onCategorySelect={handleCategorySelect} />
        <FeaturedDealsCarousel onDealClick={handleDealClick} />
        <SocialProofSection />
        <TripPlannerSection />
        <LocalBusinessDirectory onBusinessClick={handleBusinessClick} />
        <EventCalendarSection onEventClick={handleEventClick} />
      </main>

      <FloatingBookingAssistant />
    </div>
  );
};

export default LandingPageInteractive;