'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { Cormorant_Infant, Karla } from 'next/font/google';
import { useRef } from 'react';

const cormorant = Cormorant_Infant({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-cormorant-infant',
});

const karla = Karla({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-karla',
});

const events = [
  { id: 1, title: 'Morning Swim Club', date: 'January 20', time: '7:30am', location: 'Hove Beach' },
  { id: 2, title: 'Coastal Foraging Walk', date: 'January 27', time: '11:00am', location: 'Rottingdean' },
  { id: 3, title: 'Sunset Yoga on the Pier', date: 'February 3', time: '4:30pm', location: 'Brighton Pier' },
  { id: 4, title: 'Seafood & Stories', date: 'February 10', time: '7:00pm', location: 'The Lanes' },
];

const features = [
  {
    title: 'Drift Together',
    description: 'Like waves finding shore, find women who move at your pace.',
    icon: '~',
  },
  {
    title: 'Breathe Deep',
    description: 'Salt air, sea views, and space to just be yourself.',
    icon: '○',
  },
  {
    title: 'Flow Freely',
    description: 'No schedules to keep. Just moments to share.',
    icon: '≈',
  },
];

const testimonials = [
  {
    quote: "I found my people. Women who understand that sometimes you just need to sit by the sea and talk about nothing.",
    author: "Sarah M.",
  },
  {
    quote: "Every Sunday feels like coming home to friends I never knew I had.",
    author: "Emma K.",
  },
];

