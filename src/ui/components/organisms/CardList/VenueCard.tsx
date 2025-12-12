'use client';

import { Badge, Icon, Image } from '../../atoms';

export interface VenueCardProps {
  id: string;
  name: string;
  category: string;
  imageUrl: string;
  rating?: number;
  reviewCount?: number;
  distance?: string;
  priceLevel?: string;
  address?: string;
  isOpen?: boolean;
  onClick?: () => void;
}

const VenueCard = ({
  name,
  category,
  imageUrl,
  rating,
  reviewCount,
  distance,
  priceLevel,
  address,
  isOpen,
  onClick,
}: VenueCardProps) => {
  return (
    <div
      onClick={onClick}
      className="group bg-card rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-default cursor-pointer border border-border"
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <Image
          src={imageUrl}
          alt={name}
          fill
          className="object-cover group-hover:scale-110 transition-default"
        />
        {isOpen !== undefined && (
          <Badge
            variant={isOpen ? 'success' : 'error'}
            className="absolute top-3 left-3"
          >
            {isOpen ? 'Open Now' : 'Closed'}
          </Badge>
        )}
        {distance && (
          <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
            <Icon name="MapPinIcon" size={14} className="text-primary" />
            {distance}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <div className="flex-1">
            <h3 className="font-headline font-semibold text-lg text-foreground group-hover:text-primary transition-default line-clamp-1">
              {name}
            </h3>
            <p className="text-sm text-text-secondary">{category}</p>
          </div>
          {priceLevel && (
            <span className="text-text-secondary font-semibold">{priceLevel}</span>
          )}
        </div>

        {address && (
          <p className="text-sm text-text-secondary mb-3 line-clamp-1 flex items-center gap-1">
            <Icon name="MapPinIcon" size={14} className="flex-shrink-0" />
            {address}
          </p>
        )}

        {(rating || reviewCount) && (
          <div className="flex items-center gap-2">
            {rating && (
              <div className="flex items-center gap-1">
                <Icon name="StarIcon" size={16} className="text-warning" variant="solid" />
                <span className="font-semibold text-foreground">{rating.toFixed(1)}</span>
              </div>
            )}
            {reviewCount && (
              <span className="text-sm text-text-secondary">({reviewCount} reviews)</span>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default VenueCard;
