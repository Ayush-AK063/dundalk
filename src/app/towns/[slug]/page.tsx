'use client';

import { use } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Hero } from '@/ui/components/organisms';
import { Icon } from '@/ui/components/atoms';

const categories = [
  { emoji: '🎯', name: 'Activity', slug: 'activity', icon: 'BoltIcon' },
  { emoji: '🏠', name: 'B&B', slug: 'b_and_b', icon: 'HomeIcon' },
  { emoji: '🏨', name: 'Hotel', slug: 'hotel', icon: 'BuildingOfficeIcon' },
  { emoji: '🍺', name: 'Pub', slug: 'pub', icon: 'GlobeEuropeAfricaIcon' },
  { emoji: '📷', name: 'Attraction', slug: 'attraction', icon: 'CameraIcon' },
  { emoji: '☕', name: 'Café', slug: 'cafe', icon: 'CakeIcon' },
  { emoji: '🎵', name: 'Nightclub', slug: 'nightclub', icon: 'MusicalNoteIcon' },
  { emoji: '🍴', name: 'Restaurant', slug: 'restaurant', icon: 'FireIcon' },
];

const quickFilters = {
  topRated: [
    { label: 'Best Rated', sort: 'rating', icon: 'StarIcon' },
    { label: 'Hidden Gems', sort: 'hidden_gems', icon: 'SparklesIcon' },
    { label: 'Trending this month', sort: 'trending', icon: 'TrendingUpIcon' },
  ],
  tags: [
    { label: 'Best for live music', tag: 'live_music', icon: 'MusicalNoteIcon' },
    { label: 'Family-friendly', tag: 'family_friendly', icon: 'UsersIcon' },
    { label: 'Beer garden', tag: 'beer_garden', icon: 'SunIcon' },
    { label: 'Seafood', tag: 'seafood', category: 'restaurant', icon: 'FireIcon' },
    { label: 'Budget under €€', price: '€,€€', icon: 'CurrencyEuroIcon' },
  ],
};

const deals = [
  {
    id: 'offer_ballymascanlon_winter_golf',
    title: 'Winter Golf & Stay – From €149pps',
    venue: 'Ballymascanlon Hotel & Golf Resort',
    savings: '€30',
    hoursLeft: '2644h',
    type: 'room package',
    description: 'Overnight stay for two with full Irish breakfast, 18 holes on our championship course and complimentary access to leisure facilities.',
    image: 'https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=800&q=80',
  },
  {
    id: 'offer_rosemount_midweek',
    title: 'Midweek Stay & Explore',
    venue: 'Rosemount B&B',
    savings: '€15',
    hoursLeft: '2644h',
    type: 'room package',
    description: 'Stay two nights midweek with homemade breakfast each morning and a complimentary walking tour map.',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80',
  },
  {
    id: 'offer_marketbar_2for1cocktails',
    title: '2-for-1 Cocktails – Mondays',
    venue: 'The Market Bar',
    savings: '€10',
    hoursLeft: '4825h',
    type: 'happy hour',
    description: 'Kick off your week with two classic cocktails for the price of one from our selected menu.',
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=800&q=80',
  },
  {
    id: 'offer_fitzpatricks_family_sunday',
    title: 'Family Sunday Roast – Kids Eat Half Price',
    venue: "Fitzpatrick's Bar & Restaurant",
    savings: '€8',
    hoursLeft: '3261h',
    type: 'meal deal',
    description: "Traditional Sunday roast with all the trimmings. Up to two children's meals at half price.",
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80',
  },
  {
    id: 'offer_spiritstore_gig_bundle',
    title: 'Gig Night Bundle – Ticket + Pint',
    venue: 'The Spirit Store',
    savings: '€6',
    hoursLeft: '1228h',
    type: 'ticket bundle',
    description: 'Buy any ticketed gig through the app and get your first pint or house wine free before 9pm.',
    image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80',
  },
];

