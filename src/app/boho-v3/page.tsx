'use client';

import { motion } from 'framer-motion';
import { Bodoni_Moda, Work_Sans } from 'next/font/google';

const bodoni = Bodoni_Moda({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-bodoni',
  style: ['normal', 'italic'],
});

const workSans = Work_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-work-sans',
});

const events = [
  { id: 1, title: 'New Moon Gathering', date: 'Jan 29', phase: '🌑', time: '7pm' },
  { id: 2, title: 'Forest Bathing Walk', date: 'Feb 5', phase: '🌒', time: '10am' },
  { id: 3, title: 'Candlelit Yoga', date: 'Feb 12', phase: '🌓', time: '6:30pm' },
  { id: 4, title: 'Full Moon Circle', date: 'Feb 12', phase: '🌕', time: '8pm' },
];

const features = [
  {
    title: 'Gather',
    description: 'In the quiet hours, we find each other. A community that blooms in shared stillness.',
  },
  {
    title: 'Ground',
    description: 'Roots run deep when women come together. Find your footing among kindred spirits.',
  },
  {
    title: 'Grow',
    description: 'Like night-blooming flowers, we unfurl in spaces that feel safe and sacred.',
  },
];

export default function BohoV3Page() {
  return (
    <div className={`${bodoni.variable} ${workSans.variable} min-h-screen bg-[#1A1A18] text-[#F5F1EB] relative overflow-hidden`}>
      {/* Floating botanical elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <motion.svg
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.1 }}
          transition={{ duration: 2 }}
          className="absolute top-20 -left-20 w-96 h-96 text-[#A3B18A]"
          viewBox="0 0 200 200"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.5"
        >
          <path d="M100,10 Q120,50 100,100 Q80,150 100,190" />
          <path d="M100,50 Q130,60 150,40" />
          <path d="M100,80 Q70,90 50,70" />
          <path d="M100,120 Q140,130 160,110" />
          <ellipse cx="100" cy="100" rx="30" ry="60" />
        </motion.svg>

        <motion.svg
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.08 }}
          transition={{ duration: 2, delay: 0.5 }}
          className="absolute bottom-40 -right-10 w-80 h-80 text-[#D4A373]"
          viewBox="0 0 200 200"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.5"
        >
          <circle cx="100" cy="100" r="40" />
          <circle cx="100" cy="100" r="60" />
          <circle cx="100" cy="100" r="80" />
          <path d="M100,20 L100,180" />
          <path d="M20,100 L180,100" />
        </motion.svg>
      </div>

      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[600px]">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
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

          {/* Dark moody overlay */}
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(to bottom, rgba(26, 26, 24, 0.4) 0%, rgba(26, 26, 24, 0.6) 50%, rgba(26, 26, 24, 0.95) 100%)',
            }}
          />

          {/* Gold vignette glow */}
          <div
            className="absolute inset-0"
            style={{
              background: 'radial-gradient(ellipse at center 40%, rgba(212, 163, 115, 0.15) 0%, transparent 50%)',
            }}
          />
        </motion.div>

        {/* Logo with golden glow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <div className="relative">
            {/* Glow effect */}
            <div
              className="absolute inset-0 blur-3xl opacity-40"
              style={{
                background: 'radial-gradient(circle, #D4A373 0%, transparent 70%)',
                transform: 'scale(1.5)',
              }}
            />
            <img
              src="/sundays-logo.png"
              alt="Our Sundays"
              className="h-40 md:h-56 lg:h-72 w-auto relative z-10"
              style={{ filter: 'brightness(1.1)' }}
            />
          </div>
        </motion.div>

        {/* Botanical divider line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.5, delay: 1 }}
          className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4A373]/50 to-transparent"
        />
      </section>

      {/* Who We Are - Staggered text reveal */}
      <section className="px-6 py-24 md:py-36 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <motion.p
              className="text-sm tracking-[0.4em] uppercase text-[#A3B18A] mb-8"
              style={{ fontFamily: 'var(--font-work-sans)' }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Who We Are
            </motion.p>

            <div className="space-y-2">
              {['A sanctuary for women', 'who crave connection', 'without the noise.'].map((line, index) => (
                <motion.h2
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: index * 0.15 }}
                  className="text-4xl md:text-6xl lg:text-7xl"
                  style={{
                    fontFamily: 'var(--font-bodoni)',
                    fontWeight: 400,
                    background: 'linear-gradient(135deg, #F5F1EB 0%, #D4A373 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  {line}
                </motion.h2>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="px-6 py-16 md:py-24 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 md:gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="group relative"
              >
                {/* Gold border on hover */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: 'linear-gradient(135deg, #D4A373, #BC6C5C)',
                    padding: '1px',
                    mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                    maskComposite: 'exclude',
                  }}
                />

                <div className="relative p-8 rounded-2xl bg-[#1A1A18] border border-[#F5F1EB]/10 group-hover:border-transparent transition-colors">
                  <h3
                    className="text-3xl md:text-4xl text-[#D4A373] mb-4 group-hover:text-[#F5F1EB] transition-colors"
                    style={{ fontFamily: 'var(--font-bodoni)', fontStyle: 'italic' }}
                  >
                    {feature.title}
                  </h3>
                  <p
                    className="text-[#F5F1EB]/70 leading-relaxed"
                    style={{ fontFamily: 'var(--font-work-sans)' }}
                  >
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="px-6 py-24 md:py-32 relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto text-center"
        >
          <p
            className="text-3xl md:text-5xl lg:text-6xl leading-relaxed"
            style={{ fontFamily: 'var(--font-bodoni)', fontStyle: 'italic', fontWeight: 400 }}
          >
            "In the garden of friendship,
            <br />
            <span className="text-[#A3B18A]">the most beautiful blooms</span>
            <br />
            grow in the dark."
          </p>
        </motion.div>
      </section>

      {/* Events with Moon Phases */}
      <section className="px-6 py-16 md:py-24 relative z-10">
        <div className="max-w-5xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl text-center mb-16"
            style={{ fontFamily: 'var(--font-bodoni)' }}
          >
            Lunar <span className="text-[#D4A373]">Calendar</span>
          </motion.h2>

          <div className="space-y-4">
            {events.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="flex items-center gap-6 p-6 rounded-xl border border-[#F5F1EB]/10 hover:border-[#D4A373]/50 hover:bg-[#F5F1EB]/5 transition-all duration-300">
                  {/* Moon phase */}
                  <span className="text-4xl">{event.phase}</span>

                  {/* Event details */}
                  <div className="flex-1">
                    <h3
                      className="text-2xl text-[#F5F1EB] group-hover:text-[#D4A373] transition-colors"
                      style={{ fontFamily: 'var(--font-bodoni)' }}
                    >
                      {event.title}
                    </h3>
                    <p
                      className="text-sm text-[#F5F1EB]/50 mt-1"
                      style={{ fontFamily: 'var(--font-work-sans)' }}
                    >
                      {event.date} · {event.time}
                    </p>
                  </div>

                  {/* Arrow */}
                  <svg
                    className="w-6 h-6 text-[#F5F1EB]/30 group-hover:text-[#D4A373] group-hover:translate-x-2 transition-all"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-24 md:py-32 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2
              className="text-4xl md:text-6xl mb-6"
              style={{ fontFamily: 'var(--font-bodoni)' }}
            >
              Step into the garden
            </h2>
            <p
              className="text-lg text-[#F5F1EB]/60 mb-10 max-w-xl mx-auto"
              style={{ fontFamily: 'var(--font-work-sans)' }}
            >
              Follow us on Instagram for moonlit moments, event whispers, and invitations to gather.
            </p>

            <motion.a
              href="https://www.instagram.com/oursun_days/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-3 px-10 py-4 rounded-full text-lg tracking-wide transition-all duration-300 relative overflow-hidden group"
              style={{
                fontFamily: 'var(--font-work-sans)',
                fontWeight: 500,
                background: 'linear-gradient(135deg, #D4A373, #BC6C5C)',
              }}
            >
              {/* Shimmer effect */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)',
                  animation: 'shimmer 2s infinite',
                }}
              />
              <span className="relative text-[#1A1A18]">Follow @oursun_days</span>
              <svg className="w-5 h-5 relative text-[#1A1A18]" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* Botanical divider */}
      <div className="relative h-24">
        <svg viewBox="0 0 100 20" className="w-full h-full" preserveAspectRatio="none">
          <path
            d="M0,10 Q25,0 50,10 T100,10"
            fill="none"
            stroke="#D4A373"
            strokeWidth="0.2"
            opacity="0.3"
          />
        </svg>
      </div>

      {/* Footer */}
      <footer className="px-6 py-8 border-t border-[#F5F1EB]/10 relative z-10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-[#F5F1EB]/40" style={{ fontFamily: 'var(--font-work-sans)' }}>
            © 2025 Our Sundays · Brighton & Hove
          </p>
          <p className="text-sm text-[#A3B18A]/60" style={{ fontFamily: 'var(--font-bodoni)', fontStyle: 'italic' }}>
            Bloom where you're planted
          </p>
        </div>
      </footer>

      {/* Shimmer animation */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}} />
    </div>
  );
}
