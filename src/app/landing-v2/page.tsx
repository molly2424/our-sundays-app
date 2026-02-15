'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import Link from 'next/link';
import { useRef } from 'react';

const upcomingEvents = [
  { id: 1, title: 'Murmuration Walk', date: 'Jan 11', time: '3:20pm', type: 'Walk', color: '#f4a574' },
  { id: 2, title: 'Yoga & Hot Chocolate', date: 'Jan 18', time: '12pm', type: 'Wellness', color: '#A8D4A5' },
  { id: 3, title: 'Yoga & Sunset', date: 'Jan 25', time: '3:30pm', type: 'Wellness', color: '#A8D4A5' },
  { id: 4, title: 'Pub Quiz', date: 'Feb 6', time: '7pm', type: 'Social', color: '#B8A9C9' },
];

const testimonials = [
  { quote: "I moved to Brighton knowing no one. Our Sundays changed everything.", author: "Sarah" },
  { quote: "Finally found my people. No judgment, just genuine connection.", author: "Emma" },
  { quote: "Every Sunday is now something I look forward to all week.", author: "Maya" },
];

const features = [
  { title: 'Make Friends', desc: 'Connect with like-minded women', icon: '✿' },
  { title: 'Try New Things', desc: 'Step outside your comfort zone', icon: '❋' },
  { title: 'Find Community', desc: 'Build something meaningful', icon: '✧' },
];

