'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import Link from 'next/link';
import { useRef } from 'react';

/**
 * V10: GOLDEN HOUR
 * Aesthetic: Warm, golden, radiant. Magic hour by the sea.
 * Typography: Bodoni Moda (elegant high contrast) + Poppins (friendly round)
 * Palette: Honey gold, sunset coral, warm cream, dusty rose, bronze
 * Vibe: Brighton beach at sunset, golden light, warmth and joy
 */

const events = [
  { id: 1, title: 'Movie Night: The Housemaid', date: 'Jan 8', time: '8:30pm', tag: 'Social' },
  { id: 2, title: 'Murmuration Walk', date: 'Jan 11', time: '3:20pm', tag: 'Outdoors' },
  { id: 3, title: 'Yoga & Hot Chocolate', date: 'Jan 18', time: '12pm', tag: 'Wellness' },
  { id: 4, title: 'Sunset Yoga', date: 'Jan 25', time: '3:30pm', tag: 'Wellness' },
];

export default function GoldenHourHomePage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const sunScale = useTransform(scrollYProgress, [0, 1], [1, 1.5]);
  const sunY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);

  return (
    <div className="bg-[#FDF8F3] min-h-screen overflow-hidden">
      {/* Golden gradient background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-[#FFF5E6] via-[#FDF8F3] to-[#FFF0E0]" />
        {/* Sun glow */}
        <motion.div
          className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(255, 200, 120, 0.4) 0%, rgba(255, 180, 100, 0.2) 30%, transparent 70%)',
            scale: sunScale,
            y: sunY,
          }}
        />
        {/* Warm ambient orbs */}
        <div className="absolute bottom-[10%] left-[10%] w-96 h-96 rounded-full bg-[#E8B090]/20 blur-3xl" />
        <div className="absolute top-[40%] right-[5%] w-64 h-64 rounded-full bg-[#D4A080]/15 blur-2xl" />
      </div>

      {/* Hero */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center px-6">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5 }}
          >
            {/* Sun icon */}
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 1, delay: 0.2, type: 'spring' }}
              className="relative w-24 h-24 mx-auto mb-10"
            >
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#FFD080] to-[#E8A060]" />
              {/* Sun rays */}
              {[...Array(12)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{ delay: 0.5 + i * 0.05 }}
                  className="absolute top-1/2 left-1/2 w-1 h-8 bg-[#FFD080]/60 origin-bottom"
                  style={{
                    transform: `translate(-50%, -100%) rotate(${i * 30}deg) translateY(-16px)`,
                    borderRadius: '2px',
                  }}
                />
              ))}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-[#8B5E3C] text-6xl md:text-8xl lg:text-9xl"
              style={{ fontFamily: 'Bodoni Moda, Georgia, serif', fontWeight: 400 }}
            >
              Our Sundays
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="text-[#B08060] text-lg md:text-xl mt-8 max-w-xl mx-auto"
              style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 300 }}
            >
              A women's community glowing with connection, wellness & coastal adventures
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
              className="mt-10 flex items-center justify-center gap-6"
            >
              <div className="w-12 h-px bg-[#D4A080]" />
              <span
                className="text-[#D4A080] text-sm tracking-[0.4em]"
                style={{ fontFamily: 'Poppins, sans-serif' }}
              >
                BRIGHTON & HOVE
              </span>
              <div className="w-12 h-px bg-[#D4A080]" />
            </motion.div>
          </motion.div>
        </div>

        {/* Floating Video */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-[-5%] left-1/2 -translate-x-1/2 w-[90%] max-w-4xl"
        >
          <div
            className="relative rounded-[32px] overflow-hidden"
            style={{
              boxShadow: '0 20px 80px rgba(180, 120, 60, 0.25)',
            }}
          >
            {/* Golden frame */}
            <div className="absolute inset-0 rounded-[32px] border-4 border-[#E8C080]/30 pointer-events-none z-10" />
            <video
              autoPlay
              muted
              loop
              playsInline
              className="w-full aspect-[2.2/1] object-cover"
              style={{ objectPosition: 'center 75%' }}
              src="/hero-video.mov"
            />
            {/* Warm overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#D4A080]/20 to-transparent pointer-events-none" />
          </div>
        </motion.div>
      </section>

      {/* Spacer */}
      <div className="h-[25vh]" />

      {/* About - Warm Split */}
      <section className="py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="relative">
                <div
                  className="absolute -inset-4 rounded-[40px]"
                  style={{
                    background: 'linear-gradient(135deg, rgba(255, 200, 120, 0.3) 0%, rgba(232, 160, 96, 0.2) 100%)',
                  }}
                />
                <div className="relative bg-gradient-to-br from-[#FFF5E6] to-[#FFE8D0] rounded-[32px] p-12">
                  <h2
                    className="text-[#8B5E3C] text-4xl md:text-5xl leading-tight"
                    style={{ fontFamily: 'Bodoni Moda, Georgia, serif' }}
                  >
                    Where every sunset
                    <span className="block text-[#D4A080] italic">brings us together</span>
                  </h2>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <p
                className="text-[#9A7060] text-lg leading-relaxed mb-8"
                style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 300 }}
              >
                We're a community of women in Brighton & Hove who believe the best moments
                happen when we step outside our comfort zones together. From beach yoga
                to movie nights, sunset walks to weekend retreats.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-3 text-[#D4A080] hover:text-[#8B5E3C] transition-colors group"
                style={{ fontFamily: 'Poppins, sans-serif' }}
              >
                <span>Learn more about us</span>
                <svg className="w-5 h-5 group-hover:translate-x-2 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Quote - Golden Banner */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#E8A060] via-[#D4A080] to-[#C49070]" />
        {/* Sun rays pattern */}
        <div className="absolute inset-0 opacity-10">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute top-1/2 left-1/2 w-2 h-[200%] bg-white origin-center"
              style={{
                transform: `translate(-50%, -50%) rotate(${i * 9}deg)`,
              }}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative z-10 max-w-4xl mx-auto px-6 text-center"
        >
          <p
            className="text-white text-3xl md:text-5xl leading-relaxed"
            style={{ fontFamily: 'Bodoni Moda, Georgia, serif', fontStyle: 'italic' }}
          >
            "Life begins at the end of your comfort zone"
          </p>
        </motion.div>
      </section>

      {/* Events - Warm Cards */}
      <section className="py-32 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span
              className="text-[#D4A080] text-sm tracking-[0.3em] uppercase block mb-4"
              style={{ fontFamily: 'Poppins, sans-serif' }}
            >
              Join Us
            </span>
            <h2
              className="text-[#8B5E3C] text-4xl md:text-5xl"
              style={{ fontFamily: 'Bodoni Moda, Georgia, serif' }}
            >
              Upcoming Events
            </h2>
          </motion.div>

          <div className="space-y-4">
            {events.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02, x: 8 }}
              >
                <Link href="/events">
                  <div
                    className="relative p-6 md:p-8 rounded-2xl overflow-hidden group cursor-pointer"
                    style={{
                      background: 'linear-gradient(135deg, #FFF8F0 0%, #FFF0E0 100%)',
                      boxShadow: '0 4px 30px rgba(180, 120, 60, 0.1)',
                    }}
                  >
                    {/* Hover glow */}
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      style={{
                        background: 'linear-gradient(135deg, rgba(255, 200, 120, 0.2) 0%, transparent 100%)',
                      }}
                    />

                    <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                      <div className="flex items-center gap-6">
                        <div
                          className="w-14 h-14 rounded-full flex items-center justify-center"
                          style={{
                            background: 'linear-gradient(135deg, #FFD080 0%, #E8A060 100%)',
                          }}
                        >
                          <span className="text-white text-xl">
                            {event.tag === 'Social' ? '🎬' : event.tag === 'Outdoors' ? '🌅' : '🧘'}
                          </span>
                        </div>
                        <div>
                          <h3
                            className="text-[#8B5E3C] text-xl md:text-2xl group-hover:text-[#D4A080] transition-colors"
                            style={{ fontFamily: 'Bodoni Moda, Georgia, serif' }}
                          >
                            {event.title}
                          </h3>
                          <p
                            className="text-[#B08060] text-sm mt-1"
                            style={{ fontFamily: 'Poppins, sans-serif' }}
                          >
                            {event.tag}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-6 md:gap-8">
                        <span
                          className="text-[#9A7060]"
                          style={{ fontFamily: 'Poppins, sans-serif' }}
                        >
                          {event.date}
                        </span>
                        <span
                          className="text-[#9A7060]"
                          style={{ fontFamily: 'Poppins, sans-serif' }}
                        >
                          {event.time}
                        </span>
                        <svg className="w-5 h-5 text-[#D4A080] group-hover:translate-x-2 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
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
              className="inline-block px-8 py-4 rounded-full bg-gradient-to-r from-[#E8A060] to-[#D4A080] text-white hover:from-[#D4A080] hover:to-[#C49070] transition-all hover:scale-105"
              style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 500 }}
            >
              View All Events
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Retreat */}
      <section className="py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative rounded-[48px] overflow-hidden"
            style={{
              boxShadow: '0 30px 100px rgba(180, 120, 60, 0.3)',
            }}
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
            <div className="absolute inset-0 bg-gradient-to-r from-[#8B5E3C]/90 via-[#8B5E3C]/70 to-[#8B5E3C]/50" />

            <div className="relative z-10 p-12 md:p-24">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="max-w-lg"
              >
                {/* Mini sun */}
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#FFD080] to-[#E8A060] mb-8 flex items-center justify-center">
                  <div className="w-6 h-6 rounded-full bg-white/30" />
                </div>

                <span
                  className="text-[#FFD080] text-sm tracking-[0.3em] uppercase block mb-4"
                  style={{ fontFamily: 'Poppins, sans-serif' }}
                >
                  Coming Soon
                </span>
                <h2
                  className="text-white text-4xl md:text-6xl mb-6"
                  style={{ fontFamily: 'Bodoni Moda, Georgia, serif' }}
                >
                  Our First Retreat
                </h2>
                <p
                  className="text-white/80 text-lg mb-10"
                  style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 300 }}
                >
                  A weekend of golden moments, deep connection, and seaside magic.
                </p>
                <Link
                  href="/retreat"
                  className="inline-flex items-center gap-3 bg-white text-[#8B5E3C] px-8 py-4 rounded-full hover:bg-[#FFD080] transition-colors"
                  style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 500 }}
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

      {/* Values */}
      <section className="py-32 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Connect', desc: 'Build friendships that glow', icon: '☀️' },
              { title: 'Explore', desc: 'Chase new horizons together', icon: '🌊' },
              { title: 'Belong', desc: 'Find your golden circle', icon: '💫' },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-8"
              >
                <span className="text-4xl block mb-6">{item.icon}</span>
                <h3
                  className="text-[#8B5E3C] text-2xl mb-4"
                  style={{ fontFamily: 'Bodoni Moda, Georgia, serif' }}
                >
                  {item.title}
                </h3>
                <p
                  className="text-[#9A7060]"
                  style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 300 }}
                >
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram */}
      <section className="py-24 px-6 text-center">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <div className="flex justify-center mb-8">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#FFD080] to-[#E8A060] flex items-center justify-center">
              <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </div>
          </div>
          <p
            className="text-[#B08060] text-sm mb-4"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            Follow our golden moments
          </p>
          <a
            href="https://www.instagram.com/oursun_days/?hl=en"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#8B5E3C] text-2xl md:text-3xl hover:text-[#D4A080] transition-colors"
            style={{ fontFamily: 'Bodoni Moda, Georgia, serif' }}
          >
            @oursun_days
          </a>
        </motion.div>
      </section>
    </div>
  );
}