const featuredVenues = [
  {
    id: '1',
    name: 'The Spirit Store',
    category: 'Live Music Venue',
    image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80',
    rating: 4.8,
    reviewCount: 342,
    priceLevel: '€€',
    tags: ['Live Music', 'Waterfront', 'Late Night'],
  },
  {
    id: '2',
    name: 'Ballymascanlon Hotel',
    category: 'Luxury Hotel & Golf Resort',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80',
    rating: 4.9,
    reviewCount: 523,
    priceLevel: '€€€€',
    tags: ['Golf', 'Spa', 'Fine Dining'],
  },
  {
    id: '3',
    name: 'The Market Bar',
    category: 'Cocktail Bar',
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=800&q=80',
    rating: 4.7,
    reviewCount: 289,
    priceLevel: '€€',
    tags: ['Cocktails', 'Happy Hour', 'Live DJ'],
  },
  {
    id: '4',
    name: 'Louth County Museum',
    category: 'Museum & Heritage',
    image: 'https://images.unsplash.com/photo-1565301660306-29e08751cc53?w=800&q=80',
    rating: 4.6,
    reviewCount: 189,
    priceLevel: '€',
    tags: ['History', 'Culture', 'Family-Friendly'],
  },
];

const mapSpots = [
  { name: 'Spirit Store', tag: 'Live music', top: '32%', left: '46%' },
  { name: 'Ballymascanlon', tag: 'Resort', top: '18%', left: '70%' },
  { name: 'Market Bar', tag: 'Cocktails', top: '44%', left: '42%' },
  { name: 'County Museum', tag: 'Culture', top: '40%', left: '55%' },
  { name: 'Rosemount B&B', tag: 'Boutique', top: '36%', left: '60%' },
  { name: "Fitzpatrick's", tag: 'Roast', top: '52%', left: '72%' },
  { name: 'Cooley Trails', tag: 'Outdoors', top: '12%', left: '84%' },
];

type MobileChip = {
  label: string;
  icon: 'ClockIcon' | 'FireIcon' | 'GiftIcon';
  tone: 'primary' | 'accent' | 'primary-strong';
};

const mobileChips: MobileChip[] = [
  { label: 'Tonight', icon: 'ClockIcon', tone: 'primary' },
  { label: 'Top pubs & restaurants', icon: 'FireIcon', tone: 'accent' },
  { label: '5 live deals', icon: 'GiftIcon', tone: 'primary-strong' },
];

