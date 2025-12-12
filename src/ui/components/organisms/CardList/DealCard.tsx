'use client';

import { Badge, Icon, Image, Button } from '../../atoms';

export interface DealCardProps {
  id: string;
  title: string;
  venueName: string;
  imageUrl: string;
  originalPrice: string;
  discountedPrice: string;
  savings: string;
  category: string;
  validUntil?: string;
  spotsLeft?: number;
  onClick?: () => void;
}

const DealCard = ({
  title,
  venueName,
  imageUrl,
  originalPrice,
  discountedPrice,
  savings,
  category,
  validUntil,
  spotsLeft,
  onClick,
}: DealCardProps) => {
  return (
    <div className="group bg-card rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-default border border-border">
      {/* Image */}
      <div className="relative h-56 overflow-hidden">
        <Image
          src={imageUrl}
          alt={title}
          fill
          className="object-cover group-hover:scale-110 transition-default"
        />
        <Badge variant="accent" className="absolute top-3 left-3 text-base font-bold">
          Save {savings}
        </Badge>
        {spotsLeft && spotsLeft < 10 && (
          <Badge variant="error" className="absolute top-3 right-3 animate-pulse">
            Only {spotsLeft} left!
          </Badge>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        <Badge variant="default" size="sm" className="mb-3">
          {category}
        </Badge>

        <h3 className="font-headline font-bold text-xl text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-default">
          {title}
        </h3>

        <p className="text-sm text-text-secondary mb-4 flex items-center gap-1">
          <Icon name="BuildingStorefrontIcon" size={16} />
          {venueName}
        </p>

        {/* Pricing */}
        <div className="flex items-baseline gap-2 mb-4">
          <span className="text-3xl font-bold text-primary">{discountedPrice}</span>
          <span className="text-lg text-text-secondary line-through">{originalPrice}</span>
        </div>

        {validUntil && (
          <p className="text-xs text-text-secondary mb-4 flex items-center gap-1">
            <Icon name="ClockIcon" size={14} />
            Valid until {validUntil}
          </p>
        )}

        <Button
          variant="primary"
          fullWidth
          onClick={onClick}
          icon="BoltIcon"
        >
          Grab This Deal
        </Button>
      </div>
    </div>
  );
};

export default DealCard;
