'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Playfair_Display, Quicksand, Caveat } from 'next/font/google';
import Link from 'next/link';
import { useEffect, useState } from 'react';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-playfair',
});

const quicksand = Quicksand({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-quicksand',
});

const caveat = Caveat({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-caveat',
});

const events = [
  {
    id: 1,
    title: 'Sunrise Yoga on the Beach',
    date: 'Saturday, Jan 18',
    time: '7:00 am',
    type: 'Wellness',
    people: '4-12 people',
    cost: 'Free',
    duration: '1 hour',
    shortDesc: 'Start your weekend with mindful movement by the sea.',
    description: 'Join us for a peaceful morning yoga session on Brighton beach. All levels welcome - we\'ll guide you through gentle flows while listening to the waves. Bring your own mat or towel. We\'ll meet by the volleyball courts near the West Pier. This is a wonderful opportunity to connect with your body and nature before the beach gets busy.'
  },
  {
    id: 2,
    title: 'Beach Walk & Coffee',
    date: 'Saturday, Jan 25',
    time: '10:00 am',
    type: 'Social',
    people: '6-15 people',
    cost: 'Buy a coffee',
    duration: '1.5 hours',
    shortDesc: 'A casual stroll along the seafront followed by coffee and chat.',
    description: 'A relaxed walk along the Brighton seafront, taking in the sea air and good conversation. We\'ll walk from the Palace Pier to Hove Lawns at a gentle pace - perfect for all fitness levels. Afterwards, we\'ll grab coffee at a local café and get to know each other. This is a great way to meet new people in a low-pressure setting.'
  },
  {
    id: 3,
    title: 'Pottery Workshop',
    date: 'Saturday, Feb 1',
    time: '2:00 pm',
    type: 'Creative',
    people: '4-8 people',
    cost: '£35',
    duration: '2 hours',
    shortDesc: 'Get your hands dirty and create something beautiful.',
    description: 'Try your hand at pottery in this beginner-friendly workshop at a local studio. You\'ll learn basic hand-building techniques and create your own piece to take home (after it\'s been fired). All materials included. No experience necessary - just bring your creativity and a willingness to get a bit messy! The studio provides aprons but wear clothes you don\'t mind getting clay on.'
  },
  {
    id: 4,
    title: 'Sunset Meditation',
    date: 'Saturday, Feb 8',
    time: '5:30 pm',
    type: 'Wellness',
    people: '4-12 people',
    cost: 'Free',
    duration: '45 mins',
    shortDesc: 'Wind down with a guided meditation as the sun sets.',
    description: 'End your week with a calming guided meditation session overlooking the sea. We\'ll find a quiet spot on the beach or nearby park (weather dependent) and practice breathing exercises and mindfulness. Perfect for beginners or anyone looking to destress. Bring a blanket or cushion to sit on. We\'ll share the exact meeting point closer to the date.'
  },
];

