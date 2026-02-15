'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import Link from 'next/link';
import { useRef } from 'react';

const upcomingEvents = [
  { id: 1, title: 'Murmuration Walk', date: '11.01', type: 'Walk' },
  { id: 2, title: 'Yoga & Hot Chocolate', date: '18.01', type: 'Wellness' },
  { id: 3, title: 'Yoga & Sunset', date: '25.01', type: 'Wellness' },
  { id: 4, title: 'February Pub Quiz', date: '06.02', type: 'Social' },
];

export default function LandingV4() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef });

  const heroScale = useTransform(scrollYProgress, [0, 0.3], [1, 1.1]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 0.3], [0, 100]);

  return (
    <div ref={containerRef} className="bg-[#0f0f0f] min-h-screen text-white relative">

      {/* Film grain overlay - always on */}
      <div
        className="fixed inset-0 pointer-events-none z-50 opacity-[0.04]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* HERO - Cinematic Full Screen */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background gradient */}
        <motion.div
          style={{ scale: heroScale }}
          className="absolute inset-0 bg-gradient-to-b from-[#1a1510] via-[#0f0f0f] to-[#0f0f0f]"
        />

        {/* Dramatic light rays */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 left-1/4 w-[2px] h-full bg-gradient-to-b from-[#D4956A]/40 via-[#D4956A]/10 to-transparent transform -skew-x-12" />
          <div className="absolute top-0 left-1/2 w-[1px] h-full bg-gradient-to-b from-[#F5C7A9]/30 via-transparent to-transparent" />
          <div className="absolute top-0 right-1/3 w-[2px] h-full bg-gradient-to-b from-[#E8A87C]/40 via-[#E8A87C]/10 to-transparent transform skew-x-12" />
        </div>

        {/* Letterbox bars */}
        <div className="absolute top-0 left-0 right-0 h-16 md:h-24 bg-black z-20" />
        <div className="absolute bottom-0 left-0 right-0 h-16 md:h-24 bg-black z-20" />

        {/* Main content */}
        <motion.div
          style={{ y: textY, opacity: heroOpacity }}
          className="relative z-10 text-center px-6"
        >
          {/* Small text above */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-xs tracking-[0.5em] uppercase text-[#D4956A]/80 mb-8"
            style={{ fontFamily: 'var(--font-nunito)' }}
          >
            Brighton & Hove
          </motion.p>

          {/* Main title - massive knockout style */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-[clamp(4rem,15vw,12rem)] leading-[0.8] tracking-[-0.02em] mb-8"
            style={{ fontFamily: 'var(--font-cormorant)', fontWeight: 300 }}
          >
            <span className="block text-white/90">OUR</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#D4956A] via-[#E8A87C] to-[#F5C7A9]">
              SUNDAYS
            </span>
          </motion.h1>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-lg md:text-xl text-white/50 max-w-md mx-auto tracking-wide"
            style={{ fontFamily: 'var(--font-cormorant)', fontStyle: 'italic' }}
          >
            Where women gather to find connection
          </motion.p>
        </motion.div>

        {/* Scroll prompt */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-32 md:bottom-36 left-1/2 -translate-x-1/2 z-30"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center gap-2"
          >
            <span className="text-[10px] tracking-[0.3em] uppercase text-white/30">Scroll</span>
            <div className="w-[1px] h-8 bg-gradient-to-b from-[#D4956A] to-transparent" />
          </motion.div>
        </motion.div>
      </section>

      {/* INTRO - Cinematic Text */}
      <section className="relative py-32 md:py-48 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl md:text-4xl text-white/80 leading-relaxed"
            style={{ fontFamily: 'var(--font-cormorant)', fontWeight: 300 }}
          >
            A <span className="text-[#D4956A]">judgment-free community</span> for women
            who want to make new friends, try new things, and build something meaningful
            in <span className="italic">Brighton & Hove</span>.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="mt-12 flex items-center justify-center gap-8 md:gap-16"
          >
            {[
              { num: '300+', label: 'Members' },
              { num: '50+', label: 'Events' },
              { num: '2024', label: 'Est.' },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <span className="text-3xl md:text-4xl text-[#D4956A]" style={{ fontFamily: 'var(--font-cormorant)' }}>{stat.num}</span>
                <span className="block text-[10px] tracking-[0.2em] uppercase text-white/40 mt-2">{stat.label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* WHAT WE DO - Dark Cards */}
      <section className="relative py-24 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section title */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <span className="text-[10px] tracking-[0.5em] uppercase text-[#D4956A]">What We Offer</span>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                num: '01',
                title: 'Connection',
                desc: 'Meet like-minded women. Make real friends. No awkward networking.',
              },
              {
                num: '02',
                title: 'Adventure',
                desc: 'Yoga, nature walks, movie nights, workshops. Step outside your comfort zone.',
              },
              {
                num: '03',
                title: 'Community',
                desc: 'Be part of something meaningful. Right here. Right now.',
              },
            ].map((item, index) => (
              <motion.div
                key={item.num}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="group relative"
              >
                <div className="border-t border-white/10 pt-8 group-hover:border-[#D4956A]/50 transition-colors duration-500">
                  <span className="text-[#D4956A]/50 text-sm" style={{ fontFamily: 'var(--font-nunito)' }}>{item.num}</span>
                  <h3
                    className="text-2xl md:text-3xl text-white mt-4 mb-4 group-hover:text-[#D4956A] transition-colors duration-300"
                    style={{ fontFamily: 'var(--font-cormorant)' }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-white/50 leading-relaxed" style={{ fontFamily: 'var(--font-outfit)', fontWeight: 300 }}>
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* EVENTS - Letterbox Style */}
      <section className="relative py-24">
        {/* Top letterbox */}
        <div className="h-8 bg-black" />

        <div className="bg-gradient-to-b from-[#1a1510] to-[#0f0f0f] py-16 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="flex justify-between items-end mb-12">
              <div>
                <span className="text-[10px] tracking-[0.5em] uppercase text-[#D4956A]">Coming Up</span>
                <h2
                  className="text-4xl md:text-5xl text-white mt-4"
                  style={{ fontFamily: 'var(--font-cormorant)' }}
                >
                  Events
                </h2>
              </div>
              <Link
                href="/events"
                className="text-white/50 hover:text-[#D4956A] text-sm transition-colors hidden md:block"
                style={{ fontFamily: 'var(--font-nunito)' }}
              >
                View all →
              </Link>
            </div>

            {/* Event list */}
            <div className="space-y-1">
              {upcomingEvents.map((event, index) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link href="/events" className="block group">
                    <div className="flex items-center justify-between py-6 border-b border-white/5 group-hover:border-[#D4956A]/30 transition-colors">
                      <div className="flex items-center gap-8 md:gap-16">
                        <span
                          className="text-2xl md:text-3xl text-white/30 group-hover:text-[#D4956A] transition-colors min-w-[80px]"
                          style={{ fontFamily: 'var(--font-cormorant)' }}
                        >
                          {event.date}
                        </span>
                        <h3
                          className="text-xl md:text-2xl text-white group-hover:text-[#D4956A] transition-colors"
                          style={{ fontFamily: 'var(--font-cormorant)' }}
                        >
                          {event.title}
                        </h3>
                      </div>
                      <span className="text-xs text-white/30 uppercase tracking-wider hidden md:block">{event.type}</span>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom letterbox */}
        <div className="h-8 bg-black" />
      </section>

      {/* RETREAT - Full Bleed Gradient */}
      <section className="relative min-h-screen flex items-center justify-center py-32 px-6 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a1510] via-[#D4956A]/10 to-[#0f0f0f]" />

        {/* Large background text */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
          <span
            className="text-[30vw] text-white/[0.02] whitespace-nowrap"
            style={{ fontFamily: 'var(--font-cormorant)' }}
          >
            RETREAT
          </span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative z-10 text-center max-w-3xl mx-auto"
        >
          <span className="text-[10px] tracking-[0.5em] uppercase text-[#D4956A]">2025</span>

          <h2
            className="text-5xl md:text-7xl text-white mt-6 mb-8"
            style={{ fontFamily: 'var(--font-cormorant)', fontWeight: 300 }}
          >
            Our First<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4956A] to-[#F5C7A9]">
              Retreat
            </span>
          </h2>

          <p
            className="text-xl text-white/50 mb-12 max-w-lg mx-auto leading-relaxed"
            style={{ fontFamily: 'var(--font-cormorant)', fontStyle: 'italic' }}
          >
            Two nights in the Sussex countryside. Yoga, nourishing food,
            deep connection. Limited to 20 women.
          </p>

          {/* Info pills */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {['2 Nights', '20 Women', 'All Meals', 'Daily Yoga'].map((item) => (
              <span
                key={item}
                className="px-4 py-2 border border-white/20 rounded-full text-xs text-white/60 tracking-wider"
                style={{ fontFamily: 'var(--font-nunito)' }}
              >
                {item}
              </span>
            ))}
          </div>

          <Link
            href="/retreat"
            className="inline-flex items-center gap-3 bg-white text-[#0f0f0f] px-8 py-4 rounded-none text-sm tracking-widest uppercase hover:bg-[#D4956A] hover:text-white transition-colors duration-300"
            style={{ fontFamily: 'var(--font-nunito)', fontWeight: 600 }}
          >
            Join Waitlist
          </Link>
        </motion.div>
      </section>

      {/* TESTIMONIALS - Minimal */}
      <section className="relative py-32 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="space-y-24"
          >
            {[
              { quote: "I moved to Brighton knowing no one. Our Sundays changed everything.", author: "Sarah" },
              { quote: "Finally found my people. No judgment, just genuine connection.", author: "Emma" },
              { quote: "Every Sunday is now something I look forward to all week.", author: "Maya" },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <p
                  className="text-2xl md:text-4xl text-white/80 leading-relaxed mb-6"
                  style={{ fontFamily: 'var(--font-cormorant)', fontStyle: 'italic' }}
                >
                  "{item.quote}"
                </p>
                <span className="text-xs tracking-[0.3em] uppercase text-[#D4956A]">— {item.author}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FINAL CTA - Cinematic Close */}
      <section className="relative min-h-[60vh] flex items-center justify-center px-6 overflow-hidden">
        {/* Gradient background */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f] via-[#1a1510] to-[#0f0f0f]" />

        {/* Letterbox bars */}
        <div className="absolute top-0 left-0 right-0 h-12 bg-black z-20" />
        <div className="absolute bottom-0 left-0 right-0 h-12 bg-black z-20" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative z-10 text-center"
        >
          <h2
            className="text-4xl md:text-6xl text-white mb-8"
            style={{ fontFamily: 'var(--font-cormorant)', fontWeight: 300 }}
          >
            Find Your<br />
            <span className="text-[#D4956A]">People</span>
          </h2>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/events"
              className="px-8 py-4 bg-white text-[#0f0f0f] text-sm tracking-widest uppercase hover:bg-[#D4956A] hover:text-white transition-colors duration-300"
              style={{ fontFamily: 'var(--font-nunito)', fontWeight: 600 }}
            >
              View Events
            </Link>
            <a
              href="https://www.instagram.com/oursun_days/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 border border-white/30 text-white text-sm tracking-widest uppercase hover:border-[#D4956A] hover:text-[#D4956A] transition-colors duration-300"
              style={{ fontFamily: 'var(--font-nunito)', fontWeight: 600 }}
            >
              @oursun_days
            </a>
          </div>
        </motion.div>
      </section>

      {/* Film credits style footer accent */}
      <div className="py-8 text-center">
        <span className="text-[10px] tracking-[0.5em] uppercase text-white/20">Brighton & Hove · Est. 2024</span>
      </div>
    </div>
  );
}