export default function BohoV2Page() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const marqueeX = useTransform(scrollYProgress, [0, 1], ['0%', '-50%']);

  return (
    <div
      ref={containerRef}
      className={`${cormorant.variable} ${karla.variable} min-h-screen relative`}
      style={{
        backgroundColor: '#FAF8F5',
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23E8DDD4' fill-opacity='0.3'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
      }}
    >
      {/* Hero Section */}
      <section className="relative h-[75vh] min-h-[550px]">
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

          {/* Soft vignette fade */}
          <div
            className="absolute inset-0"
            style={{
              background: 'radial-gradient(ellipse at center, transparent 30%, rgba(250, 248, 245, 0.3) 70%, rgba(250, 248, 245, 0.8) 100%)',
            }}
          />

          {/* Bottom fade to background */}
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(to bottom, transparent 50%, #FAF8F5 100%)',
            }}
          />
        </motion.div>

        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <img
            src="/sundays-logo.png"
            alt="Our Sundays"
            className="h-36 md:h-52 lg:h-64 w-auto drop-shadow-lg"
          />
        </motion.div>
      </section>

      {/* Marquee Strip */}
      <section className="py-6 overflow-hidden border-y border-[#6B8E8D]/20 bg-[#6B8E8D]/5">
        <motion.div
          style={{ x: marqueeX }}
          className="flex whitespace-nowrap"
        >
          {[...Array(4)].map((_, i) => (
            <div key={i} className="flex items-center">
              {events.map((event) => (
                <span
                  key={`${i}-${event.id}`}
                  className="mx-8 text-lg text-[#6B8E8D]"
                  style={{ fontFamily: 'var(--font-karla)' }}
                >
                  {event.title}
                  <span className="mx-3 text-[#C9A87C]">·</span>
                  {event.date}
                  <span className="mx-3 text-[#C9A87C]">·</span>
                </span>
              ))}
            </div>
          ))}
        </motion.div>
      </section>

      {/* About Section - Asymmetric */}
      <section className="px-6 py-20 md:py-32">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-12 gap-8 items-center">
            {/* Text - Left */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="md:col-span-7"
            >
              <h2
                className="text-5xl md:text-7xl text-[#2C3E3D] leading-tight mb-8"
                style={{ fontFamily: 'var(--font-cormorant-infant)', fontWeight: 500 }}
              >
                Where the sea
                <br />
                <span className="text-[#6B8E8D]">meets sisterhood</span>
              </h2>
              <p
                className="text-lg text-[#2C3E3D]/70 leading-relaxed max-w-xl"
                style={{ fontFamily: 'var(--font-karla)' }}
              >
                We're a community of women drawn to the coast. We gather for morning swims,
                sunset walks, and everything in between. No pressure. No performance.
                Just the simple joy of being together by the sea.
              </p>
            </motion.div>

            {/* Organic blob - Right */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2 }}
              className="md:col-span-5 flex justify-center"
            >
              <div className="relative w-64 h-64 md:w-80 md:h-80">
                <div
                  className="absolute inset-0 bg-gradient-to-br from-[#6B8E8D]/30 via-[#C9A87C]/20 to-[#E8DDD4]/40"
                  style={{
                    borderRadius: '60% 40% 50% 50% / 50% 60% 40% 50%',
                    animation: 'blob 10s ease-in-out infinite',
                  }}
                />
                <div
                  className="absolute inset-4 bg-gradient-to-tr from-[#C9A87C]/20 to-[#6B8E8D]/10"
                  style={{
                    borderRadius: '50% 60% 40% 50% / 40% 50% 60% 50%',
                    animation: 'blob 12s ease-in-out infinite reverse',
                  }}
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section - Woven border cards */}
      <section className="px-6 py-16 md:py-24">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="relative group"
              >
                {/* Woven/textile border pattern */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-60 group-hover:opacity-100 transition-opacity"
                  style={{
                    background: `
                      repeating-linear-gradient(
                        0deg,
                        transparent,
                        transparent 8px,
                        #C9A87C 8px,
                        #C9A87C 10px
                      ),
                      repeating-linear-gradient(
                        90deg,
                        transparent,
                        transparent 8px,
                        #C9A87C 8px,
                        #C9A87C 10px
                      )
                    `,
                    mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                    maskComposite: 'exclude',
                    padding: '3px',
                  }}
                />

                {/* Card content */}
                <div className="relative bg-[#FAF8F5] p-8 rounded-2xl shadow-lg shadow-[#2C3E3D]/5">
                  <span
                    className="text-5xl text-[#6B8E8D] block mb-4"
                    style={{ fontFamily: 'var(--font-cormorant-infant)' }}
                  >
                    {feature.icon}
                  </span>
                  <h3
                    className="text-2xl text-[#2C3E3D] mb-3"
                    style={{ fontFamily: 'var(--font-cormorant-infant)', fontWeight: 600 }}
                  >
                    {feature.title}
                  </h3>
                  <p
                    className="text-[#2C3E3D]/70"
                    style={{ fontFamily: 'var(--font-karla)' }}
                  >
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="px-6 py-20 bg-[#6B8E8D]/5">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="space-y-16"
          >
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className={`flex ${index % 2 === 1 ? 'justify-end' : ''}`}
              >
                <div className={`max-w-2xl ${index % 2 === 1 ? 'text-right' : ''}`}>
                  <p
                    className="text-3xl md:text-4xl text-[#2C3E3D] leading-relaxed mb-4"
                    style={{ fontFamily: 'var(--font-cormorant-infant)', fontStyle: 'italic' }}
                  >
                    "{testimonial.quote}"
                  </p>
                  <span
                    className="text-sm text-[#6B8E8D] tracking-wider uppercase"
                    style={{ fontFamily: 'var(--font-karla)' }}
                  >
                    — {testimonial.author}
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Events - Horizontal Scroll */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6 mb-10">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl text-[#2C3E3D]"
            style={{ fontFamily: 'var(--font-cormorant-infant)', fontWeight: 500 }}
          >
            Upcoming Tides
          </motion.h2>
        </div>

        <div className="overflow-x-auto pb-8 scrollbar-hide">
          <div className="flex gap-6 px-6 min-w-max">
            {events.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="w-80 flex-shrink-0 group cursor-pointer"
              >
                <div
                  className="p-8 rounded-3xl bg-white border border-[#E8DDD4] hover:border-[#6B8E8D]
                    transition-all duration-300 hover:shadow-xl hover:shadow-[#6B8E8D]/10
                    relative overflow-hidden"
                  style={{
                    boxShadow: '8px 8px 0 rgba(201, 168, 124, 0.15)',
                  }}
                >
                  {/* Paper cutout effect */}
                  <div className="absolute top-0 right-0 w-16 h-16 bg-[#FAF8F5] transform rotate-45 translate-x-8 -translate-y-8" />

                  <span
                    className="text-sm text-[#6B8E8D] tracking-wider uppercase block mb-2"
                    style={{ fontFamily: 'var(--font-karla)' }}
                  >
                    {event.location}
                  </span>
                  <h3
                    className="text-2xl text-[#2C3E3D] mb-4 group-hover:text-[#6B8E8D] transition-colors"
                    style={{ fontFamily: 'var(--font-cormorant-infant)', fontWeight: 600 }}
                  >
                    {event.title}
                  </h3>
                  <div className="flex items-center gap-3 text-[#2C3E3D]/60" style={{ fontFamily: 'var(--font-karla)' }}>
                    <span>{event.date}</span>
                    <span className="w-1 h-1 rounded-full bg-[#C9A87C]" />
                    <span>{event.time}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA with wave pattern */}
      <section className="relative px-6 py-24 md:py-32 overflow-hidden">
        {/* Wave pattern background */}
        <div className="absolute inset-0 opacity-10">
          <svg viewBox="0 0 1440 320" className="absolute bottom-0 w-full" preserveAspectRatio="none">
            <path
              fill="#6B8E8D"
              d="M0,192L48,197.3C96,203,192,213,288,229.3C384,245,480,267,576,250.7C672,235,768,181,864,181.3C960,181,1056,235,1152,234.7C1248,235,1344,181,1392,154.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
            />
          </svg>
          <svg viewBox="0 0 1440 320" className="absolute bottom-0 w-full" preserveAspectRatio="none" style={{ transform: 'translateY(20px)' }}>
            <path
              fill="#C9A87C"
              d="M0,288L48,272C96,256,192,224,288,213.3C384,203,480,213,576,218.7C672,224,768,224,864,213.3C960,203,1056,181,1152,181.3C1248,181,1344,203,1392,213.3L1440,224L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
            />
          </svg>
        </div>

        <div className="max-w-3xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2
              className="text-4xl md:text-6xl text-[#2C3E3D] mb-6"
              style={{ fontFamily: 'var(--font-cormorant-infant)', fontWeight: 500 }}
            >
              Catch the next wave
            </h2>
            <p
              className="text-lg text-[#2C3E3D]/70 mb-10 max-w-xl mx-auto"
              style={{ fontFamily: 'var(--font-karla)' }}
            >
              Join our community on Instagram. We share event updates, sea-soaked stories, and plenty of golden hour moments.
            </p>

            <motion.a
              href="https://www.instagram.com/oursun_days/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-3 px-10 py-4 bg-[#6B8E8D] text-white rounded-full text-lg tracking-wide hover:bg-[#5A7A79] transition-colors shadow-lg"
              style={{ fontFamily: 'var(--font-karla)', fontWeight: 500 }}
            >
              <span>Follow along</span>
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-8 border-t border-[#E8DDD4]">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-[#6B8E8D]" style={{ fontFamily: 'var(--font-karla)' }}>
            © 2025 Our Sundays · Brighton & Hove
          </p>
          <p className="text-sm text-[#C9A87C]" style={{ fontFamily: 'var(--font-karla)' }}>
            See you by the sea
          </p>
        </div>
      </footer>

      {/* Global styles */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes blob {
          0%, 100% {
            border-radius: 60% 40% 50% 50% / 50% 60% 40% 50%;
          }
          25% {
            border-radius: 50% 60% 40% 50% / 40% 50% 60% 50%;
          }
          50% {
            border-radius: 40% 50% 60% 50% / 50% 40% 50% 60%;
          }
          75% {
            border-radius: 50% 40% 50% 60% / 60% 50% 40% 50%;
          }
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}} />
    </div>
  );
}
