'use client';

import { use } from 'react';
import Link from 'next/link';
import { Icon } from '@/ui/components/atoms';

const deals = [
  {
    id: 'offer_marketbar_2for1cocktails',
    title: '2-for-1 Cocktails – Mondays',
    venue: 'The Market Bar',
    savings: '€10',
    daysLeft: 201,
    hoursLeft: 0,
    type: 'Happy Hour',
    description: 'Kick off your week with two classic cocktails for the price of one from our selected menu.',
    terms: 'Valid Mondays 5–9pm on selected cocktails only. Cheapest drink free.',
    perks: ['Mixologist-led', 'Signature list', 'DJ after 9pm'],
  },
  {
    id: 'offer_fitzpatricks_family_sunday',
    title: 'Family Sunday Roast – Kids Eat Half Price',
    venue: "Fitzpatrick's Bar & Restaurant",
    savings: '€8',
    daysLeft: 135,
    hoursLeft: 20,
    type: 'Meal Deal',
    description: 'Traditional Sunday roast with all the trimmings. Up to two children\'s meals at half price with each adult main course ordered.',
    terms: 'Valid Sundays 12–5pm on our Sunday menu. Not available on bank holidays.',
    perks: ['Coastal drive', 'Fireplace snug', 'Kids welcome'],
  },
  {
    id: 'offer_ballymascanlon_winter_golf',
    title: 'Winter Golf & Stay – From €149pps',
    venue: 'Ballymascanlon Hotel & Golf Resort',
    savings: '€30',
    daysLeft: 110,
    hoursLeft: 3,
    type: 'Room Package',
    description: 'Overnight stay for two with full Irish breakfast, 18 holes on our championship course and complimentary access to leisure facilities.',
    terms: 'Price per person sharing, valid Sunday–Thursday until 31 March, subject to availability.',
    redeemUrl: 'https://www.ballymascanlon.com/special-offers',
    perks: ['Spa access', '18-hole course', 'Suite upgrade from €35'],
  },
  {
    id: 'offer_rosemount_midweek',
    title: 'Midweek Stay & Explore',
    venue: 'Rosemount B&B',
    savings: '€15',
    daysLeft: 110,
    hoursLeft: 3,
    type: 'Room Package',
    description: 'Stay two nights midweek with homemade breakfast each morning and a complimentary walking tour map of Dundalk\'s murals and historic sites.',
    terms: 'Valid Sunday–Thursday, minimum 2 nights, direct bookings only.',
    perks: ['Homemade scones', 'Late checkout', 'Local mural map'],
  },
  {
    id: 'offer_spiritstore_gig_bundle',
    title: 'Gig Night Bundle – Ticket + Pint',
    venue: 'The Spirit Store',
    savings: '€6',
    daysLeft: 51,
    hoursLeft: 3,
    type: 'Ticket Bundle',
    description: 'Buy any ticketed gig through the app and get your first pint or house wine free before 9pm.',
    terms: 'Valid on selected concerts only. One drink per ticket. Over 18s with valid ID.',
    redeemUrl: 'https://spiritstore.ie/tickets',
    perks: ['Waterfront stage', 'Local acts', 'Drink included'],
  },
];

