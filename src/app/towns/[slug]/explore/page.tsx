'use client';

import { use, useState } from 'react';
import { Icon } from '@/ui/components/atoms';

const venues = [
  {
    id: 'spirit-store',
    name: 'The Spirit Store',
    category: 'Live Music Venue',
    rating: 4.8,
    price: '€€',
    tags: ['Live music', 'Waterfront', 'Late night'],
    distance: '0.6 km',
    address: 'George’s Quay, Dundalk',
    vibe: 'Indie • Acoustic • Rock',
    position: { top: '32%', left: '46%' },
  },
  {
    id: 'ballymascanlon',
    name: 'Ballymascanlon Hotel & Golf Resort',
    category: 'Luxury Hotel & Golf',
    rating: 4.9,
    price: '€€€€',
    tags: ['Golf', 'Spa', 'Fine dining'],
    distance: '6.2 km',
    address: 'Carlingford Rd, Dundalk',
    vibe: 'Signature suites • 18-hole',
    position: { top: '18%', left: '70%' },
  },
  {
    id: 'market-bar',
    name: 'The Market Bar',
    category: 'Cocktail Bar',
    rating: 4.7,
    price: '€€',
    tags: ['Cocktails', 'Happy Hour', 'DJ'],
    distance: '0.4 km',
    address: 'Clanbrassil St, Dundalk',
    vibe: 'Neon nights • Mixology',
    position: { top: '44%', left: '42%' },
  },
  {
    id: 'museum',
    name: 'Louth County Museum',
    category: 'Museum & Heritage',
    rating: 4.6,
    price: '€',
    tags: ['History', 'Culture', 'Family'],
    distance: '0.8 km',
    address: 'Jocelyn St, Dundalk',
    vibe: 'Artefacts • Exhibitions',
    position: { top: '40%', left: '55%' },
  },
  {
    id: 'rosemount-bnb',
    name: 'Rosemount B&B',
    category: 'Boutique B&B',
    rating: 4.8,
    price: '€€',
    tags: ['Homemade breakfast', 'Walkable', 'Local tips'],
    distance: '1.2 km',
    address: 'St. Alphonsus Rd, Dundalk',
    vibe: 'Warm welcome • Fresh scones',
    position: { top: '36%', left: '60%' },
  },
  {
    id: 'fitzpatricks',
    name: "Fitzpatrick's Bar & Restaurant",
    category: 'Gastropub',
    rating: 4.7,
    price: '€€',
    tags: ['Roast', 'Family', 'Fireplace'],
    distance: '4.5 km',
    address: 'Rockmarshall, Dundalk',
    vibe: 'Sunday roasts • Coastal drive',
    position: { top: '52%', left: '72%' },
  },
  {
    id: 'gig-bundle',
    name: 'Gig Night Bundle',
    category: 'Tickets & Nightlife',
    rating: 4.9,
    price: '€€',
    tags: ['Pint included', 'Live acts', 'Waterfront'],
    distance: '0.6 km',
    address: 'George’s Quay, Dundalk',
    vibe: 'Front-row • Local bands',
    position: { top: '28%', left: '47%' },
  },
  {
    id: 'cooley-trails',
    name: 'Cooley Mountain Trails',
    category: 'Outdoor Adventure',
    rating: 4.9,
    price: '€',
    tags: ['Hiking', 'Views', 'Day trip'],
    distance: '19 km',
    address: 'Cooley Peninsula',
    vibe: 'Skyline views • Fresh air',
    position: { top: '12%', left: '84%' },
  },
];

const filters = {
  categories: [
    { label: 'All', icon: 'Squares2X2Icon' },
    { label: 'Food & Drink', icon: 'FireIcon' },
    { label: 'Live Music', icon: 'MusicalNoteIcon' },
    { label: 'Outdoors', icon: 'MountainIcon' },
    { label: 'Culture', icon: 'AcademicCapIcon' },
    { label: 'Nightlife', icon: 'MoonIcon' },
  ],
  price: ['€', '€€', '€€€', '€€€€'],
  vibes: ['Cozy', 'Vibrant', 'Luxury', 'Romantic', 'Family'],
};

