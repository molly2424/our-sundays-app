'use client';

import { motion } from 'framer-motion';
import { DM_Serif_Display, Nunito_Sans } from 'next/font/google';

const dmSerif = DM_Serif_Display({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-dm-serif',
});

const nunitoSans = Nunito_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-nunito-sans',
});

const events = [
  { id: 1, day: '18', month: 'JAN', title: 'Morning Yoga Flow', time: '9:00am' },
  { id: 2, day: '25', month: 'JAN', title: 'Pottery & Prosecco', time: '2:00pm' },
  { id: 3, day: '01', month: 'FEB', title: 'Coastal Walk', time: '10:30am' },
  { id: 4, day: '08', month: 'FEB', title: 'Supper Club', time: '7:00pm' },
];

const features = [
  { title: 'Connect', description: "Find your people in Brighton's warmest community." },
  { title: 'Create', description: 'Explore new hobbies, skills, and creative outlets together.' },
  { title: 'Celebrate', description: "Mark life's moments with women who truly see you." },
];

export default function BohoV4Page() {
  const titleText = 'OUR SUNDAYS';

  return (
    <div className={`${dmSerif.variable} ${nunitoSans.variable} min-h-screen bg-[#FFFBF7] text-[#2D2420]`}>
      {/* Hero Section with Arch Frame */}
      <section className="relative h-[85vh] min-h-[600px] overflow-hidden">
        {/* Video container */}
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

          {/* Warm overlay */}
          <div className="absolute inset-0 bg-[#C75D3A]/10" />
        </motion.div>

        {/* Arch frame overlay */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Top corners */}
          <div className="absolute top-0 left-0 w-1/3 h-1/3 bg-[#FFFBF7]" style={{ clipPath: 'polygon(0 0, 100% 0, 0 100%)' }} />
          <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-[#FFFBF7]" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%)' }} />

          {/* Side frames */}
          <div className="absolute top-0 left-0 w-8 md:w-16 h-full bg-[#FFFBF7]" />
          <div className="absolute top-0 right-0 w-8 md:w-16 h-full bg-[#FFFBF7]" />

          {/* Bottom with arch cutout */}
          <svg
            className="absolute bottom-0 w-full h-32 md:h-48"
            viewBox="0 0 100 20"
            preserveAspectRatio="none"
          >
            <path
              d="M0,0 L0,20 L100,20 L100,0 L65,0 Q50,15 35,0 Z"
              fill="#FFFBF7"
            />
          </svg>

          {/* Terracotta arch border */}
          <div
            className="absolute inset-8 md:inset-16 border-4 border-[#C75D3A]/30 pointer-events-none"
            style={{ borderRadius: '200px 200px 0 0' }}
          />
        </div>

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
            className="h-32 md:h-48 lg:h-56 w-auto drop-shadow-xl"
          />
        </motion.div>
      </section>

      {/* Text Reveal Section */}
      <section className="px-6 py-20 md:py-32 overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap justify-center gap-x-4 md:gap-x-8">
            {titleText.split('').map((letter, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="text-6xl md:text-8xl lg:text-9xl text-[#C75D3A]"
                style={{ fontFamily: 'var(--font-dm-serif)' }}
              >
                {letter === ' ' ? '\u00A0' : letter}
              </motion.span>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8 }}
            className="text-center text-lg md:text-xl text-[#5C4033] mt-8 max-w-2xl mx-auto"
            style={{ fontFamily: 'var(--font-nunito-sans)' }}
          >
            A community for women in Brighton & Hove who want more from their Sundays.
          </motion.p>
        </div>
      </section>

      {/* Features - Bento Grid with Arches */}
      <section className="px-6 py-16 md:py-24">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="group relative"
              >
                {/* Arch-topped card */}
                <div
                  className="relative p-8 pt-16 bg-[#E8C4A8]/30 hover:bg-[#E8C4A8]/50 transition-colors duration-300 overflow-hidden"
                  style={{ borderRadius: '100px 100px 24px 24px' }}
                >
                  {/* Terracotta accent dot */}
                  <div className="absolute top-8 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#C75D3A]" />

                  <h3
                    className="text-3xl md:text-4xl text-[#2D2420] mb-4 text-center"
                    style={{ fontFamily: 'var(--font-dm-serif)' }}
                  >
                    {feature.title}
                  </h3>
                  <p
                    className="text-[#5C4033] text-center leading-relaxed"
                    style={{ fontFamily: 'var(--font-nunito-sans)' }}
                  >
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Decorative Dots Divider */}
      <div className="flex justify-center gap-3 py-8">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="w-2 h-2 rounded-full bg-[#C75D3A]"
          />
        ))}
      </div>

      {/* Events Section */}
      <section className="px-6 py-16 md:py-24">
        <div className="max-w-5xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl text-center mb-16 text-[#2D2420]"
            style={{ fontFamily: 'var(--font-dm-serif)' }}
          >
            Upcoming
          </motion.h2>

          <div className="space-y-4">
            {events.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="flex items-center gap-6 md:gap-10 p-4 md:p-6 rounded-2xl hover:bg-[#E8C4A8]/20 transition-colors">
                  {/* Date block */}
                  <div className="flex-shrink-0 text-center w-16 md:w-20">
                    <span
                      className="block text-4xl md:text-5xl text-[#C75D3A]"
                      style={{ fontFamily: 'var(--font-dm-serif)' }}
                    >
                      {event.day}
                    </span>
                    <span
                      className="text-xs tracking-[0.2em] text-[#5C4033] uppercase"
                      style={{ fontFamily: 'var(--font-nunito-sans)', fontWeight: 600 }}
                    >
                      {event.month}
                    </span>
                  </div>

                  {/* Divider */}
                  <div className="w-px h-12 bg-[#C75D3A]/30" />

                  {/* Event info */}
                  <div className="flex-1">
                    <h3
                      className="text-xl md:text-2xl text-[#2D2420] group-hover:text-[#C75D3A] transition-colors"
                      style={{ fontFamily: 'var(--font-dm-serif)' }}
                    >
                      {event.title}
                    </h3>
                    <p
                      className="text-sm text-[#5C4033]/70 mt-1"
                      style={{ fontFamily: 'var(--font-nunito-sans)' }}
                    >
                      {event.time}
                    </p>
                  </div>

                  {/* Terracotta underline on hover */}
                  <div className="hidden md:block w-24 h-0.5 bg-[#C75D3A] scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial with Arch Background */}
      <section className="px-6 py-24 md:py-32 relative overflow-hidden">
        {/* Large arch background */}
        <div
          className="absolute left-1/2 -translate-x-1/2 bottom-0 w-[150%] max-w-4xl aspect-[2/1] bg-[#E8C4A8]/30"
          style={{ borderRadius: '1000px 1000px 0 0' }}
        />

        <div className="max-w-3xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p
              className="text-2xl md:text-4xl text-[#2D2420] leading-relaxed mb-8"
              style={{ fontFamily: 'var(--font-dm-serif)' }}
            >
              "Finding Our Sundays was like finding a piece of myself I didn't know was missing."
            </p>
            <span
              className="text-sm tracking-[0.2em] text-[#C75D3A] uppercase"
              style={{ fontFamily: 'var(--font-nunito-sans)', fontWeight: 600 }}
            >
              — Lucy T, Member since 2024
            </span>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-24 md:py-32">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2
              className="text-5xl md:text-7xl text-[#2D2420]"
              style={{ fontFamily: 'var(--font-dm-serif)' }}
            >
              Join Us
            </h2>
            <p
              className="text-lg text-[#5C4033] max-w-xl mx-auto"
              style={{ fontFamily: 'var(--font-nunito-sans)' }}
            >
              Follow along on Instagram for event updates, community stories, and a glimpse into our Sundays.
            </p>

            <motion.a
              href="https://www.instagram.com/oursun_days/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-3 px-12 py-5 bg-[#C75D3A] text-white rounded-full text-lg tracking-wide hover:bg-[#5C4033] transition-colors shadow-lg shadow-[#C75D3A]/20"
              style={{ fontFamily: 'var(--font-nunito-sans)', fontWeight: 500 }}
            >
              <span>@oursun_days</span>
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-8 border-t border-[#E8C4A8]">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-[#5C4033]" style={{ fontFamily: 'var(--font-nunito-sans)' }}>
            © 2025 Our Sundays · Brighton & Hove
          </p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-[#C75D3A]" />
            <p className="text-sm text-[#5C4033]" style={{ fontFamily: 'var(--font-nunito-sans)' }}>
              Sundays are for community
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
