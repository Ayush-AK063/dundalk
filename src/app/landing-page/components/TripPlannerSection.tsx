'use client';

import { useState } from 'react';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

interface SavedItem {
  id: string;
  type: 'accommodation' | 'restaurant' | 'activity';
  name: string;
  image: string;
  alt: string;
  price: string;
}

interface TripPlannerSectionProps {
  className?: string;
}

const TripPlannerSection = ({ className = '' }: TripPlannerSectionProps) => {
  const [savedItems, setSavedItems] = useState<SavedItem[]>([]);
  const [showShareModal, setShowShareModal] = useState(false);

  const sampleItems: SavedItem[] = [
  {
    id: '1',
    type: 'accommodation',
    name: 'The Carrickdale Hotel',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1df0102aa-1764766868662.png",
    alt: 'Modern hotel exterior with glass windows and landscaped entrance',
    price: '€89/night'
  },
  {
    id: '2',
    type: 'restaurant',
    name: 'Fitzpatricks Restaurant',
    image: "https://images.unsplash.com/photo-1560130934-590b85fc08e7",
    alt: 'Elegant restaurant interior with white tablecloths and ambient lighting',
    price: '€35/person'
  },
  {
    id: '3',
    type: 'activity',
    name: 'Proleek Dolmen Tour',
    image: "https://images.unsplash.com/photo-1626451050270-6d6d27cebf9c",
    alt: 'Ancient stone dolmen monument in green field under blue sky',
    price: '€20/person'
  }];


  const addToTrip = (item: SavedItem) => {
    if (!savedItems.find((i) => i.id === item.id)) {
      setSavedItems([...savedItems, item]);
    }
  };

  const removeFromTrip = (itemId: string) => {
    setSavedItems(savedItems.filter((item) => item.id !== itemId));
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'accommodation':return 'HomeIcon';
      case 'restaurant':return 'SparklesIcon';
      case 'activity':return 'MapIcon';
      default:return 'BookmarkIcon';
    }
  };

  return (
    <section id="plan-visit" className={`py-16 bg-muted ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-headline font-bold text-4xl sm:text-5xl text-foreground mb-4">
            Plan Your Perfect Visit
          </h2>
          <p className="text-xl text-text-secondary font-body max-w-3xl mx-auto">
            Save your favorite places, create custom itineraries, and share your Dundalk adventure with friends.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Available Items */}
          <div className="bg-white rounded-2xl p-6 border border-border">
            <h3 className="font-headline font-bold text-2xl text-foreground mb-6">
              Recommended for You
            </h3>
            <div className="space-y-4">
              {sampleItems.map((item) =>
              <div key={item.id} className="flex items-center gap-4 p-4 bg-surface rounded-lg border border-border">
                  <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                    <AppImage
                    src={item.image}
                    alt={item.alt}
                    className="w-full h-full object-cover" />

                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <Icon name={getTypeIcon(item.type) as any} size={16} className="text-primary" />
                      <h4 className="font-headline font-semibold text-foreground">{item.name}</h4>
                    </div>
                    <p className="text-sm text-primary font-semibold">{item.price}</p>
                  </div>
                  <button
                  onClick={() => addToTrip(item)}
                  className="p-2 hover:bg-primary/10 rounded-lg transition-default"
                  disabled={savedItems.some((i) => i.id === item.id)}>

                    <Icon
                    name="BookmarkIcon"
                    size={24}
                    className={savedItems.some((i) => i.id === item.id) ? 'text-primary' : 'text-text-secondary'}
                    variant={savedItems.some((i) => i.id === item.id) ? 'solid' : 'outline'} />

                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Saved Trip */}
          <div className="bg-white rounded-2xl p-6 border border-border">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-headline font-bold text-2xl text-foreground">
                Your Trip ({savedItems.length})
              </h3>
              {savedItems.length > 0 &&
              <button
                onClick={() => setShowShareModal(true)}
                className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg font-cta hover:bg-primary/90 transition-default">

                  <Icon name="ShareIcon" size={20} />
                  <span>Share</span>
                </button>
              }
            </div>

            {savedItems.length === 0 ?
            <div className="text-center py-12">
                <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon name="BookmarkIcon" size={32} className="text-text-secondary" />
                </div>
                <p className="text-text-secondary font-body">
                  Start building your itinerary by saving places you'd like to visit
                </p>
              </div> :

            <div className="space-y-4">
                {savedItems.map((item) =>
              <div key={item.id} className="flex items-center gap-4 p-4 bg-surface rounded-lg border border-border">
                    <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                      <AppImage
                    src={item.image}
                    alt={item.alt}
                    className="w-full h-full object-cover" />

                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <Icon name={getTypeIcon(item.type) as any} size={16} className="text-primary" />
                        <h4 className="font-headline font-semibold text-foreground">{item.name}</h4>
                      </div>
                      <p className="text-sm text-primary font-semibold">{item.price}</p>
                    </div>
                    <button
                  onClick={() => removeFromTrip(item.id)}
                  className="p-2 hover:bg-error/10 rounded-lg transition-default">

                      <Icon name="TrashIcon" size={20} className="text-error" />
                    </button>
                  </div>
              )}

                <div className="pt-4 border-t border-border">
                  <button className="w-full px-6 py-3 bg-primary text-primary-foreground rounded-lg font-cta shadow-cta hover:bg-primary/90 transition-default">
                    Book Selected Items
                  </button>
                </div>
              </div>
            }
          </div>
        </div>

        {/* Share Modal */}
        {showShareModal &&
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl p-8 max-w-md w-full">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-headline font-bold text-2xl text-foreground">
                  Share Your Trip
                </h3>
                <button
                onClick={() => setShowShareModal(false)}
                className="p-2 hover:bg-muted rounded-lg transition-default">

                  <Icon name="XMarkIcon" size={24} />
                </button>
              </div>

              <div className="space-y-4">
                <button className="w-full flex items-center gap-3 p-4 bg-surface rounded-lg border border-border hover:border-primary transition-default">
                  <Icon name="EnvelopeIcon" size={24} className="text-primary" />
                  <span className="font-body font-semibold text-foreground">Share via Email</span>
                </button>
                <button className="w-full flex items-center gap-3 p-4 bg-surface rounded-lg border border-border hover:border-primary transition-default">
                  <Icon name="LinkIcon" size={24} className="text-primary" />
                  <span className="font-body font-semibold text-foreground">Copy Link</span>
                </button>
                <button className="w-full flex items-center gap-3 p-4 bg-surface rounded-lg border border-border hover:border-primary transition-default">
                  <Icon name="ArrowDownTrayIcon" size={24} className="text-primary" />
                  <span className="font-body font-semibold text-foreground">Download PDF</span>
                </button>
              </div>
            </div>
          </div>
        }
      </div>
    </section>);

};

export default TripPlannerSection;