export default function LandingV2() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();

  const blob1Y = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const blob2Y = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const blob3Y = useTransform(scrollYProgress, [0, 1], [0, -100]);

  return (
    <div ref={containerRef} className="bg-gradient-to-b from-[#FDF6F0] via-[#fff9f5] to-[#FDF6F0] min-h-screen overflow-hidden">

      {/* HERO - Organic Flowing */}
      <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
        {/* Animated blob background */}
        <motion.div
          style={{ y: blob1Y }}
          className="absolute top-20 -left-32 w-[500px] h-[500px] opacity-40"
        >
          <div className="w-full h-full bg-gradient-to-br from-[#F5C7A9] to-[#E8A87C] rounded-full blur-3xl animate-blob" />
        </motion.div>
        <motion.div
          style={{ y: blob2Y }}
          className="absolute top-40 -right-20 w-[400px] h-[400px] opacity-30"
        >
          <div className="w-full h-full bg-gradient-to-br from-[#C9B1BD] to-[#B8A9C9] rounded-full blur-3xl animate-blob animation-delay-2000" />
        </motion.div>
        <motion.div
          style={{ y: blob3Y }}
          className="absolute -bottom-20 left-1/4 w-[600px] h-[600px] opacity-20"
        >
          <div className="w-full h-full bg-gradient-to-br from-[#E6C87A] to-[#F5C7A9] rounded-full blur-3xl animate-blob animation-delay-4000" />
        </motion.div>

        {/* Floating decorative circles */}
        <motion.div
          animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-32 right-[15%] w-16 h-16 rounded-full border-2 border-[#E8A87C]/30"
        />
        <motion.div
          animate={{ y: [0, 15, 0], rotate: [0, -5, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-40 left-[10%] w-24 h-24 rounded-full bg-[#F5C7A9]/20"
        />
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          className="absolute top-1/2 right-[8%] w-8 h-8 rounded-full bg-[#D4956A]/30"
        />

        {/* Main content */}
        <div className="relative z-10 text-center max-w-3xl mx-auto">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <img
              src="/sundays-logo.png"
              alt="Our Sundays"
              className="h-20 md:h-28 mx-auto drop-shadow-lg"
            />
          </motion.div>

          {/* Headline with organic styling */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-6xl lg:text-7xl text-[#4A3F3A] mb-6 leading-tight"
            style={{ fontFamily: 'var(--font-cormorant)', fontWeight: 400 }}
          >
            Where women
            <br />
            <span className="relative inline-block">
              <span className="relative z-10 italic text-[#D4956A]">bloom</span>
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="absolute -bottom-2 left-0 w-full h-3 bg-[#F5C7A9]/40 -rotate-1 origin-left rounded-full"
              />
            </span>
            {' '}together
          </motion.h1>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-lg md:text-xl text-[#7A6F68] mb-10 max-w-lg mx-auto leading-relaxed"
            style={{ fontFamily: 'var(--font-outfit)', fontWeight: 300 }}
          >
            A judgment-free community for women in Brighton & Hove
            to connect, explore, and grow.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              href="/events"
              className="group relative px-8 py-4 bg-gradient-to-r from-[#D4956A] to-[#E8A87C] text-white rounded-full text-sm tracking-wide overflow-hidden shadow-lg shadow-[#D4956A]/25 hover:shadow-xl hover:shadow-[#D4956A]/30 transition-shadow duration-300"
              style={{ fontFamily: 'var(--font-nunito)', fontWeight: 600 }}
            >
              <span className="relative z-10">Explore Events</span>
              <div className="absolute inset-0 bg-gradient-to-r from-[#E8A87C] to-[#D4956A] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </Link>
            <a
              href="https://www.instagram.com/oursun_days/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 text-[#7A6F68] hover:text-[#D4956A] rounded-full text-sm tracking-wide transition-colors duration-300"
              style={{ fontFamily: 'var(--font-nunito)', fontWeight: 500 }}
            >
              @oursun_days →
            </a>
          </motion.div>

          {/* Stats pills */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="flex items-center justify-center gap-4 mt-12"
          >
            {['300+ members', '50+ events', 'Est. 2024'].map((stat, i) => (
              <span
                key={i}
                className="px-4 py-2 bg-white/60 backdrop-blur-sm rounded-full text-xs text-[#7A6F68] shadow-sm"
                style={{ fontFamily: 'var(--font-nunito)' }}
              >
                {stat}
              </span>
            ))}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-6 h-10 rounded-full border-2 border-[#D4956A]/40 flex items-start justify-center p-2"
          >
            <div className="w-1.5 h-3 bg-[#D4956A]/60 rounded-full" />
          </motion.div>
        </motion.div>
      </section>

      {/* WHAT WE DO - Floating Cards */}
      <section className="relative py-24 md:py-32 px-6">
        <div className="max-w-5xl mx-auto">
          {/* Section title */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span
              className="text-sm tracking-[0.3em] uppercase text-[#D4956A]"
              style={{ fontFamily: 'var(--font-nunito)', fontWeight: 600 }}
            >
              What We Do
            </span>
            <h2
              className="text-3xl md:text-5xl text-[#4A3F3A] mt-4"
              style={{ fontFamily: 'var(--font-cormorant)' }}
            >
              Three pillars of <span className="italic">connection</span>
            </h2>
          </motion.div>

          {/* Organic feature cards */}
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="relative group"
              >
                {/* Blob background on hover */}
                <div className="absolute -inset-4 bg-gradient-to-br from-[#F5C7A9]/20 to-[#E8A87C]/10 rounded-[3rem] opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl" />

                <div className="relative bg-white/70 backdrop-blur-sm rounded-[2rem] p-8 text-center shadow-sm hover:shadow-xl transition-shadow duration-500 border border-[#F5C7A9]/20">
                  {/* Icon */}
                  <span className="text-4xl mb-4 block opacity-60">{feature.icon}</span>

                  <h3
                    className="text-xl text-[#4A3F3A] mb-3"
                    style={{ fontFamily: 'var(--font-cormorant)', fontWeight: 500 }}
                  >
                    {feature.title}
                  </h3>
                  <p
                    className="text-[#7A6F68] text-sm leading-relaxed"
                    style={{ fontFamily: 'var(--font-outfit)', fontWeight: 300 }}
                  >
                    {feature.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* EVENTS - Curved Section */}
      <section className="relative py-24 md:py-32">
        {/* Curved top edge */}
        <div className="absolute top-0 left-0 right-0 h-24 overflow-hidden">
          <svg className="absolute bottom-0 w-full" viewBox="0 0 1440 100" preserveAspectRatio="none">
            <path d="M0,100 C480,0 960,0 1440,100 L1440,100 L0,100 Z" fill="#faf1ec" />
          </svg>
        </div>

        <div className="bg-[#faf1ec] pt-16 pb-24 px-6">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12"
            >
              <div>
                <span
                  className="text-sm tracking-[0.3em] uppercase text-[#D4956A]"
                  style={{ fontFamily: 'var(--font-nunito)', fontWeight: 600 }}
                >
                  Upcoming
                </span>
                <h2
                  className="text-3xl md:text-5xl text-[#4A3F3A] mt-2"
                  style={{ fontFamily: 'var(--font-cormorant)' }}
                >
                  Join us <span className="italic">soon</span>
                </h2>
              </div>
              <Link
                href="/events"
                className="text-[#D4956A] hover:text-[#c4805a] text-sm mt-4 md:mt-0 transition-colors"
                style={{ fontFamily: 'var(--font-nunito)' }}
              >
                View all events →
              </Link>
            </motion.div>

            {/* Stacked event cards */}
            <div className="space-y-4">
              {upcomingEvents.map((event, index) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ x: 8 }}
                >
                  <Link href="/events" className="block">
                    <div className="bg-white rounded-2xl p-6 flex items-center justify-between group hover:shadow-lg transition-all duration-300 border border-transparent hover:border-[#F5C7A9]/30">
                      <div className="flex items-center gap-6">
                        {/* Date bubble */}
                        <div
                          className="w-14 h-14 rounded-full flex items-center justify-center text-white text-xs font-medium"
                          style={{ backgroundColor: event.color, fontFamily: 'var(--font-nunito)' }}
                        >
                          {event.date.split(' ')[0]}
                        </div>
                        <div>
                          <h3
                            className="text-lg text-[#4A3F3A] group-hover:text-[#D4956A] transition-colors"
                            style={{ fontFamily: 'var(--font-cormorant)', fontWeight: 500 }}
                          >
                            {event.title}
                          </h3>
                          <p className="text-sm text-[#7A6F68]">{event.time}</p>
                        </div>
                      </div>
                      <div
                        className="text-xs px-3 py-1 rounded-full"
                        style={{
                          backgroundColor: `${event.color}20`,
                          color: event.color,
                          fontFamily: 'var(--font-nunito)',
                          fontWeight: 500
                        }}
                      >
                        {event.type}
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Curved bottom edge */}
        <div className="absolute bottom-0 left-0 right-0 h-24 overflow-hidden">
          <svg className="absolute top-0 w-full" viewBox="0 0 1440 100" preserveAspectRatio="none">
            <path d="M0,0 C480,100 960,100 1440,0 L1440,0 L0,0 Z" fill="#faf1ec" />
          </svg>
        </div>
      </section>

      {/* RETREAT - Gradient Orb */}
      <section className="relative py-32 md:py-40 px-6 overflow-hidden">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Gradient orb */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative order-2 md:order-1"
            >
              <div className="aspect-square max-w-[350px] mx-auto relative">
                {/* Outer glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#F5C7A9] via-[#E8A87C] to-[#D4956A] rounded-full blur-3xl opacity-30 scale-110" />

                {/* Main orb */}
                <div className="relative w-full h-full bg-gradient-to-br from-[#F5C7A9] via-[#E8A87C] to-[#D4956A] rounded-full shadow-2xl">
                  {/* Inner highlight */}
                  <div className="absolute top-6 left-6 w-1/3 h-1/3 bg-white/30 rounded-full blur-xl" />

                  {/* Center content */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                    <span className="text-6xl" style={{ fontFamily: 'var(--font-cormorant)' }}>2025</span>
                    <span className="text-sm tracking-[0.2em] uppercase mt-2" style={{ fontFamily: 'var(--font-nunito)' }}>First Retreat</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-1 md:order-2"
            >
              <span
                className="text-sm tracking-[0.3em] uppercase text-[#D4956A]"
                style={{ fontFamily: 'var(--font-nunito)', fontWeight: 600 }}
              >
                Sussex Countryside
              </span>
              <h2
                className="text-3xl md:text-5xl text-[#4A3F3A] mt-4 mb-6"
                style={{ fontFamily: 'var(--font-cormorant)' }}
              >
                Our first <span className="italic">retreat</span>
              </h2>
              <p
                className="text-[#7A6F68] leading-relaxed mb-8"
                style={{ fontFamily: 'var(--font-outfit)', fontWeight: 300 }}
              >
                Two nights of yoga, nourishing food, deep connection, and new experiences.
                Limited to 20 women for an intimate, transformative weekend.
              </p>

              <div className="flex flex-wrap gap-3 mb-8">
                {['Yoga', 'Meditation', 'Workshops', 'All Meals'].map((item) => (
                  <span
                    key={item}
                    className="px-4 py-2 bg-[#faf1ec] rounded-full text-xs text-[#7A6F68]"
                    style={{ fontFamily: 'var(--font-nunito)' }}
                  >
                    {item}
                  </span>
                ))}
              </div>

              <Link
                href="/retreat"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-[#D4956A] to-[#E8A87C] text-white px-8 py-4 rounded-full text-sm tracking-wide shadow-lg shadow-[#D4956A]/25 hover:shadow-xl hover:shadow-[#D4956A]/30 transition-shadow duration-300"
                style={{ fontFamily: 'var(--font-nunito)', fontWeight: 600 }}
              >
                Join Waitlist
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS - Soft Bubbles */}
      <section className="py-24 md:py-32 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span
              className="text-sm tracking-[0.3em] uppercase text-[#D4956A]"
              style={{ fontFamily: 'var(--font-nunito)', fontWeight: 600 }}
            >
              Community Love
            </span>
            <h2
              className="text-3xl md:text-5xl text-[#4A3F3A] mt-4"
              style={{ fontFamily: 'var(--font-cormorant)' }}
            >
              Hear from <span className="italic">them</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="relative"
              >
                <div className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-lg transition-shadow duration-300 relative">
                  {/* Speech bubble tail */}
                  <div className="absolute -bottom-3 left-8 w-6 h-6 bg-white transform rotate-45" />

                  <p
                    className="text-[#4A3F3A] leading-relaxed mb-4 italic"
                    style={{ fontFamily: 'var(--font-cormorant)', fontSize: '1.1rem' }}
                  >
                    "{item.quote}"
                  </p>
                </div>
                <span
                  className="mt-6 ml-4 inline-block text-sm text-[#7A6F68]"
                  style={{ fontFamily: 'var(--font-nunito)' }}
                >
                  — {item.author}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA - Soft Gradient */}
      <section className="relative py-32 px-6 overflow-hidden">
        {/* Soft gradient background */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#FDF6F0] via-[#F5E6DC] to-[#F5C7A9]/30" />

        {/* Floating elements */}
        <motion.div
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 5, repeat: Infinity }}
          className="absolute top-20 left-[20%] w-20 h-20 rounded-full bg-[#E8A87C]/20"
        />
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 4, repeat: Infinity, delay: 1 }}
          className="absolute bottom-20 right-[15%] w-16 h-16 rounded-full bg-[#D4956A]/20"
        />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative z-10 text-center max-w-2xl mx-auto"
        >
          <h2
            className="text-4xl md:text-6xl text-[#4A3F3A] mb-6"
            style={{ fontFamily: 'var(--font-cormorant)' }}
          >
            Ready to <span className="italic text-[#D4956A]">bloom</span>?
          </h2>
          <p
            className="text-[#7A6F68] text-lg mb-10"
            style={{ fontFamily: 'var(--font-outfit)', fontWeight: 300 }}
          >
            Join 300+ women building genuine connections in Brighton & Hove.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://www.instagram.com/oursun_days/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-gradient-to-r from-[#D4956A] to-[#E8A87C] text-white rounded-full text-sm tracking-wide shadow-lg shadow-[#D4956A]/25 hover:shadow-xl transition-shadow duration-300"
              style={{ fontFamily: 'var(--font-nunito)', fontWeight: 600 }}
            >
              Follow @oursun_days
            </a>
            <Link
              href="/events"
              className="px-8 py-4 bg-white text-[#4A3F3A] rounded-full text-sm tracking-wide shadow-md hover:shadow-lg transition-shadow duration-300"
              style={{ fontFamily: 'var(--font-nunito)', fontWeight: 600 }}
            >
              Explore Events
            </Link>
          </div>
        </motion.div>
      </section>

      <style jsx global>{`
        @keyframes blob {
          0%, 100% { transform: scale(1) translate(0, 0); }
          25% { transform: scale(1.1) translate(20px, -20px); }
          50% { transform: scale(0.95) translate(-10px, 20px); }
          75% { transform: scale(1.05) translate(15px, 10px); }
        }
        .animate-blob {
          animation: blob 12s infinite ease-in-out;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
}
