'use client';

import { useState } from 'react';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

interface Event {
  id: string;
  title: string;
  date: string;
  time: string;
  category: string;
  venue: string;
  price: string;
  image: string;
  alt: string;
  description: string;
  ticketsAvailable: boolean;
}

interface EventCalendarSectionProps {
  onEventClick: (eventId: string) => void;
}

const EventCalendarSection = ({ onEventClick }: EventCalendarSectionProps) => {
  const [selectedMonth, setSelectedMonth] = useState<string>('december');

  const months = [
  { id: 'december', label: 'December 2024' },
  { id: 'january', label: 'January 2025' },
  { id: 'february', label: 'February 2025' }];


  const events: Event[] = [
  {
    id: '1',
    title: 'Traditional Irish Music Night',
    date: '15 Dec 2024',
    time: '20:00',
    category: 'Music',
    venue: 'Dundalk Bay Brewery',
    price: 'Free Entry',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_16c0c0c05-1764699010390.png",
    alt: 'Musicians playing traditional Irish instruments in cozy pub setting',
    description: 'Authentic Irish music session with local musicians',
    ticketsAvailable: true
  },
  {
    id: '2',
    title: 'Christmas Market',
    date: '20-24 Dec 2024',
    time: '10:00-18:00',
    category: 'Festival',
    venue: 'Market Square',
    price: 'Free Entry',
    image: "https://images.unsplash.com/photo-1613663576033-1c2a8cd895a8",
    alt: 'Festive Christmas market with decorated stalls and holiday lights',
    description: 'Annual Christmas market with local crafts and food',
    ticketsAvailable: true
  },
  {
    id: '3',
    title: 'New Year Gala Dinner',
    date: '31 Dec 2024',
    time: '19:00',
    category: 'Dining',
    venue: 'The Carrickdale Hotel',
    price: '€95/person',
    image: "https://images.unsplash.com/photo-1637404893433-3360bf766561",
    alt: 'Elegant formal dining room with round tables and festive decorations',
    description: 'Five-course gala dinner with live entertainment',
    ticketsAvailable: true
  },
  {
    id: '4',
    title: 'Heritage Walking Tour',
    date: 'Every Saturday',
    time: '14:00',
    category: 'Culture',
    venue: 'Tourist Office',
    price: '€15/person',
    image: "https://images.unsplash.com/photo-1696425239067-2d7d639bab60",
    alt: 'Historic stone buildings and cobblestone streets in town center',
    description: 'Guided tour of Dundalk\'s historic landmarks',
    ticketsAvailable: true
  }];


  return (
    <section id="experiences" className="py-16 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-headline font-bold text-4xl sm:text-5xl text-foreground mb-4">
            What's On in Dundalk
          </h2>
          <p className="text-xl text-text-secondary font-body max-w-3xl mx-auto">
            Discover upcoming festivals, concerts, cultural events, and local experiences with easy ticket booking.
          </p>
        </div>

        {/* Month Selector */}
        <div className="flex items-center justify-center gap-3 mb-12">
          {months.map((month) =>
          <button
            key={month.id}
            onClick={() => setSelectedMonth(month.id)}
            className={`px-6 py-3 rounded-lg border font-body font-semibold transition-default ${
            selectedMonth === month.id ?
            'bg-primary text-primary-foreground border-primary shadow-cta' :
            'bg-white text-foreground border-border hover:border-primary'}`
            }>

              {month.label}
            </button>
          )}
        </div>

        {/* Events Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {events.map((event) =>
          <button
            key={event.id}
            onClick={() => onEventClick(event.id)}
            className="bg-white rounded-2xl overflow-hidden border border-border hover:border-primary hover:shadow-cta transition-default text-left group">

              <div className="relative h-48 overflow-hidden">
                <AppImage
                src={event.image}
                alt={event.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-default duration-500" />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                
                <div className="absolute top-4 left-4 bg-accent text-accent-foreground px-3 py-1 rounded-full font-semibold text-sm">
                  {event.category}
                </div>

                {event.ticketsAvailable &&
              <div className="absolute top-4 right-4 flex items-center gap-2 bg-success/90 backdrop-blur-sm text-success-foreground px-3 py-1 rounded-full text-sm font-semibold">
                    <Icon name="TicketIcon" size={16} />
                    <span>Available</span>
                  </div>
              }

                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="font-headline font-bold text-xl text-white mb-1">
                    {event.title}
                  </h3>
                </div>
              </div>

              <div className="p-6">
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="flex items-center gap-2">
                    <Icon name="CalendarIcon" size={20} className="text-primary" />
                    <div>
                      <p className="text-xs text-text-secondary font-body">Date</p>
                      <p className="font-semibold text-foreground">{event.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Icon name="ClockIcon" size={20} className="text-primary" />
                    <div>
                      <p className="text-xs text-text-secondary font-body">Time</p>
                      <p className="font-semibold text-foreground">{event.time}</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 mb-4">
                  <Icon name="MapPinIcon" size={20} className="text-primary" />
                  <span className="text-text-secondary font-body">{event.venue}</span>
                </div>

                <p className="text-text-secondary font-body mb-4">
                  {event.description}
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <div>
                    <p className="text-sm text-text-secondary font-body">Price</p>
                    <p className="text-xl font-bold text-primary">{event.price}</p>
                  </div>
                  <div className="flex items-center gap-2 text-primary font-cta">
                    <span>Get Tickets</span>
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

export default EventCalendarSection;