export default function HomeWideWave() {
  const [scrolled, setScrolled] = useState(false);
  const [expandedEvent, setExpandedEvent] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={`${playfair.variable} ${quicksand.variable} ${caveat.variable} min-h-screen bg-[#FDF6EC] relative overflow-hidden`}>
      {/* Grain texture overlay */}
      <div
        className="fixed inset-0 pointer-events-none z-50 opacity-15"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Full Width Nav */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#FDF6EC]/95 backdrop-blur-md shadow-md'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <motion.a
            href="/"
            className="flex-shrink-0"
            whileHover={{ scale: 1.05 }}
          >
            <img
              src="/sundays-logo.png"
              alt="Our Sundays"
              className={`transition-all duration-300 ${scrolled ? 'h-10' : 'h-12'}`}
            />
          </motion.a>

          <div className="hidden md:flex items-center gap-6">
            {[
              { name: 'Events', href: '/events' },
              { name: 'Our Days', href: '/our-days' },
              { name: 'Retreat', href: '/retreat' },
              { name: 'About', href: '/about' },
              { name: 'Brands', href: '/brands' },
            ].map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`text-sm tracking-wide transition-colors ${
                  scrolled ? 'text-[#3D2E2A] hover:text-[#C45C26]' : 'text-white hover:text-[#D4A574]'
                }`}
                style={{ fontFamily: 'var(--font-quicksand)', fontWeight: 500 }}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <motion.a
            href="https://www.instagram.com/oursun_days/"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm transition-all ${
              scrolled
                ? 'bg-[#C45C26] text-white hover:bg-[#8B5A3C]'
                : 'bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 border border-white/30'
            }`}
            style={{ fontFamily: 'var(--font-quicksand)', fontWeight: 500 }}
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
            <span className="hidden sm:inline">@oursun_days</span>
          </motion.a>
        </div>
      </motion.nav>

      {/* Hero Section - WIDE gentle wave */}
      <section className="relative h-[70vh] min-h-[500px]">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2 }}
          className="absolute inset-0"
        >
          <video
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
            style={{ objectPosition: 'center 75%' }}
            src="/hero-video.mov"
          />

          {/* Sun ray gradient overlay */}
          <div
            className="absolute inset-0"
            style={{
              background: 'radial-gradient(ellipse at 50% 120%, rgba(212, 165, 116, 0.4) 0%, rgba(196, 92, 38, 0.2) 40%, rgba(61, 46, 42, 0.5) 100%)',
            }}
          />

          {/* Warm vignette */}
          <div
            className="absolute inset-0"
            style={{
              background: 'radial-gradient(ellipse at center, transparent 40%, rgba(61, 46, 42, 0.4) 100%)',
            }}
          />
        </motion.div>

        {/* Logo with sun rays */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <div className="relative group cursor-pointer">
            <div className="absolute inset-0 flex items-center justify-center">
              {[...Array(12)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1 bg-gradient-to-t from-[#D4A574] to-transparent opacity-0 group-hover:opacity-60"
                  style={{
                    height: '200px',
                    transformOrigin: 'bottom center',
                    transform: `rotate(${i * 30}deg) translateY(-120px)`,
                  }}
                  initial={{ scaleY: 0 }}
                  whileHover={{ scaleY: 1 }}
                  transition={{ duration: 0.5, delay: i * 0.03 }}
                />
              ))}
            </div>
            <img
              src="/sundays-logo.png"
              alt="Our Sundays"
              className="h-40 md:h-56 lg:h-72 w-auto relative z-10 drop-shadow-2xl"
            />
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 rounded-full border-2 border-[#FDF6EC]/60 flex items-start justify-center p-2"
          >
            <div className="w-1 h-2 bg-[#FDF6EC]/80 rounded-full" />
          </motion.div>
        </motion.div>

        {/* Wide gentle wave - soft rolling curves */}
        <svg
          className="absolute bottom-0 w-full h-24 md:h-40"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0,120 L0,60
               C120,80 240,40 360,50
               C480,60 600,90 720,80
               C840,70 960,40 1080,50
               C1200,60 1320,80 1440,70
               L1440,120 Z"
            fill="#FDF6EC"
          />
        </svg>
      </section>


      {/* Our Story Section */}
      <section className="px-6 py-20 md:py-32 relative">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p
              className="text-2xl md:text-3xl lg:text-4xl text-[#3D2E2A] leading-relaxed relative z-10"
              style={{ fontFamily: 'var(--font-caveat)' }}
            >
              We're building a space for you to build your confidence,
              <span className="text-[#C45C26]"> try new things</span> and find your people.
            </p>

            <div className="mt-12 flex items-center justify-center gap-3">
              <div className="h-px w-12 bg-[#D4A574]" />
              <span
                className="text-sm tracking-[0.3em] text-[#8B5A3C] uppercase"
                style={{ fontFamily: 'var(--font-quicksand)' }}
              >
                Our Sunday Promise
              </span>
              <div className="h-px w-12 bg-[#D4A574]" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Events Section */}
      <section className="px-6 py-16 md:py-24">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl text-[#3D2E2A] mb-12"
            style={{ fontFamily: 'var(--font-playfair)' }}
          >
            Upcoming Events
          </motion.h2>

          <div className="flex flex-col gap-4">
            {events.map((event, index) => {
              const bgColors = [
                'bg-[#D4A574]/20',
                'bg-[#C45C26]/10',
                'bg-[#8B5A3C]/10',
                'bg-[#D4A574]/15',
              ];
              return (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`rounded-2xl ${bgColors[index % bgColors.length]} p-4 md:p-6`}
                >
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                    <div className="w-24 h-24 md:w-32 md:h-32 rounded-xl bg-[#3D2E2A]/10 flex-shrink-0 overflow-hidden flex items-center justify-center">
                      <span className="text-3xl">
                        {event.type === 'Wellness' ? '🧘' : event.type === 'Social' ? '☕' : '🎨'}
                      </span>
                    </div>

                    <div className="flex-grow">
                      <h3
                        className="text-xl md:text-2xl text-[#3D2E2A] font-bold mb-1"
                        style={{ fontFamily: 'var(--font-playfair)' }}
                      >
                        {event.title}
                      </h3>
                      <p
                        className="text-sm md:text-base text-[#3D2E2A]/70 mb-2"
                        style={{ fontFamily: 'var(--font-quicksand)' }}
                      >
                        {event.date} at {event.time}
                      </p>
                      <p
                        className="text-sm text-[#3D2E2A]/50 flex flex-wrap gap-4"
                        style={{ fontFamily: 'var(--font-quicksand)' }}
                      >
                        <span>👥 {event.people}</span>
                        <span>💰 {event.cost}</span>
                        <span>⏱ {event.duration}</span>
                      </p>
                    </div>

                    <div className="flex flex-col items-center gap-2 sm:ml-auto flex-shrink-0">
                      <button
                        className="px-6 py-2 bg-[#FDF6EC] text-[#3D2E2A] rounded-full text-sm font-medium border border-[#3D2E2A]/20 hover:bg-white hover:border-[#C45C26] hover:text-[#C45C26] transition-all"
                        style={{ fontFamily: 'var(--font-quicksand)' }}
                      >
                        Sign Up
                      </button>
                      <button
                        onClick={() => setExpandedEvent(expandedEvent === event.id ? null : event.id)}
                        className="text-sm text-[#C45C26] hover:underline flex items-center gap-1"
                        style={{ fontFamily: 'var(--font-quicksand)' }}
                      >
                        Event Details
                        <motion.span
                          animate={{ rotate: expandedEvent === event.id ? 180 : 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          ↓
                        </motion.span>
                      </button>
                    </div>
                  </div>

                  <AnimatePresence>
                    {expandedEvent === event.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="pt-4 mt-4 border-t border-[#3D2E2A]/10">
                          <p
                            className="text-sm md:text-base text-[#3D2E2A]/70 leading-relaxed"
                            style={{ fontFamily: 'var(--font-quicksand)' }}
                          >
                            {event.description}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative px-6 py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-40">
          <svg viewBox="0 0 1440 320" className="absolute bottom-0 w-full" preserveAspectRatio="none">
            <path
              fill="#C45C26"
              d="M0,192L48,197.3C96,203,192,213,288,229.3C384,245,480,267,576,250.7C672,235,768,181,864,181.3C960,181,1056,235,1152,234.7C1248,235,1344,181,1392,154.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
            />
          </svg>
          <svg viewBox="0 0 1440 320" className="absolute bottom-0 w-full" preserveAspectRatio="none" style={{ transform: 'translateY(20px)' }}>
            <path
              fill="#D4A574"
              d="M0,288L48,272C96,256,192,224,288,213.3C384,203,480,213,576,218.7C672,224,768,224,864,213.3C960,203,1056,181,1152,181.3C1248,181,1344,203,1392,213.3L1440,224L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
            />
          </svg>
        </div>

        <div className="max-w-3xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2
              className="text-4xl md:text-6xl text-[#3D2E2A] mb-6"
              style={{ fontFamily: 'var(--font-playfair)' }}
            >
              Ready to join us?
            </h2>
            <p
              className="text-lg text-[#3D2E2A]/70 mb-10 max-w-xl mx-auto"
              style={{ fontFamily: 'var(--font-quicksand)' }}
            >
              Follow along on Instagram for event updates, behind-the-scenes moments, and daily doses of sunshine.
            </p>

            <motion.a
              href="https://www.instagram.com/oursun_days/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-3 px-10 py-4 bg-[#C45C26] text-[#FDF6EC] rounded-full text-lg tracking-wide hover:bg-[#8B5A3C] transition-colors shadow-lg shadow-[#C45C26]/30"
              style={{ fontFamily: 'var(--font-quicksand)', fontWeight: 500 }}
            >
              <span>Follow @oursun_days</span>
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </motion.a>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
