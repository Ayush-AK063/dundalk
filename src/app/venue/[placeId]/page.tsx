'use client';

import { use } from 'react';
import { Button, Icon, Badge, Image } from '@/ui/components/atoms';

export default function VenuePage({ params }: { params: Promise<{ placeId: string }> }) {
  use(params);
  const venue = {
    name: 'The Spirit Store',
    category: 'Live Music Venue & Bar',
    rating: 4.8,
    reviewCount: 342,
    priceLevel: '€€',
    address: 'Georges Quay, Dundalk, Co. Louth',
    phone: '+353 42 935 2697',
    website: 'www.spiritstore.ie',
    isOpen: true,
    imageUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1200',
    description:
      'The Spirit Store is Dundalk\'s premier live music venue, hosting local and international acts in an intimate waterfront setting. Enjoy craft beers, cocktails, and traditional Irish music in a vibrant atmosphere.',
    hours: {
      Monday: '17:00 - 23:00',
      Tuesday: '17:00 - 23:00',
      Wednesday: '17:00 - 23:00',
      Thursday: '17:00 - 00:00',
      Friday: '17:00 - 02:00',
      Saturday: '14:00 - 02:00',
      Sunday: '14:00 - 23:00',
    },
    amenities: ['Live Music', 'Bar', 'Outdoor Seating', 'Card Payment', 'WiFi', 'Wheelchair Access'],
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Image */}
      <div className="relative h-[400px] w-full">
        <Image
          src={venue.imageUrl}
          alt={venue.name}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <div className="max-w-7xl mx-auto">
            <Badge variant={venue.isOpen ? 'success' : 'error'} className="mb-4">
              {venue.isOpen ? 'Open Now' : 'Closed'}
            </Badge>
            <h1 className="font-headline font-bold text-5xl text-white mb-2">
              {venue.name}
            </h1>
            <p className="text-white/90 text-xl">{venue.category}</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Rating & Info */}
            <div className="bg-card rounded-xl border border-border p-6">
              <div className="flex items-center gap-6 mb-6">
                <div className="flex items-center gap-2">
                  <Icon name="StarIcon" size={24} className="text-warning" variant="solid" />
                  <span className="text-3xl font-bold text-foreground">{venue.rating}</span>
                  <span className="text-text-secondary">({venue.reviewCount} reviews)</span>
                </div>
                <div className="text-2xl font-semibold text-text-secondary">{venue.priceLevel}</div>
              </div>

              <div className="flex flex-wrap gap-3">
                <Button variant="primary" size="lg" icon="PhoneIcon">
                  Call Now
                </Button>
                <Button variant="secondary" size="lg" icon="MapIcon">
                  Get Directions
                </Button>
                <Button variant="ghost" size="lg" icon="ShareIcon">
                  Share
                </Button>
                <Button variant="ghost" size="lg" icon="HeartIcon">
                  Save
                </Button>
              </div>
            </div>

            {/* Description */}
            <div className="bg-card rounded-xl border border-border p-6">
              <h2 className="font-headline font-bold text-2xl text-foreground mb-4">
                About
              </h2>
              <p className="text-text-secondary leading-relaxed">
                {venue.description}
              </p>
            </div>

            {/* Amenities */}
            <div className="bg-card rounded-xl border border-border p-6">
              <h2 className="font-headline font-bold text-2xl text-foreground mb-4">
                Amenities & Features
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {venue.amenities.map((amenity) => (
                  <div key={amenity} className="flex items-center gap-2 text-text-secondary">
                    <Icon name="CheckCircleIcon" size={20} className="text-success" />
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Reviews Section */}
            <div className="bg-card rounded-xl border border-border p-6">
              <h2 className="font-headline font-bold text-2xl text-foreground mb-6">
                Reviews
              </h2>
              <div className="space-y-6">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="border-b border-border pb-6 last:border-0">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center">
                        <Icon name="UserIcon" size={20} className="text-primary" />
                      </div>
                      <div>
                        <div className="font-semibold text-foreground">Visitor {i}</div>
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, j) => (
                            <Icon
                              key={j}
                              name="StarIcon"
                              size={14}
                              variant="solid"
                              className="text-warning"
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                    <p className="text-text-secondary">
                      Amazing venue with great atmosphere! The live music was fantastic and the staff were very friendly.
                    </p>
                  </div>
                ))}
              </div>
              <Button variant="ghost" fullWidth className="mt-6">
                View All Reviews
              </Button>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Info */}
            <div className="bg-card rounded-xl border border-border p-6 sticky top-24">
              <h3 className="font-headline font-bold text-xl text-foreground mb-4">
                Contact Information
              </h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Icon name="MapPinIcon" size={20} className="text-primary flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold text-foreground mb-1">Address</div>
                    <p className="text-sm text-text-secondary">{venue.address}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Icon name="PhoneIcon" size={20} className="text-primary flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold text-foreground mb-1">Phone</div>
                    <p className="text-sm text-text-secondary">{venue.phone}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Icon name="GlobeAltIcon" size={20} className="text-primary flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold text-foreground mb-1">Website</div>
                    <p className="text-sm text-primary hover:underline cursor-pointer">
                      {venue.website}
                    </p>
                  </div>
                </div>
              </div>

              <hr className="my-6 border-border" />

              <h3 className="font-headline font-bold text-xl text-foreground mb-4">
                Opening Hours
              </h3>
              <div className="space-y-2">
                {Object.entries(venue.hours).map(([day, hours]) => (
                  <div key={day} className="flex justify-between text-sm">
                    <span className="text-foreground font-medium">{day}</span>
                    <span className="text-text-secondary">{hours}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
