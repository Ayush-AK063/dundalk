'use client';

import { use } from 'react';
import { Icon } from '@/ui/components/atoms';

export default function EventsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const townName = slug.charAt(0).toUpperCase() + slug.slice(1);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="bg-accent text-accent-foreground py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-5xl"></span>
            <div>
              <h1 className="font-headline font-bold text-4xl">
                EVENTS IN {townName.toUpperCase()}
              </h1>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-headline font-bold text-3xl text-foreground mb-4">
            What&apos;s On
          </h2>
          <p className="text-lg text-text-secondary mb-8">
            0 events upcoming
          </p>

          {/* Empty State */}
          <div className="text-center py-16 bg-muted rounded-xl">
            <Icon name="CalendarIcon" size={64} className="mx-auto text-text-secondary mb-4" />
            <h3 className="font-headline font-bold text-2xl text-foreground mb-2">
              No upcoming events
            </h3>
            <p className="text-text-secondary">
              Check back soon!
            </p>
          </div>
        </div>
      </section>

      {/* Beer Icon */}
      <section className="py-8 text-center">
        <span className="text-6xl"></span>
      </section>
    </div>
  );
}
