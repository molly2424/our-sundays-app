'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, X, ChevronLeft, ChevronRight, Calendar, Users, Heart } from 'lucide-react';
import { Dialog, DialogContent } from '@/components/ui/dialog';

interface PastEvent {
  id: number;
  title: string;
  date: string;
  type: string;
  description: string;
  attendees?: number;
  images: {
    src: string;
    alt: string;
  }[];
}

// Placeholder images - in production these would be real event photos
const pastEvents: PastEvent[] = [
  {
    id: 1,
    title: 'Christmas Market Walk',
    date: 'December 2024',
    type: 'Outdoors',
    description: 'We explored the Brighton Christmas markets together, enjoyed mulled wine and festive treats!',
    attendees: 18,
    images: [
      { src: '/api/placeholder/800/600', alt: 'Christmas market lights' },
      { src: '/api/placeholder/800/600', alt: 'Group photo at the market' },
      { src: '/api/placeholder/800/600', alt: 'Mulled wine cheers' },
      { src: '/api/placeholder/800/600', alt: 'Christmas decorations' },
    ],
  },
  {
    id: 2,
    title: 'Winter Solstice Yoga',
    date: 'December 2024',
    type: 'Wellness',
    description: 'A magical candlelit yoga session to mark the longest night of the year.',
    attendees: 15,
    images: [
      { src: '/api/placeholder/800/600', alt: 'Candlelit yoga studio' },
      { src: '/api/placeholder/800/600', alt: 'Yoga poses in candlelight' },
      { src: '/api/placeholder/800/600', alt: 'Meditation circle' },
    ],
  },
  {
    id: 3,
    title: 'Pottery Workshop',
    date: 'November 2024',
    type: 'Workshop',
    description: 'Getting creative with clay at a local pottery studio. So many beautiful pieces were made!',
    attendees: 12,
    images: [
      { src: '/api/placeholder/800/600', alt: 'Hands working with clay' },
      { src: '/api/placeholder/800/600', alt: 'Pottery wheel' },
      { src: '/api/placeholder/800/600', alt: 'Finished pottery pieces' },
      { src: '/api/placeholder/800/600', alt: 'Group crafting together' },
    ],
  },
  {
    id: 4,
    title: 'Autumn Beach Walk',
    date: 'November 2024',
    type: 'Outdoors',
    description: 'Braving the autumn winds for a gorgeous sunset walk along the pebbles.',
    attendees: 22,
    images: [
      { src: '/api/placeholder/800/600', alt: 'Autumn sunset on beach' },
      { src: '/api/placeholder/800/600', alt: 'Walking along the shore' },
      { src: '/api/placeholder/800/600', alt: 'Group silhouette at sunset' },
    ],
  },
  {
    id: 5,
    title: 'Halloween Movie Night',
    date: 'October 2024',
    type: 'Social',
    description: 'Spooky movie night with costumes, snacks, and lots of screaming!',
    attendees: 16,
    images: [
      { src: '/api/placeholder/800/600', alt: 'Halloween decorations' },
      { src: '/api/placeholder/800/600', alt: 'Costume fun' },
      { src: '/api/placeholder/800/600', alt: 'Movie watching' },
    ],
  },
  {
    id: 6,
    title: 'Sunrise Yoga on the Beach',
    date: 'September 2024',
    type: 'Wellness',
    description: 'Early risers gathered for a beautiful sunrise yoga session on the beach.',
    attendees: 20,
    images: [
      { src: '/api/placeholder/800/600', alt: 'Sunrise yoga poses' },
      { src: '/api/placeholder/800/600', alt: 'Beach at sunrise' },
      { src: '/api/placeholder/800/600', alt: 'Group meditation' },
      { src: '/api/placeholder/800/600', alt: 'Yoga on pebbles' },
    ],
  },
  {
    id: 7,
    title: 'Book Club: Beach Read',
    date: 'August 2024',
    type: 'Social',
    description: 'Our summer book club met to discuss Beach Read by Emily Henry with wine and snacks.',
    attendees: 10,
    images: [
      { src: '/api/placeholder/800/600', alt: 'Books and wine' },
      { src: '/api/placeholder/800/600', alt: 'Cozy book club' },
    ],
  },
  {
    id: 8,
    title: 'Paddle Boarding Adventure',
    date: 'July 2024',
    type: 'Outdoors',
    description: 'Learning to paddleboard together - with plenty of splashes and laughs!',
    attendees: 14,
    images: [
      { src: '/api/placeholder/800/600', alt: 'Paddleboarding on the sea' },
      { src: '/api/placeholder/800/600', alt: 'Learning to balance' },
      { src: '/api/placeholder/800/600', alt: 'Group on the water' },
      { src: '/api/placeholder/800/600', alt: 'Sunset paddleboarding' },
    ],
  },
];

