'use client';

import { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

interface FloatingBookingAssistantProps {
  className?: string;
}

const FloatingBookingAssistant = ({ className = '' }: FloatingBookingAssistantProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [availabilityCount] = useState(23);

  const handleBookNow = () => {
    const element = document.getElementById('stay-dine');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Desktop Version - Fixed Bottom Right */}
      <div className={`hidden md:block fixed bottom-6 right-6 z-[300] ${className}`}>
        {isExpanded ? (
          <div className="bg-background rounded-2xl shadow-cta border border-border p-6 w-80 animate-in slide-in-from-bottom-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-headline font-semibold text-lg text-foreground">
                Tonight in Dundalk
              </h3>
              <button
                onClick={() => setIsExpanded(false)}
                className="p-1 hover:bg-muted rounded-lg transition-default"
                aria-label="Close booking assistant"
              >
                <Icon name="XMarkIcon" size={20} />
              </button>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-2 text-sm text-text-secondary">
                <Icon name="MapPinIcon" size={16} className="text-primary" />
                <span>Dundalk, County Louth</span>
              </div>

              <div className="bg-accent/10 border border-accent rounded-lg p-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-foreground">
                    Available Tonight
                  </span>
                  <span className="text-lg font-bold text-accent">
                    {availabilityCount}
                  </span>
                </div>
                <p className="text-xs text-text-secondary mt-1">
                  Rooms at exclusive rates
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <Icon name="CheckCircleIcon" size={16} className="text-success" variant="solid" />
                  <span className="text-text-secondary">Instant confirmation</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Icon name="ShieldCheckIcon" size={16} className="text-success" variant="solid" />
                  <span className="text-text-secondary">Secure booking</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Icon name="ClockIcon" size={16} className="text-warning" />
                  <span className="text-text-secondary">Save 40% vs Dublin</span>
                </div>
              </div>

              <button
                onClick={handleBookNow}
                className="w-full px-6 py-3 bg-primary text-primary-foreground rounded-lg font-cta shadow-cta hover:bg-primary/90 hover:scale-105 transition-default"
              >
                View Availability
              </button>

              <button className="w-full px-6 py-2 border border-border text-text-primary rounded-lg font-body hover:bg-muted transition-default">
                Save for Later
              </button>
            </div>
          </div>
        ) : (
          <button
            onClick={() => setIsExpanded(true)}
            className="bg-primary text-primary-foreground rounded-full p-4 shadow-cta hover:bg-primary/90 hover:scale-110 transition-default relative"
            aria-label="Open booking assistant"
          >
            <Icon name="CalendarIcon" size={28} />
            {availabilityCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-accent text-accent-foreground text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
                {availabilityCount}
              </span>
            )}
          </button>
        )}
      </div>

      {/* Mobile Version - Bottom Sheet */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-[300]">
        {isExpanded ? (
          <div className="bg-background rounded-t-2xl shadow-cta border-t border-border p-6 animate-in slide-in-from-bottom-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-headline font-semibold text-lg text-foreground">
                Tonight in Dundalk
              </h3>
              <button
                onClick={() => setIsExpanded(false)}
                className="p-1 hover:bg-muted rounded-lg transition-default"
                aria-label="Close booking assistant"
              >
                <Icon name="ChevronDownIcon" size={24} />
              </button>
            </div>

            <div className="space-y-4">
              <div className="bg-accent/10 border border-accent rounded-lg p-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-foreground">
                    Available Tonight
                  </span>
                  <span className="text-lg font-bold text-accent">
                    {availabilityCount}
                  </span>
                </div>
              </div>

              <button
                onClick={handleBookNow}
                className="w-full px-6 py-3 bg-primary text-primary-foreground rounded-lg font-cta shadow-cta hover:bg-primary/90 transition-default"
              >
                View Availability
              </button>
            </div>
          </div>
        ) : (
          <button
            onClick={() => setIsExpanded(true)}
            className="w-full bg-primary text-primary-foreground py-4 font-cta shadow-cta flex items-center justify-center gap-2"
            aria-label="Open booking assistant"
          >
            <Icon name="CalendarIcon" size={24} />
            <span>Book Tonight</span>
            {availabilityCount > 0 && (
              <span className="bg-accent text-accent-foreground text-xs font-bold rounded-full px-2 py-1">
                {availabilityCount} available
              </span>
            )}
          </button>
        )}
      </div>
    </>
  );
};

export default FloatingBookingAssistant;