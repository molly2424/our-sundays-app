'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useState } from 'react';

/**
 * V7: TIDE POOL
 * Aesthetic: Cool oceanic tones, fluid animations, glass morphism
 * Typography: Libre Baskerville (classic) + Karla (friendly geometric)
 * Palette: Deep ocean, seafoam, pearl, coral accents, wet sand
 * Vibe: Brighton beach at dawn, tide pools and sea treasures
 */

const events = [
  { id: 1, title: 'Movie Night: The Housemaid', date: 'Jan 8', time: '8:30pm', tag: 'Social' },
  { id: 2, title: 'Murmuration Walk', date: 'Jan 11', time: '3:20pm', tag: 'Outdoors' },
  { id: 3, title: 'Yoga & Hot Chocolate', date: 'Jan 18', time: '12pm', tag: 'Wellness' },
  { id: 4, title: 'Sunset Yoga', date: 'Jan 25', time: '3:30pm', tag: 'Wellness' },
];

export default function TidePoolHomePage() {
  const [hoveredEvent, setHoveredEvent] = useState<number | null>(null);

  return (
    <div className="bg-gradient-to-b from-[#E8F4F8] via-[#F5F9FA] to-[#FDF8F5] min-h-screen overflow-hidden">
      {/* Animated ocean gradient background */}
      <div className="fixed inset-0 pointer-events-none">
        <motion.div
          animate={{
            background: [
              'radial-gradient(ellipse at 30% 20%, rgba(147, 197, 214, 0.3) 0%, transparent 50%)',
              'radial-gradient(ellipse at 70% 60%, rgba(147, 197, 214, 0.3) 0%, transparent 50%)',
              'radial-gradient(ellipse at 30% 80%, rgba(147, 197, 214, 0.3) 0%, transparent 50%)',
              'radial-gradient(ellipse at 30% 20%, rgba(147, 197, 214, 0.3) 0%, transparent 50%)',
            ],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-0"
        />
        {/* Seafoam bubbles */}
        <div className="absolute top-[10%] left-[15%] w-64 h-64 rounded-full bg-[#B8D4DC]/20 blur-3xl" />
        <div className="absolute top-[50%] right-[10%] w-48 h-48 rounded-full bg-[#E8A090]/15 blur-2xl" />
        <div className="absolute bottom-[20%] left-[30%] w-80 h-80 rounded-full bg-[#C4D4C0]/20 blur-3xl" />
      </div>

      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center px-6 pt-20">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5 }}
          >
            {/* Decorative shell pattern */}
            <div className="flex justify-center gap-4 mb-8">
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  className="w-3 h-3 rounded-full"
                  style={{
                    background: i % 2 === 0 ? '#93C5D6' : '#E8A090',
                    opacity: 0.6,
                  }}
                />
              ))}
            </div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-[#2C5A6A] text-6xl md:text-8xl lg:text-9xl"
              style={{ fontFamily: 'Libre Baskerville, Georgia, serif' }}
            >
              Our Sundays
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-[#5A8A9A] text-xl md:text-2xl mt-8 max-w-2xl mx-auto"
              style={{ fontFamily: 'Karla, sans-serif', fontWeight: 300 }}
            >
              A women's community flowing with connection,
              wellness & seaside adventures
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="mt-12 flex flex-col items-center gap-2"
            >
              <span
                className="text-[#93C5D6] text-xs tracking-[0.5em] uppercase"
                style={{ fontFamily: 'Karla, sans-serif' }}
              >
                Brighton & Hove
              </span>
              {/* Wave line */}
              <svg className="w-40 h-8 text-[#93C5D6]/50" viewBox="0 0 160 32">
                <motion.path
                  d="M0 16 Q20 8 40 16 T80 16 T120 16 T160 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 2, delay: 1.2 }}
                />
              </svg>
            </motion.div>
          </motion.div>
        </div>

        {/* Floating Video Card */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="absolute bottom-[-10%] left-1/2 -translate-x-1/2 w-[90%] max-w-4xl"
        >
          <div className="relative rounded-3xl overflow-hidden backdrop-blur-xl bg-white/40 p-3 shadow-2xl shadow-[#93C5D6]/20">
            <video
              autoPlay
              muted
              loop
              playsInline
              className="w-full aspect-[21/9] object-cover rounded-2xl"
              style={{ objectPosition: 'center 75%' }}
              src="/hero-video.mov"
            />
          </div>
        </motion.div>
      </section>

      {/* Spacer for video overlap */}
      <div className="h-[30vh]" />

      {/* About - Glass Cards */}
      <section className="py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: 'Connect', desc: 'Find your people in a warm, welcoming space', icon: '~' },
              { title: 'Explore', desc: 'Step outside your comfort zone together', icon: '>' },
              { title: 'Belong', desc: 'Be part of something meaningful', icon: '*' },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="relative group"
              >
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-white/80 to-white/40 backdrop-blur-xl border border-white/50 shadow-lg shadow-[#93C5D6]/10" />
                <div className="relative p-10">
                  <span className="text-[#E8A090] text-4xl font-light block mb-6">{item.icon}</span>
                  <h3
                    className="text-[#2C5A6A] text-2xl mb-4"
                    style={{ fontFamily: 'Libre Baskerville, Georgia, serif' }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="text-[#5A8A9A]"
                    style={{ fontFamily: 'Karla, sans-serif', fontWeight: 300 }}
                  >
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote - Coral Accent */}
      <section className="py-24 px-6">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center"
        >
          <div className="relative">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full bg-[#E8A090]/20 blur-2xl" />
            <p
              className="relative text-[#2C5A6A] text-3xl md:text-5xl leading-relaxed"
              style={{ fontFamily: 'Libre Baskerville, Georgia, serif', fontStyle: 'italic' }}
            >
              "Life begins at the end
              <span className="text-[#E8A090]"> of your comfort zone</span>"
            </p>
          </div>
        </motion.div>
      </section>

      {/* Events - Interactive List */}
      <section className="py-32 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2
              className="text-[#2C5A6A] text-4xl md:text-5xl"
              style={{ fontFamily: 'Libre Baskerville, Georgia, serif' }}
            >
              What's Next
            </h2>
          </motion.div>

          <div className="space-y-4">
            {events.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                onHoverStart={() => setHoveredEvent(event.id)}
                onHoverEnd={() => setHoveredEvent(null)}
              >
                <Link href="/events">
                  <div
                    className={`relative p-6 md:p-8 rounded-2xl transition-all duration-500 cursor-pointer ${
                      hoveredEvent === event.id
                        ? 'bg-[#2C5A6A] scale-[1.02]'
                        : 'bg-white/60 backdrop-blur-sm hover:bg-white/80'
                    }`}
                    style={{
                      boxShadow: hoveredEvent === event.id
                        ? '0 20px 60px rgba(44, 90, 106, 0.3)'
                        : '0 4px 30px rgba(147, 197, 214, 0.1)',
                    }}
                  >
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                      <div className="flex items-center gap-6">
                        <div
                          className={`w-14 h-14 rounded-full flex items-center justify-center transition-colors ${
                            hoveredEvent === event.id ? 'bg-[#E8A090]' : 'bg-[#E8F4F8]'
                          }`}
                        >
                          <span
                            className={`text-lg transition-colors ${
                              hoveredEvent === event.id ? 'text-white' : 'text-[#93C5D6]'
                            }`}
                          >
                            {event.tag === 'Social' ? '🎬' : event.tag === 'Outdoors' ? '🌊' : '🧘'}
                          </span>
                        </div>
                        <div>
                          <h3
                            className={`text-xl md:text-2xl transition-colors ${
                              hoveredEvent === event.id ? 'text-white' : 'text-[#2C5A6A]'
                            }`}
                            style={{ fontFamily: 'Libre Baskerville, Georgia, serif' }}
                          >
                            {event.title}
                          </h3>
                          <p
                            className={`text-sm mt-1 transition-colors ${
                              hoveredEvent === event.id ? 'text-white/70' : 'text-[#5A8A9A]'
                            }`}
                            style={{ fontFamily: 'Karla, sans-serif' }}
                          >
                            {event.date} · {event.time}
                          </p>
                        </div>
                      </div>
                      <motion.div
                        animate={{ x: hoveredEvent === event.id ? 8 : 0 }}
                        className={`hidden md:block transition-colors ${
                          hoveredEvent === event.id ? 'text-white' : 'text-[#93C5D6]'
                        }`}
                      >
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      </motion.div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link
              href="/events"
              className="inline-block text-[#5A8A9A] hover:text-[#2C5A6A] transition-colors"
              style={{ fontFamily: 'Karla, sans-serif', letterSpacing: '0.1em' }}
            >
              See all events →
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Retreat Banner */}
      <section className="py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative rounded-[40px] overflow-hidden"
          >
            <video
              autoPlay
              muted
              loop
              playsInline
              className="absolute inset-0 w-full h-full object-cover"
              style={{ objectPosition: 'center 70%' }}
              src="/retreat-video.mov"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#2C5A6A]/90 to-[#2C5A6A]/50" />

            <div className="relative z-10 p-12 md:p-20">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <span
                  className="text-[#E8A090] text-sm tracking-[0.4em] uppercase block mb-4"
                  style={{ fontFamily: 'Karla, sans-serif' }}
                >
                  Coming Soon
                </span>
                <h2
                  className="text-white text-4xl md:text-6xl mb-6"
                  style={{ fontFamily: 'Libre Baskerville, Georgia, serif' }}
                >
                  Our First Retreat
                </h2>
                <p
                  className="text-white/80 text-lg max-w-md mb-10"
                  style={{ fontFamily: 'Karla, sans-serif', fontWeight: 300 }}
                >
                  A weekend of deep connection, coastal walks, and wellness rituals by the sea
                </p>
                <Link
                  href="/retreat"
                  className="inline-flex items-center gap-3 bg-white text-[#2C5A6A] px-8 py-4 rounded-full hover:bg-[#E8A090] hover:text-white transition-colors"
                  style={{ fontFamily: 'Karla, sans-serif' }}
                >
                  <span>Discover More</span>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Instagram Footer */}
      <section className="py-32 px-6 text-center">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <svg className="w-24 h-12 mx-auto mb-8 text-[#93C5D6]/40" viewBox="0 0 96 48">
            <path d="M0 24 Q24 12 48 24 T96 24" fill="none" stroke="currentColor" strokeWidth="2" />
          </svg>
          <p
            className="text-[#5A8A9A] text-sm tracking-[0.2em] uppercase mb-4"
            style={{ fontFamily: 'Karla, sans-serif' }}
          >
            Follow the tide
          </p>
          <a
            href="https://www.instagram.com/oursun_days/?hl=en"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#2C5A6A] text-3xl hover:text-[#E8A090] transition-colors"
            style={{ fontFamily: 'Libre Baskerville, Georgia, serif' }}
          >
            @oursun_days
          </a>
        </motion.div>
      </section>
    </div>
  );
}
