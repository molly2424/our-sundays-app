'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import Link from 'next/link';
import { useRef } from 'react';

/**
 * V6: SUNSET DUNES
 * Aesthetic: Warm terracotta meets ocean mist. Organic flowing shapes.
 * Typography: Playfair Display (elegant serif) + DM Sans (clean body)
 * Palette: Terracotta, sand, sage, ocean blue, coral sunset
 * Vibe: Moroccan beach resort at golden hour
 */

const events = [
  { id: 1, title: 'Movie Night: The Housemaid', date: 'Jan 8', time: '8:30pm', tag: 'Social' },
  { id: 2, title: 'Murmuration Walk', date: 'Jan 11', time: '3:20pm', tag: 'Outdoors' },
  { id: 3, title: 'Yoga & Hot Chocolate', date: 'Jan 18', time: '12pm', tag: 'Wellness' },
  { id: 4, title: 'Sunset Yoga', date: 'Jan 25', time: '3:30pm', tag: 'Wellness' },
];

export default function SunsetDunesHomePage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <div className="bg-[#FDF6F0] overflow-hidden">
      {/* Organic blob background decorations */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] rounded-full bg-gradient-to-br from-[#E8C4A0]/30 to-[#D4A574]/20 blur-3xl" />
        <div className="absolute bottom-[-30%] left-[-20%] w-[900px] h-[900px] rounded-full bg-gradient-to-tr from-[#A8C5B5]/20 to-[#7BA695]/10 blur-3xl" />
        <div className="absolute top-[40%] left-[60%] w-[400px] h-[400px] rounded-full bg-gradient-to-bl from-[#E8B4A0]/20 to-transparent blur-2xl" />
      </div>

      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <motion.div style={{ y: heroY, opacity: heroOpacity }} className="absolute inset-0">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
            style={{ objectPosition: 'center 75%' }}
            src="/hero-video.mov"
          />
          {/* Warm gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#C4956A]/40 via-[#E8B89D]/30 to-[#FDF6F0]" />
        </motion.div>

        <div className="relative z-10 text-center px-6 pt-20">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            {/* Decorative arch */}
            <svg className="w-32 h-16 mx-auto mb-6 text-[#C4956A]/60" viewBox="0 0 120 60" fill="none">
              <path d="M10 55 Q60 5 110 55" stroke="currentColor" strokeWidth="2" fill="none" />
            </svg>

            <h1
              className="text-[#5D4E3C] text-6xl md:text-8xl lg:text-9xl tracking-tight"
              style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
            >
              Our Sundays
            </h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="text-[#8B7355] text-lg md:text-xl mt-6 tracking-wide"
              style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}
            >
              A women's community for connection & adventure
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="text-[#A8C5B5] text-sm mt-4 tracking-[0.4em] uppercase"
              style={{ fontFamily: 'DM Sans, sans-serif' }}
            >
              Brighton & Hove
            </motion.p>
          </motion.div>

          {/* Scroll indicator - wave */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="absolute bottom-16 left-1/2 -translate-x-1/2"
          >
            <motion.svg
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
              className="w-12 h-6 text-[#A8C5B5]"
              viewBox="0 0 48 24"
              fill="none"
            >
              <path d="M0 12 Q12 0 24 12 Q36 24 48 12" stroke="currentColor" strokeWidth="2" />
            </motion.svg>
          </motion.div>
        </div>
      </section>

      {/* About - Flowing Layout */}
      <section className="relative py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              {/* Decorative terracotta shape */}
              <div className="relative">
                <div className="absolute -top-8 -left-8 w-32 h-32 rounded-full border-2 border-[#D4A574]/30" />
                <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-[#E8C4A0]/40 rounded-full blur-xl" />
                <div className="relative bg-[#C4956A]/10 rounded-[60px] p-12">
                  <h2
                    className="text-[#5D4E3C] text-4xl md:text-5xl leading-tight"
                    style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
                  >
                    Where comfort zones
                    <span className="block text-[#A8C5B5] italic"> dissolve</span>
                  </h2>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-6"
            >
              <p
                className="text-[#7A6B5A] text-lg leading-relaxed"
                style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}
              >
                We gather women who crave something more—meaningful connections,
                new experiences, and the courage to try. From sunrise yoga to
                sunset walks, movie nights to weekend retreats.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-3 text-[#C4956A] hover:text-[#5D4E3C] transition-colors group"
                style={{ fontFamily: 'DM Sans, sans-serif' }}
              >
                <span className="tracking-wide">Learn our story</span>
                <svg className="w-5 h-5 group-hover:translate-x-2 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Quote - Terracotta Arch */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#C4956A] via-[#D4A574] to-[#E8B89D]" />

        {/* Arch cutout effect */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px]">
          <div className="absolute inset-0 bg-[#FDF6F0] rounded-b-full" style={{ clipPath: 'ellipse(50% 100% at 50% 0%)' }} />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 pt-48 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <p
              className="text-white text-3xl md:text-5xl leading-relaxed"
              style={{ fontFamily: 'Playfair Display, Georgia, serif', fontStyle: 'italic' }}
            >
              "Life begins at the end of your comfort zone"
            </p>
            <div className="mt-12 flex justify-center gap-2">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="w-2 h-2 rounded-full bg-white/40" />
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Events - Organic Cards */}
      <section className="py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <span
              className="text-[#A8C5B5] text-sm tracking-[0.3em] uppercase"
              style={{ fontFamily: 'DM Sans, sans-serif' }}
            >
              Gather With Us
            </span>
            <h2
              className="text-[#5D4E3C] text-4xl md:text-6xl mt-4"
              style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
            >
              Upcoming Events
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {events.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02, y: -4 }}
                className="group"
              >
                <Link href="/events">
                  <div
                    className="relative p-8 rounded-[40px] bg-white border border-[#E8D4C4] hover:border-[#C4956A] transition-all duration-500 overflow-hidden"
                    style={{ boxShadow: '0 4px 40px rgba(196, 149, 106, 0.08)' }}
                  >
                    {/* Decorative blob */}
                    <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-gradient-to-br from-[#E8C4A0]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <span
                          className="inline-block px-4 py-1 rounded-full text-xs tracking-wide bg-[#A8C5B5]/20 text-[#6B8F7A]"
                          style={{ fontFamily: 'DM Sans, sans-serif' }}
                        >
                          {event.tag}
                        </span>
                        <h3
                          className="text-[#5D4E3C] text-xl md:text-2xl mt-4 group-hover:text-[#C4956A] transition-colors"
                          style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
                        >
                          {event.title}
                        </h3>
                        <p
                          className="text-[#8B7355] mt-3"
                          style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}
                        >
                          {event.date} · {event.time}
                        </p>
                      </div>
                      <div className="w-12 h-12 rounded-full bg-[#FDF6F0] flex items-center justify-center group-hover:bg-[#C4956A] transition-colors">
                        <svg className="w-5 h-5 text-[#C4956A] group-hover:text-white transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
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
              className="inline-block px-8 py-4 rounded-full border-2 border-[#C4956A] text-[#C4956A] hover:bg-[#C4956A] hover:text-white transition-all"
              style={{ fontFamily: 'DM Sans, sans-serif', letterSpacing: '0.05em' }}
            >
              View All Events
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Retreat - Full Width with Wave */}
      <section className="relative">
        {/* Wave top */}
        <svg className="absolute top-0 left-0 w-full h-24 text-[#FDF6F0]" viewBox="0 0 1440 96" preserveAspectRatio="none">
          <path fill="currentColor" d="M0 96V0c240 48 480 72 720 72S1200 48 1440 0v96H0z" />
        </svg>

        <div className="relative pt-32 pb-48">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
            style={{ objectPosition: 'center 70%' }}
            src="/retreat-video.mov"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#5D4E3C]/80 via-[#5D4E3C]/40 to-transparent" />

          <div className="relative z-10 max-w-4xl mx-auto px-6 text-center pt-32">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span
                className="text-[#E8C4A0] text-sm tracking-[0.4em] uppercase"
                style={{ fontFamily: 'DM Sans, sans-serif' }}
              >
                Coming Soon
              </span>
              <h2
                className="text-white text-5xl md:text-7xl mt-6"
                style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
              >
                Our First Retreat
              </h2>
              <p
                className="text-white/80 text-lg md:text-xl mt-6 max-w-xl mx-auto"
                style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300 }}
              >
                A weekend of deep connection, wellness rituals, and coastal adventures
              </p>
              <Link
                href="/retreat"
                className="inline-block mt-10 px-10 py-5 bg-[#E8C4A0] text-[#5D4E3C] rounded-full hover:bg-white transition-colors"
                style={{ fontFamily: 'DM Sans, sans-serif', letterSpacing: '0.05em' }}
              >
                Discover More
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Wave bottom */}
        <svg className="absolute bottom-0 left-0 w-full h-24 text-[#FDF6F0]" viewBox="0 0 1440 96" preserveAspectRatio="none">
          <path fill="currentColor" d="M0 0v96c240-48 480-72 720-72s480 24 720 72V0H0z" />
        </svg>
      </section>

      {/* Instagram CTA */}
      <section className="py-32 px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex justify-center gap-3 mb-8">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="w-16 h-16 rounded-full bg-gradient-to-br from-[#C4956A] to-[#A8C5B5] opacity-20" />
            ))}
          </div>
          <h2
            className="text-[#5D4E3C] text-3xl md:text-4xl mb-4"
            style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
          >
            Join the Journey
          </h2>
          <a
            href="https://www.instagram.com/oursun_days/?hl=en"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#C4956A] text-xl hover:text-[#5D4E3C] transition-colors"
            style={{ fontFamily: 'Playfair Display, Georgia, serif', fontStyle: 'italic' }}
          >
            @oursun_days
          </a>
        </motion.div>
      </section>
    </div>
  );
}
