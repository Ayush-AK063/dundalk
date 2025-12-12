'use client';

import { useState } from 'react';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

interface Business {
  id: string;
  name: string;
  category: string;
  rating: number;
  reviewCount: number;
  priceRange: string;
  image: string;
  alt: string;
  description: string;
  features: string[];
  distance: string;
}

interface LocalBusinessDirectoryProps {
  onBusinessClick: (businessId: string) => void;
}

const LocalBusinessDirectory = ({ onBusinessClick }: LocalBusinessDirectoryProps) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
  { id: 'all', label: 'All', icon: 'Squares2X2Icon' },
  { id: 'hotels', label: 'Hotels', icon: 'BuildingOffice2Icon' },
  { id: 'restaurants', label: 'Restaurants', icon: 'SparklesIcon' },
  { id: 'pubs', label: 'Pubs', icon: 'MusicalNoteIcon' },
  { id: 'activities', label: 'Activities', icon: 'MapIcon' }];


  const businesses: Business[] = [
  {
    id: '1',
    name: 'The Carrickdale Hotel',
    category: 'hotels',
    rating: 4.8,
    reviewCount: 342,
    priceRange: '€€€',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1916ba66e-1764714543367.png",
    alt: 'Luxury hotel bedroom with king bed and modern furnishings',
    description: 'Premier 4-star hotel with spa, golf, and stunning mountain views',
    features: ['Free WiFi', 'Spa', 'Restaurant', 'Golf Course'],
    distance: '2.5 km from center'
  },
  {
    id: '2',
    name: 'Fitzpatricks Restaurant',
    category: 'restaurants',
    rating: 4.7,
    reviewCount: 218,
    priceRange: '€€',
    image: "https://images.unsplash.com/photo-1677449243782-edbd92d8454f",
    alt: 'Fine dining restaurant table with elegant place settings and wine glasses',
    description: 'Award-winning Irish cuisine with locally sourced ingredients',
    features: ['Fine Dining', 'Wine Bar', 'Private Events', 'Outdoor Seating'],
    distance: '0.8 km from center'
  },
  {
    id: '3',
    name: 'Dundalk Bay Brewery',
    category: 'pubs',
    rating: 4.9,
    reviewCount: 456,
    priceRange: '€',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1fe6bb2cd-1764818841658.png",
    alt: 'Traditional Irish pub interior with wooden bar and beer taps',
    description: 'Craft brewery and pub with live music every weekend',
    features: ['Live Music', 'Craft Beer', 'Food Menu', 'Outdoor Garden'],
    distance: '1.2 km from center'
  },
  {
    id: '4',
    name: 'Proleek Dolmen Tours',
    category: 'activities',
    rating: 4.8,
    reviewCount: 167,
    priceRange: '€',
    image: "https://images.unsplash.com/photo-1649269543490-1c300ddbdea3",
    alt: 'Ancient stone dolmen monument with tourists in green countryside',
    description: 'Guided tours of historic megalithic monuments and local heritage',
    features: ['Guided Tours', 'Photography', 'History', 'Family Friendly'],
    distance: '5.0 km from center'
  }];


  const filteredBusinesses = selectedCategory === 'all' ?
  businesses :
  businesses.filter((b) => b.category === selectedCategory);

  return (
    <section id="stay-dine" className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-headline font-bold text-4xl sm:text-5xl text-foreground mb-4">
            Local Business Directory
          </h2>
          <p className="text-xl text-text-secondary font-body max-w-3xl mx-auto">
            Discover Dundalk's finest establishments with verified ratings, reviews, and instant booking.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex items-center justify-center gap-3 mb-12 flex-wrap">
          {categories.map((category) =>
          <button
            key={category.id}
            onClick={() => setSelectedCategory(category.id)}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg border font-body font-semibold transition-default ${
            selectedCategory === category.id ?
            'bg-primary text-primary-foreground border-primary shadow-cta' :
            'bg-white text-foreground border-border hover:border-primary'}`
            }>

              <Icon name={category.icon as any} size={20} />
              <span>{category.label}</span>
            </button>
          )}
        </div>

        {/* Business Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {filteredBusinesses.map((business) =>
          <button
            key={business.id}
            onClick={() => onBusinessClick(business.id)}
            className="bg-white rounded-2xl overflow-hidden border border-border hover:border-primary hover:shadow-cta transition-default text-left group">

              <div className="relative h-48 overflow-hidden">
                <AppImage
                src={business.image}
                alt={business.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-default duration-500" />

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <div className="flex items-center gap-2 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                    <Icon name="StarIcon" size={16} className="text-accent" variant="solid" />
                    <span className="font-semibold text-foreground">{business.rating}</span>
                    <span className="text-sm text-text-secondary">({business.reviewCount})</span>
                  </div>
                  <div className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                    <span className="font-semibold text-foreground">{business.priceRange}</span>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <h3 className="font-headline font-bold text-xl text-foreground mb-2">
                  {business.name}
                </h3>
                <p className="text-text-secondary font-body mb-4">
                  {business.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {business.features.map((feature, index) =>
                <span
                  key={index}
                  className="px-3 py-1 bg-muted text-text-secondary text-sm rounded-full font-body">

                      {feature}
                    </span>
                )}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <div className="flex items-center gap-2 text-sm text-text-secondary">
                    <Icon name="MapPinIcon" size={16} className="text-primary" />
                    <span>{business.distance}</span>
                  </div>
                  <div className="flex items-center gap-2 text-primary font-cta">
                    <span>View Details</span>
                    <Icon name="ArrowRightIcon" size={16} className="group-hover:translate-x-1 transition-default" />
                  </div>
                </div>
              </div>
            </button>
          )}
        </div>
      </div>
    </section>);

};

export default LocalBusinessDirectory;