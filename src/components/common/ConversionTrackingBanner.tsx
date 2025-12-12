'use client';

import { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

interface BookingActivity {
  location: string;
  type: string;
  time: string;
}

interface ConversionTrackingBannerProps {
  className?: string;
}

const ConversionTrackingBanner = ({ className = '' }: ConversionTrackingBannerProps) => {
  const [currentActivityIndex, setCurrentActivityIndex] = useState(0);
  const [visitorCount] = useState(1247);
  const [bookingsToday] = useState(89);

  const recentActivities: BookingActivity[] = [
    { location: 'The Carrickdale Hotel', type: 'booked', time: '2 minutes ago' },
    { location: 'Dundalk Bay Brewery', type: 'saved', time: '5 minutes ago' },
    { location: 'Proleek Dolmen Tour', type: 'booked', time: '8 minutes ago' },
    { location: 'Fitzpatricks Restaurant', type: 'booked', time: '12 minutes ago' },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentActivityIndex((prev) => (prev + 1) % recentActivities.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* Desktop Version */}
      <div className={`hidden md:block bg-surface border-b border-border ${className}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2 text-text-secondary">
                <Icon name="UsersIcon" size={16} className="text-primary" />
                <span className="font-body">
                  <span className="font-semibold text-foreground">{visitorCount}</span> visitors today
                </span>
              </div>

              <div className="h-4 w-px bg-border" />

              <div className="flex items-center gap-2 text-text-secondary">
                <Icon name="CheckCircleIcon" size={16} className="text-success" variant="solid" />
                <span className="font-body">
                  <span className="font-semibold text-foreground">{bookingsToday}</span> bookings today
                </span>
              </div>

              <div className="h-4 w-px bg-border" />

              <div className="flex items-center gap-2 animate-in fade-in slide-in-from-left-2">
                <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
                <span className="text-text-secondary font-body">
                  Someone from <span className="font-semibold text-foreground">Dublin</span>{' '}
                  {recentActivities[currentActivityIndex].type}{' '}
                  <span className="font-semibold text-foreground">
                    {recentActivities[currentActivityIndex].location}
                  </span>{' '}
                  {recentActivities[currentActivityIndex].time}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Icon name="FireIcon" size={16} className="text-warning" variant="solid" />
              <span className="text-text-secondary font-body">
                <span className="font-semibold text-warning">23 rooms</span> left at special rates
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Version - Rotating Ticker */}
      <div className="md:hidden bg-surface border-b border-border py-2 overflow-hidden">
        <div className="animate-in slide-in-from-right-4 px-4">
          <div className="flex items-center gap-2 text-sm">
            <div className="w-2 h-2 bg-success rounded-full animate-pulse flex-shrink-0" />
            <span className="text-text-secondary font-body truncate">
              <span className="font-semibold text-foreground">{bookingsToday}</span> bookings today •{' '}
              <span className="font-semibold text-warning">23 rooms</span> at special rates
            </span>
          </div>
        </div>
      </div>
    </>
  );
};

export default ConversionTrackingBanner;