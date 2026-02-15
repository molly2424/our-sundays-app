'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

const pastEvents = [
  {
    id: 1,
    title: 'Winter Solstice Gathering',
    date: 'December 21, 2024',
    type: 'Wellness',
    location: 'Seven Sisters',
    description: 'We celebrated the longest night with candles, hot chocolate, and stories by the sea.',
    images: ['/placeholder-event.jpg'],
    attendees: 24,
  },
  {
    id: 2,
    title: 'Christmas Market Crawl',
    date: 'December 14, 2024',
    type: 'Social',
    location: 'Brighton Lanes',
    description: 'Mulled wine, handmade gifts, and festive cheer with our Sunday crew.',
    images: ['/placeholder-event.jpg'],
    attendees: 18,
  },
  {
    id: 3,
    title: 'Wreath Making Workshop',
    date: 'December 7, 2024',
    type: 'Creative',
    location: 'The Greenhouse',
    description: 'We got crafty with foraged foliage and made beautiful wreaths for our doors.',
    images: ['/placeholder-event.jpg'],
    attendees: 12,
  },
  {
    id: 4,
    title: 'Autumn Foraging Walk',
    date: 'November 16, 2024',
    type: 'Wellness',
    location: 'South Downs',
    description: 'Learning about wild edibles and filling our baskets with nature\'s treasures.',
    images: ['/placeholder-event.jpg'],
    attendees: 15,
  },
  {
    id: 5,
    title: 'Bonfire Night Picnic',
    date: 'November 5, 2024',
    type: 'Social',
    location: 'Hove Lawns',
    description: 'Sparklers, toffee apples, and fireworks with our favourite people.',
    images: ['/placeholder-event.jpg'],
    attendees: 32,
  },
  {
    id: 6,
    title: 'Life Drawing Class',
    date: 'October 26, 2024',
    type: 'Creative',
    location: 'Phoenix Art Space',
    description: 'An evening of charcoal, wine, and discovering our inner artists.',
    images: ['/placeholder-event.jpg'],
    attendees: 10,
  },
];

const typeColors: Record<string, string> = {
  Wellness: 'bg-[#7BA38F]',
  Social: 'bg-[#D4A574]',
  Creative: 'bg-[#C45C26]',
};

const filters = ['All', 'Wellness', 'Social', 'Creative'];

export default function OurDaysPage() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredEvents = activeFilter === 'All'
    ? pastEvents
    : pastEvents.filter(event => event.type === activeFilter);

  return (
    <div className="px-6 pb-16">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h1
          className="text-5xl md:text-6xl text-[#3D2E2A] mb-4"
          style={{ fontFamily: 'var(--font-playfair)' }}
        >
          Our Days
        </h1>
        <p
          className="text-lg text-[#8B5A3C] max-w-xl mx-auto"
          style={{ fontFamily: 'var(--font-quicksand)' }}
        >
          A look back at the memories we've made together
        </p>
      </motion.div>

      {/* Filter Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex justify-center gap-2 mb-12"
      >
        {filters.map(filter => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`px-5 py-2 rounded-full text-sm transition-all ${
              activeFilter === filter
                ? 'bg-[#C45C26] text-white'
                : 'bg-white text-[#3D2E2A] hover:bg-[#D4A574]/20'
            }`}
            style={{ fontFamily: 'var(--font-quicksand)', fontWeight: 500 }}
          >
            {filter}
          </button>
        ))}
      </motion.div>

      {/* Events Grid */}
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
              className="group cursor-pointer"
            >
              <div className="bg-white rounded-3xl overflow-hidden shadow-lg shadow-[#3D2E2A]/5 hover:shadow-xl transition-all">
                {/* Image Placeholder */}
                <div className="aspect-[4/3] bg-gradient-to-br from-[#D4A574]/30 to-[#C45C26]/20 relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <span className="text-6xl opacity-30">📸</span>
                      <p
                        className="text-[#8B5A3C]/50 text-sm mt-2"
                        style={{ fontFamily: 'var(--font-quicksand)' }}
                      >
                        Photos coming soon
                      </p>
                    </div>
                  </div>
                  {/* Event Type Badge */}
                  <div className="absolute top-4 left-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs text-white ${typeColors[event.type]}`}
                      style={{ fontFamily: 'var(--font-quicksand)' }}
                    >
                      {event.type}
                    </span>
                  </div>
                  {/* Attendees */}
                  <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1">
                    <span
                      className="text-xs text-[#3D2E2A]"
                      style={{ fontFamily: 'var(--font-quicksand)' }}
                    >
                      {event.attendees} attended
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <p
                    className="text-sm text-[#C45C26] mb-1"
                    style={{ fontFamily: 'var(--font-quicksand)' }}
                  >
                    {event.date}
                  </p>
                  <h3
                    className="text-xl text-[#3D2E2A] group-hover:text-[#C45C26] transition-colors mb-2"
                    style={{ fontFamily: 'var(--font-playfair)' }}
                  >
                    {event.title}
                  </h3>
                  <p
                    className="text-sm text-[#8B5A3C] mb-2"
                    style={{ fontFamily: 'var(--font-quicksand)' }}
                  >
                    {event.location}
                  </p>
                  <p
                    className="text-sm text-[#3D2E2A]/70 line-clamp-2"
                    style={{ fontFamily: 'var(--font-quicksand)' }}
                  >
                    {event.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto mt-20"
      >
        <div className="bg-gradient-to-r from-[#C45C26] to-[#D4A574] rounded-3xl p-8 md:p-12 text-center">
          <h3
            className="text-2xl md:text-3xl text-white mb-8"
            style={{ fontFamily: 'var(--font-playfair)' }}
          >
            Our Story So Far
          </h3>
          <div className="grid grid-cols-3 gap-8">
            <div>
              <p
                className="text-4xl md:text-5xl text-white font-bold mb-2"
                style={{ fontFamily: 'var(--font-playfair)' }}
              >
                50+
              </p>
              <p
                className="text-white/80 text-sm"
                style={{ fontFamily: 'var(--font-quicksand)' }}
              >
                Events hosted
              </p>
            </div>
            <div>
              <p
                className="text-4xl md:text-5xl text-white font-bold mb-2"
                style={{ fontFamily: 'var(--font-playfair)' }}
              >
                200+
              </p>
              <p
                className="text-white/80 text-sm"
                style={{ fontFamily: 'var(--font-quicksand)' }}
              >
                Women connected
              </p>
            </div>
            <div>
              <p
                className="text-4xl md:text-5xl text-white font-bold mb-2"
                style={{ fontFamily: 'var(--font-playfair)' }}
              >
                1000+
              </p>
              <p
                className="text-white/80 text-sm"
                style={{ fontFamily: 'var(--font-quicksand)' }}
              >
                Memories made
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