export default function TownPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const townName = slug.charAt(0).toUpperCase() + slug.slice(1);

  const currentDate = new Date();
  const weekday = currentDate.toLocaleDateString('en-US', { weekday: 'short' }).toUpperCase();
  const day = currentDate.getDate();
  const month = currentDate.toLocaleDateString('en-US', { month: 'short' });

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section with Date Badge */}
      <div className="relative overflow-hidden">
        <Hero
          title={townName}
          subtitle="Land of Legends Between Dublin & Belfast"
          description=""
          imageUrl="https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=1920&q=80"
          ctaPrimary={{
            label: 'Explore the map & list',
            onClick: () => window.location.href = `/towns/${slug}/explore`,
          }}
          ctaSecondary={{
            label: 'Top deals',
            onClick: () => window.location.href = `/towns/${slug}/offers`,
          }}
        />
        
        {/* Animated Date Badge */}
        <div className="absolute hidden sm:block top-24 left-4 sm:left-8 bg-gradient-to-br from-background/95 to-background/90 backdrop-blur-md rounded-2xl p-4 shadow-2xl border border-primary/20 animate-fade-in-up">
          <div className="text-center">
            <div className="text-sm font-semibold text-primary mb-1 tracking-wider">{weekday}</div>
            <div className="text-4xl font-bold text-foreground mb-1">{day}</div>
            <div className="text-sm text-text-secondary uppercase tracking-wide">{month}</div>
          </div>
          <div className="mt-3 pt-3 border-t border-primary/30">
            <div className="text-xs font-semibold text-foreground flex items-center justify-center gap-1">
              <Icon name="CalendarIcon" size={14} className="text-primary" />
              Today
            </div>
          </div>
        </div>

        {/* Animated Quick Info Pills */}
        <div className="hidden sm:flex absolute bottom-8 left-4 sm:left-8 right-4 sm:right-8 flex-wrap gap-3 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
          <div className="bg-gradient-to-r from-background/95 to-background/90 backdrop-blur-md rounded-full px-5 py-3 text-sm font-semibold text-foreground shadow-xl border border-border/50 hover:scale-105 transition-transform duration-300 flex items-center gap-2">
            <Icon name="ClockIcon" size={16} className="text-primary" />
            Tonight in {townName}
          </div>
          <div className="bg-gradient-to-r from-background/95 to-background/90 backdrop-blur-md rounded-full px-5 py-3 text-sm font-semibold text-foreground shadow-xl border border-border/50 hover:scale-105 transition-transform duration-300 flex items-center gap-2">
            <Icon name="FireIcon" size={16} className="text-accent" />
            Top pubs & restaurants
          </div>
          <div className="bg-gradient-to-r from-primary to-primary/90 text-primary-foreground rounded-full px-5 py-3 text-sm font-semibold shadow-2xl hover:scale-105 transition-transform duration-300 flex items-center gap-2">
            <Icon name="GiftIcon" size={16} />
            5 live deals
          </div>
        </div>

        {/* Decorative Gradient Overlay */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent pointer-events-none" />
      </div>

      {/* Mobile hero meta */}
      <div className="sm:hidden px-4 pt-4 pb-1 space-y-3">
        <div className="flex items-center justify-between gap-3 p-4 rounded-2xl bg-gradient-to-br from-background/95 to-muted/80 border border-border/60 shadow-lg">
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-primary font-semibold">{weekday}</p>
            <p className="text-2xl font-bold text-foreground leading-tight">{day} {month}</p>
            <p className="text-sm text-text-secondary">Tonight in {townName}</p>
          </div>
          <div className="flex items-center gap-2 px-3 py-2 rounded-full bg-primary/10 text-primary text-xs font-semibold border border-primary/30">
            <Icon name="CalendarIcon" size={16} /> Live now
          </div>
        </div>
      </div>

      {/* Mobile quick actions */}
      <div className="sm:hidden px-4 pb-6 flex gap-3 overflow-x-auto snap-x snap-mandatory">
        {mobileChips.map((chip) => (
          <div
            key={chip.label}
            className={`snap-center shrink-0 rounded-2xl px-4 py-3 text-sm font-semibold shadow-lg border border-border/60 flex items-center gap-2 ${chip.tone === 'primary-strong' ? 'bg-primary text-primary-foreground' : 'bg-background/90 text-foreground'}`}
          >
            <Icon
              name={chip.icon}
              size={16}
              className={chip.tone === 'accent' ? 'text-accent' : chip.tone === 'primary-strong' ? 'text-primary-foreground' : 'text-primary'}
            />
            {chip.label === 'Tonight' ? `Tonight in ${townName}` : chip.label}
          </div>
        ))}
      </div>

      {/* Tonight's Top Offer Banner - Enhanced */}
      <section className="bg-gradient-to-r from-accent via-accent/90 to-accent text-accent-foreground py-4 shadow-lg relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white/10 to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Link href={`/towns/${slug}/offers/${deals[0].id}`} className="flex items-center justify-between gap-4 hover:opacity-90 transition-all duration-300 group">
            <div className="flex items-center gap-3 flex-wrap">
              <span className="text-2xl animate-pulse">✨</span>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-black text-lg">TONIGHT&apos;S TOP OFFER</span>
                <span className="hidden sm:inline">•</span>
                <span className="font-semibold">{deals[0].title}</span>
                <span className="hidden sm:inline">•</span>
                <span className="font-bold bg-white/20 px-3 py-1 rounded-full">Save {deals[0].savings}</span>
                <span className="hidden sm:inline">•</span>
                <span className="text-sm opacity-90 flex items-center gap-1">
                  <Icon name="CalendarIcon" size={14} />
                  Ends 1 Apr
                </span>
              </div>
            </div>
            <span className="text-sm font-semibold whitespace-nowrap flex items-center gap-2 group-hover:gap-3 transition-all">
              Tap to book
              <Icon name="ArrowRightIcon" size={16} />
            </span>
          </Link>
        </div>
      </section>

      {/* Explore by Category - Enhanced */}
      <section className="py-16 bg-gradient-to-b from-background to-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-fade-in-up">
            <h2 className="font-headline font-bold text-4xl text-foreground mb-3 flex items-center justify-center gap-3">
              <span>🔍</span>
              Explore by category
            </h2>
            <p className="text-text-secondary text-lg">Discover the best {townName} has to offer</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-4">
            {categories.map((category, idx) => (
              <Link
                key={category.slug}
                href={`/towns/${slug}/explore?category=${category.slug}`}
                className="flex flex-col items-center gap-3 p-5 rounded-2xl bg-gradient-to-br from-muted to-muted/80 hover:from-primary/10 hover:to-primary/5 hover:shadow-2xl transition-all duration-500 group border border-transparent hover:border-primary/20 animate-fade-in-up"
                style={{ animationDelay: `${idx * 50}ms` }}
              >
                <div className="relative">
                  <div className="w-14 h-14 rounded-2xl bg-linear-to-br from-primary/10 via-background to-accent/10 border border-primary/15 shadow-inner flex items-center justify-center group-hover:scale-105 transition-transform duration-500">
                    <Icon name={category.icon} size={26} className="text-primary" />
                  </div>
                  <div className="absolute -inset-2 bg-primary/15 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                <span className="text-sm font-bold text-foreground text-center group-hover:text-primary transition-colors">
                  {category.name}
                </span>
                <span className="text-xs text-primary font-semibold flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  Explore
                  <Icon name="ArrowRightIcon" size={12} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Venues - NEW SECTION */}
      <section className="py-16 bg-background relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex items-center justify-between mb-12 animate-fade-in-up">
            <div>
              <h2 className="font-headline font-bold text-4xl text-foreground mb-2 flex items-center gap-3">
                <Icon name="SparklesIcon" size={32} className="text-primary" />
                Featured Venues
              </h2>
              <p className="text-text-secondary text-lg">Handpicked excellence</p>
            </div>
            <Link
              href={`/towns/${slug}/explore`}
              className="px-6 py-3 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground rounded-xl font-semibold hover:shadow-2xl transition-all duration-300 flex items-center gap-2 group"
            >
              View all
              <Icon name="ArrowRightIcon" size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredVenues.map((venue, idx) => (
              <Link
                key={venue.id}
                href={`/venue/${venue.id}`}
                className="group relative overflow-hidden rounded-2xl bg-muted hover:shadow-2xl transition-all duration-500 animate-fade-in-up hover:-translate-y-2"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={venue.image}
                    alt={venue.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    priority={idx === 0}
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent" />
                  <div className="absolute top-3 right-3 bg-background/95 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-foreground flex items-center gap-1 shadow-lg">
                    <Icon name="StarIcon" size={14} className="text-accent" />
                    {venue.rating}
                  </div>
                  <div className="absolute bottom-3 left-3 flex gap-2">
                    {venue.tags.slice(0, 2).map((tag) => (
                      <span key={tag} className="bg-primary/90 text-primary-foreground px-2 py-1 rounded-full text-xs font-semibold backdrop-blur-sm">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-headline font-bold text-lg text-foreground mb-2 group-hover:text-primary transition-colors">
                    {venue.name}
                  </h3>
                  <p className="text-sm text-text-secondary mb-3 flex items-center gap-2">
                    <Icon name="MapPinIcon" size={14} />
                    {venue.category}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-foreground">{venue.priceLevel}</span>
                    <span className="text-xs text-text-secondary flex items-center gap-1">
                      <Icon name="UserGroupIcon" size={14} />
                      {venue.reviewCount} reviews
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Map Preview */}
      <section className="py-16 bg-muted/40 border-t border-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-10 items-center">
          <div className="space-y-4 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold">
              <Icon name="MapPinIcon" size={16} /> Live map preview
            </div>
            <h2 className="font-headline font-bold text-4xl text-foreground">Map your perfect night</h2>
            <p className="text-lg text-text-secondary max-w-2xl">
              See hotspots at a glance—waterfront gigs, luxury stays, cocktail gems, and heritage stops. Tap through to explore the full map and save your itinerary.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href={`/towns/${slug}/explore`}
                className="px-5 py-3 rounded-xl bg-primary text-primary-foreground font-semibold shadow-2xl hover:scale-105 transition-all duration-300 flex items-center gap-2"
              >
                <Icon name="MapIcon" size={18} /> Open map & list
              </Link>
              <Link
                href={`/towns/${slug}/offers`}
                className="px-5 py-3 rounded-xl bg-background border border-border font-semibold hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-2"
              >
                <Icon name="GiftIcon" size={18} /> View live offers
              </Link>
            </div>
          </div>

          <div className="relative h-96 rounded-3xl overflow-hidden border border-border/70 shadow-2xl bg-linear-to-br from-primary/12 via-background to-secondary/10 animate-fade-in-up" style={{ animationDelay: '120ms' }}>
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,var(--tw-gradient-stops))] from-white/25 via-transparent to-transparent" />
            <div className="absolute inset-0 opacity-25" style={{ backgroundImage: 'repeating-linear-gradient(90deg, rgba(0,0,0,0.05) 0, rgba(0,0,0,0.05) 1px, transparent 1px, transparent 110px), repeating-linear-gradient(0deg, rgba(0,0,0,0.05) 0, rgba(0,0,0,0.05) 1px, transparent 1px, transparent 110px)' }} />
            <div className="absolute top-4 left-4 bg-background/85 backdrop-blur-md border border-border/70 px-4 py-2 rounded-full shadow-lg flex items-center gap-2 text-sm font-semibold">
              <Icon name="SparklesIcon" size={16} className="text-primary" />
              Signature picks tonight
            </div>
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
              <div className="bg-background/85 backdrop-blur-md px-4 py-3 rounded-2xl shadow-lg border border-border/70 flex items-center gap-3">
                <Icon name="ClockIcon" size={16} className="text-primary" />
                <span className="text-sm font-semibold">Open late options highlighted</span>
              </div>
              <Link
                href={`/towns/${slug}/explore`}
                className="px-4 py-2 rounded-xl bg-primary text-primary-foreground font-semibold shadow-xl hover:scale-105 transition-all duration-300 flex items-center gap-2"
              >
                <Icon name="ArrowsPointingOutIcon" size={16} /> Fullscreen
              </Link>
            </div>

            {mapSpots.map((spot, idx) => (
              <div
                key={spot.name}
                className="absolute group"
                style={{ top: spot.top, left: spot.left, transform: 'translate(-50%, -50%)' }}
              >
                <div className="px-3 py-2 rounded-xl bg-background shadow-2xl border border-border/70 flex items-center gap-2 hover:border-primary transition-colors animate-fade-in-up" style={{ animationDelay: `${idx * 60}ms` }}>
                  <Icon name="MapPinIcon" size={14} className="text-primary" />
                  <span className="text-xs font-semibold">{spot.name}</span>
                </div>
                <div className="w-2 h-2 bg-primary rounded-full mx-auto mt-1 animate-pulse" />
                <div className="text-[11px] text-text-secondary mt-1 text-center bg-background/80 border border-border rounded-full px-2 py-0.5 inline-flex items-center gap-1 shadow-sm">
                  <Icon name="SparklesIcon" size={10} className="text-accent" />
                  {spot.tag}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Filters - Enhanced */}
      <section className="py-16 bg-gradient-to-b from-muted/50 to-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-fade-in-up">
            <h2 className="font-headline font-bold text-4xl text-foreground mb-3 flex items-center justify-center gap-3">
              <span>✨</span>
              Quick filters
            </h2>
            <p className="text-text-secondary text-lg">Find exactly what you&apos;re looking for</p>
          </div>
          
          <div className="space-y-8">
            {/* Top Rated Section */}
            <div className="animate-fade-in-up" style={{ animationDelay: '100ms' }}>
              <h3 className="text-xl font-bold text-foreground mb-5 flex items-center gap-3 justify-center">
                <Icon name="TrophyIcon" size={24} className="text-accent" />
                <span>TOP RATED</span>
              </h3>
              <div className="flex flex-wrap gap-4 justify-center">
                {quickFilters.topRated.map((filter) => (
                  <Link
                    key={filter.sort}
                    href={`/towns/${slug}/explore?sort=${filter.sort}`}
                    className="px-6 py-3 rounded-full bg-gradient-to-r from-background to-background/80 hover:from-primary hover:to-primary/90 hover:text-primary-foreground transition-all duration-300 font-semibold text-sm shadow-lg hover:shadow-2xl border border-border hover:border-transparent flex items-center gap-2 group"
                  >
                    <Icon name={filter.icon} size={18} className="group-hover:scale-110 transition-transform" />
                    {filter.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Tags Section */}
            <div className="flex flex-wrap gap-4 justify-center animate-fade-in-up" style={{ animationDelay: '200ms' }}>
              {quickFilters.tags.map((filter, idx) => (
                <Link
                  key={idx}
                  href={
                    filter.tag
                      ? `/towns/${slug}/explore?tags=${filter.tag}${filter.category ? `&category=${filter.category}` : ''}`
                      : `/towns/${slug}/explore?price=${encodeURIComponent(filter.price || '')}`
                  }
                  className="px-6 py-3 rounded-full bg-gradient-to-r from-background to-background/80 hover:from-primary hover:to-primary/90 hover:text-primary-foreground transition-all duration-300 font-semibold text-sm shadow-lg hover:shadow-2xl border border-border hover:border-transparent flex items-center gap-2 group"
                >
                  <Icon name={filter.icon} size={18} className="group-hover:scale-110 transition-transform" />
                  {filter.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Top Deals - Enhanced with Images */}
      <section className="py-16 bg-background relative overflow-hidden">
        <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex items-center justify-between mb-12 animate-fade-in-up">
            <div>
              <h2 className="font-headline font-bold text-4xl text-foreground mb-2 flex items-center gap-3">
                <span className="text-5xl">🔥</span>
                Top deals in {townName}
              </h2>
              <p className="text-text-secondary text-lg">Limited time offers you can&apos;t miss</p>
            </div>
            <Link
              href={`/towns/${slug}/offers`}
              className="px-6 py-3 bg-gradient-to-r from-accent to-accent/80 text-accent-foreground rounded-xl font-semibold hover:shadow-2xl transition-all duration-300 flex items-center gap-2 group"
            >
              View all
              <Icon name="ChevronRightIcon" size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {deals.map((deal, idx) => (
              <Link
                key={deal.id}
                href={`/towns/${slug}/offers/${deal.id}`}
                className="group relative overflow-hidden rounded-2xl bg-muted hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 animate-fade-in-up"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                {/* Deal Image */}
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={deal.image}
                    alt={deal.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    priority={idx === 0}
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/30 to-transparent" />
                  
                  {/* Floating Badges */}
                  <div className="absolute top-3 left-3 right-3 flex items-start justify-between">
                    <span className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-accent/95 backdrop-blur-sm text-accent-foreground text-xs font-bold shadow-lg">
                      <Icon name="ClockIcon" size={14} />
                      {deal.hoursLeft} left
                    </span>
                    <span className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-success/95 backdrop-blur-sm text-success-foreground text-xs font-bold shadow-lg animate-pulse">
                      <Icon name="TagIcon" size={14} />
                      Save {deal.savings}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  {/* Venue */}
                  <div className="flex items-center gap-2 mb-3">
                    <Icon name="MapPinIcon" size={16} className="text-primary" />
                    <span className="text-sm font-semibold text-text-secondary">
                      {deal.venue}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-headline font-bold text-xl text-foreground mb-3 group-hover:text-primary transition-colors leading-tight">
                    {deal.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-text-secondary mb-4 line-clamp-2 leading-relaxed">
                    {deal.description}
                  </p>

                  {/* Type Badge */}
                  <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-primary/10 to-primary/5 text-primary text-xs font-bold uppercase border border-primary/20">
                    <Icon name="SparklesIcon" size={12} />
                    {deal.type}
                  </span>
                </div>

                {/* Hover Effect Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trip Planner CTA - Enhanced */}
      <section className="py-20 bg-gradient-to-br from-primary via-primary/95 to-primary/90 text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/10 to-transparent" />
        <div className="absolute top-10 left-10 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 animate-fade-in-up">
          <div className="mb-8 animate-bounce">
            <span className="text-7xl drop-shadow-2xl">❤️</span>
          </div>
          <h2 className="font-headline font-bold text-5xl mb-4 drop-shadow-lg">
            Your trip planner
          </h2>
          <p className="text-2xl mb-3 opacity-90 font-semibold">
            Save & share
          </p>
          <p className="text-xl mb-10 opacity-80 max-w-2xl mx-auto leading-relaxed">
            Create your perfect itinerary and share it with friends. Plan the ultimate {townName} experience.
          </p>
          <Link
            href={`/towns/${slug}/explore`}
            className="inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-background to-background/95 text-foreground rounded-2xl font-bold text-lg hover:scale-105 transition-all duration-300 shadow-2xl group"
          >
            <span className="text-2xl">🍺</span>
            <span>Start Planning</span>
            <Icon name="ArrowRightIcon" size={24} className="group-hover:translate-x-2 transition-transform" />
          </Link>
        </div>
      </section>

      {/* What's On Teaser - Enhanced */}
      <section className="py-16 bg-gradient-to-b from-background to-muted/30 border-t border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 p-8 rounded-2xl bg-gradient-to-r from-muted to-muted/80 shadow-xl border border-border/50 animate-fade-in-up">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl bg-primary/10">
                <Icon name="CalendarDaysIcon" size={32} className="text-primary" />
              </div>
              <div>
                <h2 className="font-headline font-bold text-3xl text-foreground mb-2">
                  What&apos;s on tonight?
                </h2>
                <p className="text-text-secondary text-lg flex items-center gap-2">
                  <Icon name="MusicalNoteIcon" size={18} />
                  Check out live events and entertainment
                </p>
              </div>
            </div>
            <Link
              href={`/towns/${slug}/events`}
              className="px-8 py-4 bg-gradient-to-r from-primary to-primary/90 text-primary-foreground rounded-xl font-bold text-lg hover:shadow-2xl transition-all duration-300 flex items-center gap-2 group whitespace-nowrap"
            >
              See Events
              <Icon name="ArrowRightIcon" size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
