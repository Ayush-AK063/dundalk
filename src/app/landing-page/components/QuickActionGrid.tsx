'use client';

import Icon from '@/components/ui/AppIcon';

interface QuickAction {
  id: string;
  title: string;
  icon: string;
  available: number;
  startingPrice: string;
  description: string;
}

interface QuickActionGridProps {
  onActionClick: (actionId: string) => void;
}

const QuickActionGrid = ({ onActionClick }: QuickActionGridProps) => {
  const actions: QuickAction[] = [
    {
      id: 'hotels',
      title: 'Hotels',
      icon: 'BuildingOffice2Icon',
      available: 12,
      startingPrice: '€79',
      description: 'Premium stays with breakfast'
    },
    {
      id: 'bnb',
      title: 'B&Bs',
      icon: 'HomeIcon',
      available: 8,
      startingPrice: '€65',
      description: 'Cozy local hospitality'
    },
    {
      id: 'restaurants',
      title: 'Restaurants',
      icon: 'SparklesIcon',
      available: 24,
      startingPrice: '€25',
      description: 'Fine dining experiences'
    },
    {
      id: 'pubs',
      title: 'Pubs',
      icon: 'MusicalNoteIcon',
      available: 18,
      startingPrice: '€15',
      description: 'Live music & atmosphere'
    },
    {
      id: 'activities',
      title: 'Activities',
      icon: 'MapIcon',
      available: 15,
      startingPrice: '€20',
      description: 'Tours & adventures'
    },
    {
      id: 'attractions',
      title: 'Attractions',
      icon: 'BuildingLibraryIcon',
      available: 10,
      startingPrice: 'Free',
      description: 'Historic sites & museums'
    }
  ];

  return (
    <section className="py-16 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-headline font-bold text-4xl sm:text-5xl text-foreground mb-4">
            Book Your Experience
          </h2>
          <p className="text-xl text-text-secondary font-body max-w-3xl mx-auto">
            Instant access to Dundalk's best accommodations, dining, and activities with real-time availability.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {actions.map((action) => (
            <button
              key={action.id}
              onClick={() => onActionClick(action.id)}
              className="bg-white rounded-2xl p-6 border border-border hover:border-primary hover:shadow-cta transition-default text-left group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-default">
                  <Icon name={action.icon as any} size={32} className="text-primary group-hover:text-primary-foreground" />
                </div>
                <div className="flex items-center gap-1 bg-accent/10 text-accent px-3 py-1 rounded-full">
                  <Icon name="CheckCircleIcon" size={16} variant="solid" />
                  <span className="text-sm font-semibold">{action.available}</span>
                </div>
              </div>

              <h3 className="font-headline font-bold text-2xl text-foreground mb-2">
                {action.title}
              </h3>
              <p className="text-text-secondary font-body mb-4">
                {action.description}
              </p>

              <div className="flex items-center justify-between pt-4 border-t border-border">
                <div>
                  <span className="text-sm text-text-secondary font-body">Starting from</span>
                  <p className="text-2xl font-bold text-primary">{action.startingPrice}</p>
                </div>
                <div className="flex items-center gap-2 text-primary font-cta">
                  <span>Book Now</span>
                  <Icon name="ArrowRightIcon" size={20} className="group-hover:translate-x-1 transition-default" />
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default QuickActionGrid;