'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import Link from 'next/link';
import { useRef } from 'react';

/**
 * V8: DRIFTWOOD
 * Aesthetic: Raw, organic, textural. Wabi-sabi beach aesthetics.
 * Typography: Lora (warm serif) + Space Grotesk (raw sans)
 * Palette: Weathered wood, bleached shells, sea foam, charcoal, warm cream
 * Vibe: A beach shack gallery, sun-bleached textures, collected treasures
 */

const events = [
  { id: 1, title: 'Movie Night: The Housemaid', date: 'Jan 8', time: '8:30pm', tag: 'Social' },
  { id: 2, title: 'Murmuration Walk', date: 'Jan 11', time: '3:20pm', tag: 'Outdoors' },
  { id: 3, title: 'Yoga & Hot Chocolate', date: 'Jan 18', time: '12pm', tag: 'Wellness' },
  { id: 4, title: 'Sunset Yoga', date: 'Jan 25', time: '3:30pm', tag: 'Wellness' },
];

export default function DriftwoodHomePage() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={containerRef} className="bg-[#F5F0E8] min-h-screen">
      {/* Grain texture overlay */}
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.03] z-50"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Hero - Raw & Textural */}
      <section className="relative min-h-screen flex flex-col">
        {/* Asymmetric layout */}
        <div className="flex-1 grid grid-cols-12 gap-4 p-4 md:p-8">
          {/* Left column - Typography */}
          <div className="col-span-12 md:col-span-5 flex flex-col justify-center py-20 md:py-0">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1 }}
            >
              <div className="mb-8">
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="h-px w-20 bg-[#3D3D3D] origin-left"
                />
              </div>

              <h1
                className="text-[#3D3D3D] text-5xl md:text-7xl lg:text-8xl leading-[0.9]"
                style={{ fontFamily: 'Lora, Georgia, serif' }}
              >
                <motion.span
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  className="block"
                >
                  Our
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                  className="block italic text-[#A69580]"
                >
                  Sundays
                </motion.span>
              </h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="text-[#6B6B6B] text-lg mt-10 max-w-sm leading-relaxed"
                style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 300 }}
              >
                A women's community finding beauty in connection, adventure & slow living by the sea.
              </motion.p>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="mt-10 flex items-center gap-4"
              >
                <span
                  className="text-[#A69580] text-xs tracking-[0.4em] uppercase"
                  style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                >
                  Brighton
                </span>
                <div className="w-8 h-px bg-[#A69580]" />
                <span
                  className="text-[#A69580] text-xs tracking-[0.4em] uppercase"
                  style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                >
                  Hove
                </span>
              </motion.div>
            </motion.div>
          </div>

          {/* Right column - Video */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="col-span-12 md:col-span-7 flex items-center"
          >
            <div className="relative w-full">
              {/* Offset border frame */}
              <div className="absolute -top-4 -right-4 w-full h-full border border-[#3D3D3D]/20 rounded-sm" />
              <div className="relative bg-[#3D3D3D] rounded-sm overflow-hidden">
                <video
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="w-full aspect-[4/5] md:aspect-[4/3] object-cover"
                  style={{ objectPosition: 'center 75%' }}
                  src="/hero-video.mov"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About - Raw Text Block */}
      <section className="py-32 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-12 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="col-span-12 md:col-span-8 md:col-start-3"
            >
              <p
                className="text-[#3D3D3D] text-3xl md:text-4xl lg:text-5xl leading-[1.3]"
                style={{ fontFamily: 'Lora, Georgia, serif' }}
              >
                We gather women who seek
                <span className="text-[#A69580]"> meaningful connections</span>,
                new experiences, and the courage to step{' '}
                <span className="italic">beyond the familiar.</span>
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Horizontal Divider */}
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          className="h-px bg-[#3D3D3D]/20 origin-left"
        />
      </div>

      {/* Events - Numbered List */}
      <section className="py-32 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <span
              className="text-[#A69580] text-xs tracking-[0.4em] uppercase"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              What's Coming
            </span>
          </motion.div>

          <div className="space-y-0">
            {events.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link href="/events" className="block group">
                  <div className="grid grid-cols-12 gap-4 py-8 border-t border-[#3D3D3D]/10 group-hover:border-[#3D3D3D]/30 transition-colors">
                    <div className="col-span-2 md:col-span-1">
                      <span
                        className="text-[#A69580] text-sm"
                        style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                      >
                        0{index + 1}
                      </span>
                    </div>
                    <div className="col-span-10 md:col-span-6">
                      <h3
                        className="text-[#3D3D3D] text-xl md:text-2xl group-hover:text-[#A69580] transition-colors"
                        style={{ fontFamily: 'Lora, Georgia, serif' }}
                      >
                        {event.title}
                      </h3>
                    </div>
                    <div className="col-span-6 md:col-span-2 md:col-start-8">
                      <span
                        className="text-[#6B6B6B] text-sm"
                        style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                      >
                        {event.date}
                      </span>
                    </div>
                    <div className="col-span-6 md:col-span-2 text-right">
                      <span
                        className="text-[#6B6B6B] text-sm"
                        style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                      >
                        {event.time}
                      </span>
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
            className="mt-12"
          >
            <Link
              href="/events"
              className="inline-flex items-center gap-4 text-[#3D3D3D] hover:text-[#A69580] transition-colors group"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              <span className="text-sm tracking-wide">All Events</span>
              <motion.div
                className="w-8 h-px bg-current"
                whileHover={{ width: 48 }}
              />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Quote - Stark */}
      <section className="py-32 px-4 md:px-8 bg-[#3D3D3D]">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <span className="text-[#F5F0E8]/30 text-8xl md:text-9xl block leading-none" style={{ fontFamily: 'Georgia, serif' }}>"</span>
            <p
              className="text-[#F5F0E8] text-2xl md:text-4xl -mt-12 leading-relaxed"
              style={{ fontFamily: 'Lora, Georgia, serif', fontStyle: 'italic' }}
            >
              Life begins at the end of your comfort zone
            </p>
            <span className="text-[#F5F0E8]/30 text-8xl md:text-9xl block leading-none rotate-180 mt-4" style={{ fontFamily: 'Georgia, serif' }}>"</span>
          </motion.div>
        </div>
      </section>

      {/* Retreat - Full Width */}
      <section className="relative py-48">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          style={{ objectPosition: 'center 70%' }}
          src="/retreat-video.mov"
        />
        <div className="absolute inset-0 bg-[#3D3D3D]/60" />

        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-xl"
          >
            <span
              className="text-[#F5F0E8]/60 text-xs tracking-[0.4em] uppercase block mb-6"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              Coming Soon
            </span>
            <h2
              className="text-[#F5F0E8] text-4xl md:text-6xl mb-8"
              style={{ fontFamily: 'Lora, Georgia, serif' }}
            >
              Our First
              <span className="block italic text-[#A69580]">Retreat</span>
            </h2>
            <p
              className="text-[#F5F0E8]/80 text-lg mb-10 leading-relaxed"
              style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 300 }}
            >
              A weekend of slow living, deep connection, and coastal exploration.
            </p>
            <Link
              href="/retreat"
              className="inline-flex items-center gap-4 border border-[#F5F0E8] text-[#F5F0E8] px-8 py-4 hover:bg-[#F5F0E8] hover:text-[#3D3D3D] transition-all"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              <span className="text-sm tracking-wide">Learn More</span>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Values Grid */}
      <section className="py-32 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-px bg-[#3D3D3D]/10">
            {[
              { num: '01', title: 'Connect', desc: 'Build friendships that matter' },
              { num: '02', title: 'Explore', desc: 'Try something new together' },
              { num: '03', title: 'Belong', desc: 'Find your community' },
            ].map((item, index) => (
              <motion.div
                key={item.num}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-[#F5F0E8] p-12"
              >
                <span
                  className="text-[#A69580] text-sm block mb-6"
                  style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                >
                  {item.num}
                </span>
                <h3
                  className="text-[#3D3D3D] text-2xl mb-4"
                  style={{ fontFamily: 'Lora, Georgia, serif' }}
                >
                  {item.title}
                </h3>
                <p
                  className="text-[#6B6B6B]"
                  style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 300 }}
                >
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram - Minimal */}
      <section className="py-24 px-4 md:px-8 border-t border-[#3D3D3D]/10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <span
              className="text-[#6B6B6B] text-sm block mb-2"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              Follow along
            </span>
            <a
              href="https://www.instagram.com/oursun_days/?hl=en"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#3D3D3D] text-2xl hover:text-[#A69580] transition-colors"
              style={{ fontFamily: 'Lora, Georgia, serif' }}
            >
              @oursun_days
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex gap-2"
          >
            {[...Array(5)].map((_, i) => (
              <div key={i} className="w-2 h-2 bg-[#A69580]/30 rounded-full" />
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
