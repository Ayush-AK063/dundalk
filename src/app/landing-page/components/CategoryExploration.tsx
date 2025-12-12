'use client';

import { useState } from 'react';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

interface Category {
  id: string;
  name: string;
  icon: string;
  description: string;
  count: number;
  image: string;
  alt: string;
  rating: number;
  priceRange: string;
}

interface CategoryExplorationProps {
  onCategorySelect: (categoryId: string) => void;
}

const CategoryExploration = ({ onCategorySelect }: CategoryExplorationProps) => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories: Category[] = [
  {
    id: 'activity',
    name: 'Activities',
    icon: 'MapIcon',
    description: 'Outdoor adventures, tours, and experiences',
    count: 15,
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1599a7231-1765176613654.png",
    alt: 'Group of hikers walking on green mountain trail with backpacks',
    rating: 4.8,
    priceRange: '€20-€80'
  },
  {
    id: 'attraction',
    name: 'Attractions',
    icon: 'BuildingLibraryIcon',
    description: 'Historic sites, museums, and landmarks',
    count: 10,
    image: "https://images.unsplash.com/photo-1699657770971-936c0b701728",
    alt: 'Ancient stone castle ruins with tower against blue sky',
    rating: 4.9,
    priceRange: 'Free-€15'
  },
  {
    id: 'bnb',
    name: 'B&Bs',
    icon: 'HomeIcon',
    description: 'Cozy bed & breakfast accommodations',
    count: 8,
    image: "https://images.unsplash.com/photo-1651766263459-a70e9f1d2e92",
    alt: 'Cozy bedroom with white linens and wooden furniture in traditional Irish home',
    rating: 4.7,
    priceRange: '€65-€120'
  },
  {
    id: 'cafe',
    name: 'Cafés',
    icon: 'CakeIcon',
    description: 'Coffee shops and casual dining',
    count: 12,
    image: "https://images.unsplash.com/photo-1692073614869-c9f9dda1c40b",
    alt: 'Rustic cafe interior with wooden tables and coffee cups',
    rating: 4.6,
    priceRange: '€5-€20'
  },
  {
    id: 'hotel',
    name: 'Hotels',
    icon: 'BuildingOffice2Icon',
    description: 'Premium accommodations and resorts',
    count: 12,
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_14ae2d1ed-1765211766415.png",
    alt: 'Luxury hotel lobby with marble floors and modern chandelier',
    rating: 4.8,
    priceRange: '€79-€200'
  },
  {
    id: 'restaurant',
    name: 'Restaurants',
    icon: 'SparklesIcon',
    description: 'Fine dining and local cuisine',
    count: 24,
    image: "https://images.unsplash.com/photo-1677449243782-edbd92d8454f",
    alt: 'Elegant restaurant table setting with wine glasses and gourmet food plating',
    rating: 4.7,
    priceRange: '€25-€60'
  }];


  const handleCategoryClick = (categoryId: string) => {
    setSelectedCategory(categoryId);
    onCategorySelect(categoryId);
  };

  return (
    <section id="discover" className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-headline font-bold text-4xl sm:text-5xl text-foreground mb-4">
            Explore by Category
          </h2>
          <p className="text-xl text-text-secondary font-body max-w-3xl mx-auto">
            Discover Dundalk's diverse offerings with detailed ratings, reviews, and instant booking availability.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) =>
          <button
            key={category.id}
            onClick={() => handleCategoryClick(category.id)}
            className={`group relative overflow-hidden rounded-2xl border transition-default ${
            selectedCategory === category.id ?
            'border-primary shadow-cta' :
            'border-border hover:border-primary hover:shadow-cta'}`
            }>

              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <AppImage
                src={category.image}
                alt={category.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-default duration-500" />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                
                {/* Icon Badge */}
                <div className="absolute top-4 left-4 w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-cta">
                  <Icon name={category.icon as any} size={24} className="text-primary" />
                </div>

                {/* Count Badge */}
                <div className="absolute top-4 right-4 bg-accent text-accent-foreground px-3 py-1 rounded-full font-semibold text-sm">
                  {category.count} available
                </div>
              </div>

              {/* Content */}
              <div className="p-6 bg-white text-left">
                <h3 className="font-headline font-bold text-2xl text-foreground mb-2">
                  {category.name}
                </h3>
                <p className="text-text-secondary font-body mb-4">
                  {category.description}
                </p>

                {/* Stats */}
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <div className="flex items-center gap-1">
                    <Icon name="StarIcon" size={16} className="text-accent" variant="solid" />
                    <span className="font-semibold text-foreground">{category.rating}</span>
                  </div>
                  <div className="text-sm text-text-secondary font-body">
                    {category.priceRange}
                  </div>
                  <div className="flex items-center gap-1 text-primary font-cta">
                    <span>View All</span>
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

export default CategoryExploration;