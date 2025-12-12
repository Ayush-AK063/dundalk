/**
 * UI Type Definitions
 */

export interface Venue {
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
  description?: string;
  phone?: string;
  website?: string;
  hours?: {
    [key: string]: string;
  };
}

export interface Deal {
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
  description?: string;
}

export interface Event {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  imageUrl: string;
  price: string;
  category: string;
  description?: string;
}