const typeColors: Record<string, string> = {
  Social: 'bg-[#B8A9C9]',
  Wellness: 'bg-[#A8D4A5]',
  Outdoors: 'bg-[#87CEEB]',
  Workshop: 'bg-[#E6C87A]',
};

export default function PastEventsPage() {
  const [selectedEvent, setSelectedEvent] = useState<PastEvent | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [filter, setFilter] = useState<string | null>(null);

  const filteredEvents = filter
    ? pastEvents.filter((event) => event.type === filter)
    : pastEvents;

  const nextImage = () => {
    if (selectedEvent) {
      setCurrentImageIndex((prev) =>
        prev === selectedEvent.images.length - 1 ? 0 : prev + 1
      );
    }
  };

  const prevImage = () => {
    if (selectedEvent) {
      setCurrentImageIndex((prev) =>
        prev === 0 ? selectedEvent.images.length - 1 : prev - 1
      );
    }
  };

  const openGallery = (event: PastEvent) => {
    setSelectedEvent(event);
    setCurrentImageIndex(0);
  };

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 gradient-sunset-soft opacity-50" />
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <span className="inline-flex items-center gap-2 text-[#D4956A] text-sm tracking-widest uppercase mb-4">
              <Camera className="w-4 h-4" />
              Gallery
            </span>
            <h1
              className="text-5xl md:text-6xl text-[#4A3F3A] mb-4"
              style={{ fontFamily: 'var(--font-cormorant)' }}
            >
              Past <span className="italic text-[#D4956A]">Events</span>
            </h1>
            <p className="text-[#7A6F68] max-w-2xl mx-auto">
              Relive the memories! Browse through photos from our previous events
              and see what Our Sundays is all about.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-white/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto">
            {[
              { number: '50+', label: 'Events Hosted', icon: Calendar },
              { number: '300+', label: 'Women Connected', icon: Users },
              { number: '1000+', label: 'Memories Made', icon: Heart },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <stat.icon className="w-8 h-8 text-[#D4956A] mx-auto mb-2" />
                <div
                  className="text-3xl md:text-4xl text-[#4A3F3A] mb-1"
                  style={{ fontFamily: 'var(--font-cormorant)' }}
                >
                  {stat.number}
                </div>
                <div className="text-sm text-[#7A6F68]">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Filter */}
      <section className="py-8 max-w-7xl mx-auto px-6">
        <div className="flex flex-wrap justify-center gap-3">
          <button
            onClick={() => setFilter(null)}
            className={`px-4 py-2 rounded-full text-sm transition-all ${
              filter === null
                ? 'bg-[#D4956A] text-white'
                : 'bg-[#F5EDE6] text-[#7A6F68] hover:bg-[#E8DDD4]'
            }`}
          >
            All Events
          </button>
          {Object.keys(typeColors).map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              className={`px-4 py-2 rounded-full text-sm transition-all ${
                filter === type
                  ? 'bg-[#D4956A] text-white'
                  : 'bg-[#F5EDE6] text-[#7A6F68] hover:bg-[#E8DDD4]'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-12 max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredEvents.map((event, index) => (
              <motion.div
                key={event.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => openGallery(event)}
                className="group cursor-pointer"
              >
                <div className="relative aspect-[4/3] rounded-3xl overflow-hidden mb-4">
                  {/* Placeholder gradient - replace with actual images */}
                  <div
                    className={`absolute inset-0 ${typeColors[event.type]} opacity-30`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-[#D4956A]/0 group-hover:bg-[#D4956A]/20 transition-colors flex items-center justify-center">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileHover={{ scale: 1 }}
                      className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Camera className="w-6 h-6 text-[#D4956A]" />
                    </motion.div>
                  </div>

                  {/* Image count badge */}
                  <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-white/90 text-sm text-[#4A3F3A]">
                    {event.images.length} photos
                  </div>

                  {/* Event info */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <span
                      className={`inline-block px-2 py-0.5 rounded-full text-xs text-white mb-2 ${typeColors[event.type]}`}
                    >
                      {event.type}
                    </span>
                    <h3
                      className="text-xl text-white"
                      style={{ fontFamily: 'var(--font-cormorant)' }}
                    >
                      {event.title}
                    </h3>
                  </div>
                </div>

                <div className="px-2">
                  <p className="text-sm text-[#7A6F68]">{event.date}</p>
                  {event.attendees && (
                    <p className="text-sm text-[#D4956A]">
                      {event.attendees} attendees
                    </p>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* Lightbox Gallery */}
      <Dialog open={!!selectedEvent} onOpenChange={() => setSelectedEvent(null)}>
        <DialogContent className="sm:max-w-4xl bg-[#1a1a1a] border-none p-0">
          {selectedEvent && (
            <div className="relative">
              {/* Close button */}
              <button
                onClick={() => setSelectedEvent(null)}
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5 text-white" />
              </button>

              {/* Main image */}
              <div className="relative aspect-[4/3] bg-black">
                {/* Placeholder - would be actual image */}
                <div
                  className={`absolute inset-0 ${typeColors[selectedEvent.type]} opacity-30`}
                />
                <div className="absolute inset-0 flex items-center justify-center text-white/50">
                  <Camera className="w-16 h-16" />
                </div>

                {/* Navigation arrows */}
                {selectedEvent.images.length > 1 && (
                  <>
                    <button
                      onClick={prevImage}
                      className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                    >
                      <ChevronLeft className="w-6 h-6 text-white" />
                    </button>
                    <button
                      onClick={nextImage}
                      className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                    >
                      <ChevronRight className="w-6 h-6 text-white" />
                    </button>
                  </>
                )}

                {/* Image counter */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 rounded-full bg-black/50 text-white text-sm">
                  {currentImageIndex + 1} / {selectedEvent.images.length}
                </div>
              </div>

              {/* Event info */}
              <div className="p-6 bg-[#FFFAF7]">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <span
                      className={`inline-block px-2 py-0.5 rounded-full text-xs text-white mb-2 ${typeColors[selectedEvent.type]}`}
                    >
                      {selectedEvent.type}
                    </span>
                    <h3
                      className="text-2xl text-[#4A3F3A]"
                      style={{ fontFamily: 'var(--font-cormorant)' }}
                    >
                      {selectedEvent.title}
                    </h3>
                    <p className="text-sm text-[#7A6F68] mt-1">
                      {selectedEvent.date}
                    </p>
                  </div>
                  {selectedEvent.attendees && (
                    <div className="text-right">
                      <div className="flex items-center gap-1 text-[#D4956A]">
                        <Users className="w-4 h-4" />
                        <span className="font-medium">
                          {selectedEvent.attendees}
                        </span>
                      </div>
                      <p className="text-xs text-[#7A6F68]">attendees</p>
                    </div>
                  )}
                </div>
                <p className="text-[#7A6F68]">{selectedEvent.description}</p>

                {/* Thumbnail strip */}
                {selectedEvent.images.length > 1 && (
                  <div className="flex gap-2 mt-4 overflow-x-auto pb-2">
                    {selectedEvent.images.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`flex-shrink-0 w-16 h-12 rounded-lg overflow-hidden border-2 transition-colors ${
                          index === currentImageIndex
                            ? 'border-[#D4956A]'
                            : 'border-transparent opacity-60 hover:opacity-100'
                        }`}
                      >
                        <div
                          className={`w-full h-full ${typeColors[selectedEvent.type]} opacity-40`}
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* CTA Section */}
      <section className="py-24 bg-[#F5EDE6]/50">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2
              className="text-4xl md:text-5xl text-[#4A3F3A] mb-4"
              style={{ fontFamily: 'var(--font-cormorant)' }}
            >
              Want to be in the <span className="italic text-[#D4956A]">next photos?</span>
            </h2>
            <p className="text-[#7A6F68] max-w-xl mx-auto mb-8">
              Join us at our upcoming events and become part of the Our Sundays story.
            </p>
            <motion.a
              href="/events"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 bg-[#D4956A] hover:bg-[#C48560] text-white px-8 py-4 rounded-full text-base transition-colors"
            >
              View Upcoming Events
            </motion.a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