export default function OffersPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const townName = slug.charAt(0).toUpperCase() + slug.slice(1);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative overflow-hidden bg-linear-to-r from-primary via-primary/90 to-secondary text-primary-foreground">
        <div className="absolute inset-0 opacity-30 bg-[radial-gradient(ellipse_at_center,var(--tw-gradient-stops))] from-white/30 via-white/10 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 relative z-10">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div className="space-y-3 animate-fade-in-up">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-background/20 text-sm font-semibold">
                <Icon name="SparklesIcon" size={16} /> Limited time luxury picks
              </div>
              <h1 className="font-headline font-bold text-4xl md:text-5xl drop-shadow-sm flex items-center gap-3">
                <Icon name="GiftIcon" size={36} /> Offers in {townName}
              </h1>
              <p className="text-lg opacity-90 max-w-2xl">
                Handcrafted deals across stays, gigs, and dining. Book fast—availability shifts hourly.
              </p>
            </div>
            <div className="flex flex-col gap-3 animate-fade-in-up" style={{ animationDelay: '120ms' }}>
              <div className="bg-background/15 backdrop-blur-md border border-white/30 rounded-2xl px-4 py-3 shadow-2xl flex items-center gap-3">
                <Icon name="ClockIcon" size={20} />
                <div>
                  <p className="text-sm font-semibold">Live countdown</p>
                  <p className="text-sm opacity-80">{deals.length} active offers</p>
                </div>
              </div>
              <button className="px-5 py-3 rounded-xl bg-background text-foreground font-semibold shadow-2xl hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-2">
                <Icon name="ArrowPathIcon" size={18} /> Refresh availability
              </button>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
            <div className="bg-background/15 backdrop-blur-md border border-white/25 rounded-xl px-4 py-3 flex items-center gap-3 shadow-lg animate-fade-in-up" style={{ animationDelay: '80ms' }}>
              <Icon name="TrophyIcon" size={18} />
              <div>
                <p className="font-semibold">Up to €30 off</p>
                <p className="opacity-80">Stacked perks + member saves</p>
              </div>
            </div>
            <div className="bg-background/15 backdrop-blur-md border border-white/25 rounded-xl px-4 py-3 flex items-center gap-3 shadow-lg animate-fade-in-up" style={{ animationDelay: '140ms' }}>
              <Icon name="MapPinIcon" size={18} />
              <div>
                <p className="font-semibold">Waterfront to mountains</p>
                <p className="opacity-80">Cocktails, suites, trails</p>
              </div>
            </div>
            <div className="bg-background/15 backdrop-blur-md border border-white/25 rounded-xl px-4 py-3 flex items-center gap-3 shadow-lg animate-fade-in-up" style={{ animationDelay: '200ms' }}>
              <Icon name="ShieldCheckIcon" size={18} />
              <div>
                <p className="font-semibold">Verified partners</p>
                <p className="opacity-80">Premium hosts & venues</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Deals List */}
      <section className="py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <p className="text-text-secondary animate-fade-in-up">Showing {deals.length} curated offers</p>
            <div className="flex items-center gap-3 animate-fade-in-up" style={{ animationDelay: '100ms' }}>
              <button className="px-4 py-2 rounded-xl bg-muted font-semibold hover:-translate-y-0.5 transition-default flex items-center gap-2">
                <Icon name="AdjustmentsHorizontalIcon" size={16} /> Filters
              </button>
              <select className="px-3 py-2 rounded-xl bg-background border border-border shadow-sm text-sm">
                <option>Sort: Best value</option>
                <option>Expiring first</option>
                <option>Savings high</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {deals.map((deal, idx) => (
              <div
                key={deal.id}
                className="relative overflow-hidden rounded-2xl bg-muted/70 border border-border/60 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 backdrop-blur-md animate-fade-in-up"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <div className="absolute inset-0 bg-linear-to-br from-primary/8 via-transparent to-accent/8 opacity-80" />
                <div className="p-7 relative z-10 space-y-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-success/95 text-success-foreground text-xs font-bold shadow-md">
                      <Icon name="TagIcon" size={14} /> Save {deal.savings}
                    </span>
                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/90 text-primary-foreground text-xs font-bold shadow-md">
                      <Icon name="ClockIcon" size={14} /> {deal.daysLeft}d {deal.hoursLeft}h left
                    </span>
                  </div>

                  <div>
                    <p className="text-xs uppercase tracking-[0.18em] text-text-secondary flex items-center gap-2">
                      <Icon name="SparklesIcon" size={14} /> {deal.type}
                    </p>
                    <h3 className="font-headline font-bold text-2xl text-foreground mt-1">{deal.title}</h3>
                    <div className="flex items-center gap-2 mt-2 text-text-secondary">
                      <Icon name="MapPinIcon" size={16} />
                      <span className="font-medium">{deal.venue}</span>
                    </div>
                  </div>

                  <p className="text-base text-foreground leading-relaxed">{deal.description}</p>
                  <p className="text-sm text-text-secondary italic">{deal.terms}</p>

                  <div className="flex flex-wrap gap-2">
                    {deal.perks?.map((perk) => (
                      <span key={perk} className="px-3 py-1 rounded-full bg-background text-foreground border border-border text-xs font-semibold flex items-center gap-1">
                        <Icon name="SparklesIcon" size={12} className="text-primary" />
                        {perk}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-bold">
                      <Icon name="GiftIcon" size={14} /> Offer live
                    </span>
                    <div className="flex items-center gap-2">
                      <button className="px-4 py-2 rounded-xl bg-muted text-foreground font-semibold hover:-translate-y-0.5 transition-default flex items-center gap-2">
                        <Icon name="HeartIcon" size={16} /> Save
                      </button>
                      {deal.redeemUrl ? (
                        <Link
                          href={deal.redeemUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-5 py-2 rounded-xl bg-primary text-primary-foreground font-semibold shadow-lg hover:shadow-2xl hover:-translate-y-0.5 transition-all duration-300 inline-flex items-center gap-2"
                        >
                          Redeem
                          <Icon name="ArrowTopRightOnSquareIcon" size={18} />
                        </Link>
                      ) : (
                        <button className="px-5 py-2 rounded-xl bg-primary text-primary-foreground font-semibold shadow-lg hover:shadow-2xl hover:-translate-y-0.5 transition-all duration-300 inline-flex items-center gap-2">
                          Book
                          <Icon name="ArrowRightIcon" size={18} />
                        </button>
                      )}
                    </div>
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