export default function ExplorePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const townName = slug.charAt(0).toUpperCase() + slug.slice(1);
  const [viewMode, setViewMode] = useState<'map' | 'grid'>('map');

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Row */}
      <section className="bg-linear-to-r from-primary/10 via-primary/5 to-background border-b border-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-4 animate-fade-in-up">
            <div>
              <p className="text-sm uppercase tracking-[0.18em] text-primary font-semibold">Immersive Explorer</p>
              <h1 className="font-headline font-bold text-4xl md:text-5xl text-foreground mt-1 flex items-center gap-3">
                <Icon name="GlobeEuropeAfricaIcon" size={32} className="text-primary" />
                Explore {townName}
              </h1>
              <p className="text-lg text-text-secondary mt-2 max-w-2xl">
                Map-first discovery with curated picks, luxe stays, signature cocktails, and landmark trails.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => setViewMode('map')}
                className={`px-4 py-2 rounded-full font-semibold shadow-2xl transition-all duration-300 flex items-center gap-2 ${
                  viewMode === 'map'
                    ? 'bg-primary text-primary-foreground hover:scale-105'
                    : 'bg-muted hover:-translate-y-0.5'
                }`}
              >
                <Icon name="MapIcon" size={18} /> Map view
              </button>
              <button
                onClick={() => setViewMode('grid')}
                className={`px-4 py-2 rounded-full font-semibold transition-all duration-300 flex items-center gap-2 ${
                  viewMode === 'grid'
                    ? 'bg-primary text-primary-foreground shadow-2xl hover:scale-105'
                    : 'bg-muted shadow-md hover:-translate-y-0.5'
                }`}
              >
                <Icon name="Squares2X2Icon" size={18} /> Grid view
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm animate-fade-in-up" style={{ animationDelay: '120ms' }}>
            <div className="flex items-center gap-3 bg-background/70 backdrop-blur-md border border-border/60 rounded-2xl px-4 py-3 shadow-lg">
              <div className="p-2 rounded-xl bg-primary/10 text-primary">
                <Icon name="SparklesIcon" size={18} />
              </div>
              <div>
                <p className="font-semibold text-foreground">8 handpicked spots</p>
                <p className="text-text-secondary">Curated for tonight and weekend</p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-background/70 backdrop-blur-md border border-border/60 rounded-2xl px-4 py-3 shadow-lg">
              <div className="p-2 rounded-xl bg-accent/15 text-accent">
                <Icon name="TrophyIcon" size={18} />
              </div>
              <div>
                <p className="font-semibold text-foreground">4.8 avg rating</p>
                <p className="text-text-secondary">Luxury, boutique, and culture</p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-background/70 backdrop-blur-md border border-border/60 rounded-2xl px-4 py-3 shadow-lg">
              <div className="p-2 rounded-xl bg-secondary/10 text-secondary">
                <Icon name="ClockIcon" size={18} />
              </div>
              <div>
                <p className="font-semibold text-foreground">Open late</p>
                <p className="text-text-secondary">Nightlife & late-kitchen picks</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main layout: filters + map + list */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 grid grid-cols-1 xl:grid-cols-[340px_minmax(0,1fr)] gap-8">
        {/* Filters */}
        <aside className="space-y-6 animate-fade-in-up" style={{ animationDelay: '140ms' }}>
          <div className="p-6 rounded-2xl bg-muted shadow-xl border border-border/60">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Icon name="AdjustmentsHorizontalIcon" size={18} />
                <h3 className="font-semibold text-lg">Filters</h3>
              </div>
              <button className="text-primary text-sm font-semibold hover:underline">Clear</button>
            </div>

            <div className="space-y-5">
              <div>
                <p className="text-sm font-semibold text-text-secondary mb-3">Category</p>
                <div className="flex flex-wrap gap-2">
                  {filters.categories.map((cat) => (
                    <button
                      key={cat.label}
                      className="px-3 py-2 rounded-full bg-background text-foreground border border-border hover:border-primary hover:text-primary transition-default flex items-center gap-2"
                    >
                      <Icon name={cat.icon} size={16} />
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-sm font-semibold text-text-secondary mb-3">Price</p>
                <div className="flex gap-2">
                  {filters.price.map((tier) => (
                    <button
                      key={tier}
                      className="flex-1 px-3 py-2 rounded-xl bg-background border border-border hover:bg-primary hover:text-primary-foreground transition-default font-semibold"
                    >
                      {tier}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-sm font-semibold text-text-secondary mb-3">Vibe</p>
                <div className="flex flex-wrap gap-2">
                  {filters.vibes.map((vibe) => (
                    <button
                      key={vibe}
                      className="px-3 py-2 rounded-full bg-background border border-border hover:border-primary hover:text-primary transition-default text-sm"
                    >
                      {vibe}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between bg-background border border-border rounded-xl px-3 py-2">
                <span className="text-sm font-semibold">Show open now</span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" />
                  <div className="w-11 h-6 bg-border rounded-full peer peer-checked:bg-primary transition-colors"></div>
                  <div className="absolute left-1 top-1 w-4 h-4 bg-background rounded-full shadow transition-all peer-checked:translate-x-5" />
                </label>
              </div>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-linear-to-r from-primary to-primary/85 text-primary-foreground shadow-2xl border border-primary/30 animate-fade-in-up" style={{ animationDelay: '220ms' }}>
            <div className="flex items-start gap-3">
              <Icon name="SparklesIcon" size={22} />
              <div>
                <p className="font-bold text-lg">Premium concierge</p>
                <p className="text-sm opacity-90">DM us for a bespoke night-out plan and table holds.</p>
              </div>
            </div>
          </div>
        </aside>

        {/* Map + list */}
        <div className="space-y-6 sm:space-y-8">
          {viewMode === 'map' && (
            <div className="relative h-105 rounded-3xl overflow-hidden border border-border/70 shadow-2xl bg-linear-to-br from-primary/15 via-background to-secondary/10 animate-fade-in-up" style={{ animationDelay: '180ms' }}>
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,var(--tw-gradient-stops))] from-white/30 via-transparent to-transparent" />
              <div className="absolute inset-0 opacity-25" style={{ backgroundImage: 'repeating-linear-gradient(90deg, rgba(0,0,0,0.05) 0, rgba(0,0,0,0.05) 1px, transparent 1px, transparent 120px), repeating-linear-gradient(0deg, rgba(0,0,0,0.05) 0, rgba(0,0,0,0.05) 1px, transparent 1px, transparent 120px)' }} />
              <div className="absolute top-4 left-4 bg-background/80 backdrop-blur-md border border-border/80 px-4 py-2 rounded-full shadow-lg flex items-center gap-2 text-sm font-semibold">
                <Icon name="MapPinIcon" size={16} className="text-primary" />
                Live map preview
              </div>
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
                <div className="bg-background/85 backdrop-blur-md px-4 py-3 rounded-2xl shadow-lg border border-border/70 flex items-center gap-3">
                  <Icon name="ClockIcon" size={16} className="text-primary" />
                  <span className="text-sm font-semibold">Tonight & weekend availability</span>
                </div>
                <button className="px-4 py-2 rounded-xl bg-primary text-primary-foreground font-semibold shadow-xl hover:scale-105 transition-all duration-300 flex items-center gap-2">
                  <Icon name="ArrowsPointingOutIcon" size={16} />
                  Expand map
                </button>
              </div>

              {/* Map markers */}
              {venues.map((venue, idx) => (
                <div
                  key={venue.id}
                  className="absolute group"
                  style={{ top: venue.position.top, left: venue.position.left, transform: 'translate(-50%, -50%)' }}
                >
                  <div className="px-3 py-2 rounded-xl bg-background shadow-2xl border border-border/70 flex items-center gap-2 hover:border-primary transition-colors animate-fade-in-up" style={{ animationDelay: `${idx * 60}ms` }}>
                    <Icon name="MapPinIcon" size={14} className="text-primary" />
                    <span className="text-xs font-semibold">{venue.name}</span>
                  </div>
                  <div className="w-2 h-2 bg-primary rounded-full mx-auto mt-1 animate-pulse" />
                </div>
              ))}
            </div>
          )}

          <div className="flex items-center justify-between gap-4 flex-wrap animate-fade-in-up" style={{ animationDelay: viewMode === 'map' ? '200ms' : '80ms' }}>
            <p className="text-text-secondary"><span className="font-semibold">{venues.length}</span> premium places curated for you</p>
            <div className="flex items-center gap-3">
              <button className="px-3 py-2 rounded-xl bg-muted font-semibold flex items-center gap-2 hover:-translate-y-0.5 transition-default">
                <Icon name="ArrowPathRoundedSquareIcon" size={16} /> Refresh picks
              </button>
              <select className="px-3 py-2 rounded-xl bg-background border border-border shadow-sm text-sm">
                <option>Sort: Signature picks</option>
                <option>Rating</option>
                <option>Distance</option>
                <option>Price</option>
              </select>
            </div>
          </div>

          <div className={`grid grid-cols-1 gap-5 sm:gap-7 ${viewMode === 'grid' ? 'md:grid-cols-2 lg:grid-cols-2' : 'md:grid-cols-2'}`}>
            {venues.map((venue, idx) => (
              <div
                key={venue.id}
                className="relative overflow-hidden p-4 sm:p-6 rounded-2xl sm:rounded-3xl bg-linear-to-br from-background/98 via-muted/85 to-primary/8 border border-border/50 shadow-[0_12px_30px_-18px_rgba(0,0,0,0.25)] hover:-translate-y-1 sm:hover:-translate-y-2 hover:shadow-[0_24px_60px_-30px_rgba(0,0,0,0.4)] transition-all duration-400 sm:duration-500 backdrop-blur-md animate-fade-in-up"
                style={{ animationDelay: `${idx * 70}ms` }}
              >
                <div className="hidden sm:block absolute -top-12 -right-10 w-36 h-36 bg-primary/12 rounded-full blur-3xl" />
                <div className="hidden sm:block absolute -bottom-10 -left-8 w-32 h-32 bg-accent/12 rounded-full blur-3xl" />
                <div className="absolute inset-0 pointer-events-none border border-white/5 rounded-2xl sm:rounded-3xl" />

                <div className="flex items-start justify-between gap-4 mb-5">
                  <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-background/85 border border-border/70 text-[11px] sm:text-xs font-semibold tracking-[0.14em] uppercase">
                      <Icon name="SparklesIcon" size={14} className="text-accent" />
                      {venue.category}
                    </div>
                    <h3 className="font-headline font-bold text-xl sm:text-2xl text-foreground mt-3 leading-tight">{venue.name}</h3>
                    <p className="text-sm text-text-secondary flex items-center gap-2 mt-2 leading-snug">
                      <Icon name="MapPinIcon" size={14} /> {venue.address} • {venue.distance}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary/12 text-primary text-sm font-semibold border border-primary/25">
                      <Icon name="StarIcon" size={14} /> {venue.rating}
                    </span>
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-background/80 text-text-secondary text-xs font-semibold border border-border/70">
                      <Icon name="GlobeEuropeAfricaIcon" size={12} /> Signature
                    </span>
                  </div>
                </div>

                <p className="text-sm text-foreground mb-3 sm:mb-4 leading-relaxed">{venue.vibe}</p>

                <div className="flex flex-wrap gap-2 mb-4 sm:mb-5">
                  {venue.tags.map((tag) => (
                    <span key={tag} className="px-3 py-1 rounded-full bg-background/90 text-foreground border border-border text-xs font-semibold flex items-center gap-1 shadow-sm">
                      <Icon name="SparklesIcon" size={12} className="text-primary" />
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between gap-3 pt-1">
                  <div className="inline-flex items-center gap-2 px-3 py-2 rounded-full bg-primary/12 text-primary text-sm font-bold border border-primary/30 shadow-sm">
                    <Icon name="CurrencyEuroIcon" size={14} /> {venue.price}
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="px-3 py-2 rounded-xl bg-background/85 border border-border text-sm font-semibold hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-2 shadow-sm">
                      <Icon name="HeartIcon" size={14} /> Save
                    </button>
                    <button className="px-4 py-2 rounded-xl bg-primary text-primary-foreground font-semibold shadow-lg hover:shadow-2xl hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-2">
                      <Icon name="ArrowRightIcon" size={16} /> View details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
