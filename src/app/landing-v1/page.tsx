'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import Link from 'next/link';
import { useRef } from 'react';

const upcomingEvents = [
  { id: 1, title: 'Murmuration Walk', date: 'Jan 11', type: 'Walk', status: 'Open' },
  { id: 2, title: 'Yoga & Hot Chocolate', date: 'Jan 18', type: 'Wellness', status: 'Sold Out' },
  { id: 3, title: 'Yoga & Sunset', date: 'Jan 25', type: 'Wellness', status: 'Sold Out' },
  { id: 4, title: 'February Pub Quiz', date: 'Feb 6', type: 'Social', status: 'Open' },
];

const testimonials = [
  { quote: "I moved to Brighton knowing no one. Our Sundays changed everything.", author: "Sarah, 28" },
  { quote: "Finally found my people. No judgment, just genuine connection.", author: "Emma, 34" },
  { quote: "Every Sunday is now something I look forward to all week.", author: "Maya, 31" },
];

export default function LandingV1() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  const heroY = useTransform(scrollYProgress, [0, 0.3], [0, -100]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  return (
    <div ref={containerRef} className="bg-[#fdf8f4] min-h-screen overflow-x-hidden">

      {/* HERO - Editorial Massive Typography */}
      <section className="relative min-h-[90vh] flex items-center px-6 md:px-12 lg:px-24 overflow-hidden">
        {/* Diagonal accent line */}
        <div className="absolute top-0 right-0 w-[60%] h-full bg-gradient-to-bl from-[#F5C7A9]/30 via-transparent to-transparent -skew-x-12 origin-top-right" />

        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          className="relative z-10 max-w-[1400px] mx-auto w-full"
        >
          {/* Oversized number accent */}
          <motion.span
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 0.08, x: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="absolute -left-8 md:-left-16 top-0 text-[200px] md:text-[400px] font-serif text-[#D4956A] leading-none select-none pointer-events-none"
            style={{ fontFamily: 'var(--font-cormorant)' }}
          >
            S
          </motion.span>

          <div className="relative">
            {/* Eyebrow */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-xs tracking-[0.4em] uppercase text-[#a68b76] mb-6"
              style={{ fontFamily: 'var(--font-nunito)', fontWeight: 500 }}
            >
              Brighton & Hove Women's Community
            </motion.p>

            {/* Main headline - editorial massive */}
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-[clamp(3.5rem,12vw,9rem)] leading-[0.85] tracking-[-0.03em] text-[#4A3F3A] mb-8"
              style={{ fontFamily: 'var(--font-cormorant)', fontWeight: 400 }}
            >
              Our<br />
              <span className="italic text-[#D4956A]">Sundays</span>
            </motion.h1>

            {/* Subhead with serif elegance */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-xl md:text-2xl text-[#7A6F68] max-w-md leading-relaxed mb-10"
              style={{ fontFamily: 'var(--font-cormorant)', fontWeight: 300 }}
            >
              Where women gather to connect, explore,
              and find their people in a judgement-free space.
            </motion.p>

            {/* CTA with editorial styling */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex items-center gap-8"
            >
              <Link
                href="/events"
                className="group relative inline-flex items-center gap-3 text-sm tracking-[0.2em] uppercase text-[#4A3F3A] hover:text-[#D4956A] transition-colors duration-300"
                style={{ fontFamily: 'var(--font-nunito)', fontWeight: 600 }}
              >
                <span className="relative">
                  View Events
                  <span className="absolute -bottom-1 left-0 w-full h-[2px] bg-[#D4956A] transform scale-x-100 group-hover:scale-x-0 transition-transform duration-300 origin-right" />
                </span>
                <svg className="w-4 h-4 transform group-hover:translate-x-2 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>

              <span className="text-[#c4a48c] text-sm">300+ members</span>
            </motion.div>
          </div>
        </motion.div>

        {/* Decorative circles */}
        <div className="absolute bottom-12 right-12 md:right-24">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="w-24 h-24 md:w-32 md:h-32 rounded-full border border-[#E8A87C]/40"
          />
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="absolute top-4 left-4 w-24 h-24 md:w-32 md:h-32 rounded-full bg-[#F5C7A9]/30"
          />
        </div>
      </section>

      {/* WHAT WE DO - Asymmetric Editorial Grid */}
      <section className="px-6 md:px-12 lg:px-24 py-24 md:py-32">
        <div className="max-w-[1400px] mx-auto">
          {/* Section header with large number */}
          <div className="flex items-start gap-4 mb-16">
            <span
              className="text-6xl md:text-8xl text-[#F5C7A9] leading-none"
              style={{ fontFamily: 'var(--font-cormorant)' }}
            >
              01
            </span>
            <div>
              <h2
                className="text-3xl md:text-4xl text-[#4A3F3A]"
                style={{ fontFamily: 'var(--font-cormorant)' }}
              >
                What We Do
              </h2>
              <div className="w-24 h-[2px] bg-[#D4956A] mt-3" />
            </div>
          </div>

          {/* Asymmetric feature cards */}
          <div className="grid md:grid-cols-12 gap-6 md:gap-8">
            {/* Large feature card */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="md:col-span-7 relative group"
            >
              <div className="aspect-[4/3] bg-gradient-to-br from-[#E8A87C] to-[#D4956A] rounded-sm p-8 md:p-12 flex flex-col justify-end relative overflow-hidden">
                {/* Pattern overlay */}
                <div className="absolute inset-0 opacity-10" style={{
                  backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.1) 10px, rgba(255,255,255,0.1) 20px)`
                }} />
                <span
                  className="text-white/60 text-sm tracking-[0.3em] uppercase mb-3"
                  style={{ fontFamily: 'var(--font-nunito)' }}
                >
                  Connection
                </span>
                <h3
                  className="text-3xl md:text-4xl text-white leading-tight"
                  style={{ fontFamily: 'var(--font-cormorant)' }}
                >
                  Make New<br />Friends
                </h3>
                <p className="text-white/80 mt-4 max-w-sm text-sm leading-relaxed">
                  Connect with like-minded women in a welcoming space.
                  No awkward small talk required.
                </p>
              </div>
            </motion.div>

            {/* Stacked small cards */}
            <div className="md:col-span-5 flex flex-col gap-6 md:gap-8">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="flex-1 bg-[#faf1ec] border border-[#E8DDD4] rounded-sm p-8 group hover:border-[#D4956A] transition-colors duration-300"
              >
                <span
                  className="text-[#a68b76] text-xs tracking-[0.3em] uppercase"
                  style={{ fontFamily: 'var(--font-nunito)' }}
                >
                  Adventure
                </span>
                <h3
                  className="text-2xl text-[#4A3F3A] mt-3 group-hover:text-[#D4956A] transition-colors duration-300"
                  style={{ fontFamily: 'var(--font-cormorant)' }}
                >
                  Step Outside Your Comfort Zone
                </h3>
                <p className="text-[#7A6F68] mt-3 text-sm">
                  Yoga, walks, workshops, movie nights. Try something new.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="flex-1 bg-[#4A3F3A] rounded-sm p-8"
              >
                <span
                  className="text-[#D4956A] text-xs tracking-[0.3em] uppercase"
                  style={{ fontFamily: 'var(--font-nunito)' }}
                >
                  Belonging
                </span>
                <h3
                  className="text-2xl text-white mt-3"
                  style={{ fontFamily: 'var(--font-cormorant)' }}
                >
                  Build Real Community
                </h3>
                <p className="text-white/70 mt-3 text-sm">
                  Be part of something meaningful in Brighton & Hove.
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* EVENTS - Horizontal Scroll Editorial */}
      <section className="py-24 md:py-32 bg-[#4A3F3A]">
        <div className="px-6 md:px-12 lg:px-24 max-w-[1400px] mx-auto mb-12">
          <div className="flex items-start gap-4">
            <span
              className="text-6xl md:text-8xl text-[#D4956A]/30 leading-none"
              style={{ fontFamily: 'var(--font-cormorant)' }}
            >
              02
            </span>
            <div>
              <h2
                className="text-3xl md:text-4xl text-white"
                style={{ fontFamily: 'var(--font-cormorant)' }}
              >
                Upcoming Events
              </h2>
              <p className="text-white/60 mt-2 text-sm">Scroll to explore →</p>
            </div>
          </div>
        </div>

        {/* Horizontal scroll container */}
        <div className="overflow-x-auto pb-8 scrollbar-hide">
          <div className="flex gap-6 px-6 md:px-12 lg:px-24 min-w-max">
            {upcomingEvents.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="w-[300px] md:w-[350px] group"
              >
                <Link href="/events" className="block">
                  <div className="bg-[#fdf8f4] rounded-sm p-8 h-[280px] flex flex-col justify-between group-hover:bg-[#F5C7A9]/20 transition-colors duration-300">
                    <div>
                      <span
                        className="text-xs tracking-[0.2em] uppercase text-[#D4956A]"
                        style={{ fontFamily: 'var(--font-nunito)', fontWeight: 600 }}
                      >
                        {event.type}
                      </span>
                      <h3
                        className="text-2xl text-[#4A3F3A] mt-3 group-hover:text-[#D4956A] transition-colors duration-300"
                        style={{ fontFamily: 'var(--font-cormorant)' }}
                      >
                        {event.title}
                      </h3>
                    </div>
                    <div className="flex justify-between items-end">
                      <span className="text-[#7A6F68] text-sm">{event.date}</span>
                      <span className={`text-xs tracking-wider uppercase ${event.status === 'Sold Out' ? 'text-[#C75D5D]' : 'text-[#7A9A7A]'}`}>
                        {event.status}
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}

            {/* View all CTA card */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="w-[250px]"
            >
              <Link href="/events" className="block h-[280px] border-2 border-dashed border-white/30 rounded-sm flex items-center justify-center group hover:border-[#D4956A] transition-colors duration-300">
                <span
                  className="text-white/60 group-hover:text-[#D4956A] text-sm tracking-[0.2em] uppercase transition-colors duration-300"
                  style={{ fontFamily: 'var(--font-nunito)' }}
                >
                  View All →
                </span>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* RETREAT - Full-width Editorial CTA */}
      <section className="relative min-h-[80vh] flex items-center px-6 md:px-12 lg:px-24 py-24 overflow-hidden">
        {/* Large background text */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
          <span
            className="text-[20vw] text-[#F5C7A9]/20 whitespace-nowrap"
            style={{ fontFamily: 'var(--font-cormorant)', fontStyle: 'italic' }}
          >
            RETREAT
          </span>
        </div>

        <div className="relative z-10 max-w-[1400px] mx-auto grid md:grid-cols-2 gap-12 md:gap-24 items-center">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-start gap-4 mb-8">
              <span
                className="text-6xl md:text-8xl text-[#F5C7A9] leading-none"
                style={{ fontFamily: 'var(--font-cormorant)' }}
              >
                03
              </span>
              <div>
                <span className="text-xs tracking-[0.3em] uppercase text-[#a68b76]" style={{ fontFamily: 'var(--font-nunito)' }}>
                  Coming 2025
                </span>
                <h2
                  className="text-4xl md:text-5xl text-[#4A3F3A] mt-2"
                  style={{ fontFamily: 'var(--font-cormorant)' }}
                >
                  Our First<br />
                  <span className="italic text-[#D4956A]">Retreat</span>
                </h2>
              </div>
            </div>

            <p className="text-[#7A6F68] text-lg leading-relaxed mb-8 max-w-md" style={{ fontFamily: 'var(--font-cormorant)' }}>
              An unforgettable weekend in the Sussex countryside.
              Two nights of yoga, nourishing food, deep connection,
              and new experiences with 20 incredible women.
            </p>

            <Link
              href="/retreat"
              className="inline-flex items-center gap-3 bg-[#4A3F3A] text-white px-8 py-4 rounded-sm text-sm tracking-[0.15em] uppercase hover:bg-[#D4956A] transition-colors duration-300"
              style={{ fontFamily: 'var(--font-nunito)', fontWeight: 600 }}
            >
              Join the Waitlist
            </Link>
          </motion.div>

          {/* Right decorative element */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square bg-gradient-to-br from-[#F5C7A9] via-[#E8A87C] to-[#D4956A] rounded-full max-w-[400px] mx-auto relative">
              {/* Inner rings */}
              <div className="absolute inset-8 border-2 border-white/30 rounded-full" />
              <div className="absolute inset-16 border border-white/20 rounded-full" />

              {/* Center content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center p-8">
                <span className="text-6xl md:text-7xl" style={{ fontFamily: 'var(--font-cormorant)' }}>2</span>
                <span className="text-sm tracking-[0.2em] uppercase mt-2">nights</span>
                <div className="w-8 h-[1px] bg-white/40 my-4" />
                <span className="text-sm tracking-[0.2em] uppercase">20 women</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* TESTIMONIALS - Editorial Pull Quotes */}
      <section className="px-6 md:px-12 lg:px-24 py-24 md:py-32 bg-[#faf1ec]">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex items-start gap-4 mb-16">
            <span
              className="text-6xl md:text-8xl text-[#E8DDD4] leading-none"
              style={{ fontFamily: 'var(--font-cormorant)' }}
            >
              04
            </span>
            <div>
              <h2
                className="text-3xl md:text-4xl text-[#4A3F3A]"
                style={{ fontFamily: 'var(--font-cormorant)' }}
              >
                What They Say
              </h2>
              <div className="w-24 h-[2px] bg-[#D4956A] mt-3" />
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 md:gap-12">
            {testimonials.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="relative"
              >
                {/* Large quote mark */}
                <span
                  className="absolute -top-4 -left-2 text-[80px] text-[#F5C7A9]/50 leading-none"
                  style={{ fontFamily: 'Georgia, serif' }}
                >
                  "
                </span>
                <blockquote
                  className="relative text-xl md:text-2xl text-[#4A3F3A] leading-relaxed pl-6 border-l-2 border-[#D4956A]"
                  style={{ fontFamily: 'var(--font-cormorant)', fontStyle: 'italic' }}
                >
                  {item.quote}
                </blockquote>
                <cite
                  className="block mt-4 pl-6 text-sm text-[#7A6F68] not-italic tracking-wider"
                  style={{ fontFamily: 'var(--font-nunito)' }}
                >
                  — {item.author}
                </cite>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA - Editorial Close */}
      <section className="px-6 md:px-12 lg:px-24 py-32 md:py-40 text-center relative overflow-hidden">
        {/* Decorative lines */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-24 bg-gradient-to-b from-transparent to-[#D4956A]" />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative z-10 max-w-2xl mx-auto"
        >
          <h2
            className="text-4xl md:text-6xl text-[#4A3F3A] mb-6"
            style={{ fontFamily: 'var(--font-cormorant)' }}
          >
            Find Your<br />
            <span className="italic text-[#D4956A]">People</span>
          </h2>

          <p className="text-[#7A6F68] text-lg mb-10 max-w-md mx-auto" style={{ fontFamily: 'var(--font-cormorant)' }}>
            Join 300+ women building genuine connections in Brighton & Hove.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://www.instagram.com/oursun_days/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-[#4A3F3A] text-white px-8 py-4 rounded-sm text-sm tracking-[0.15em] uppercase hover:bg-[#D4956A] transition-colors duration-300"
              style={{ fontFamily: 'var(--font-nunito)', fontWeight: 600 }}
            >
              Follow @oursun_days
            </a>
            <Link
              href="/events"
              className="inline-flex items-center gap-3 border-2 border-[#4A3F3A] text-[#4A3F3A] px-8 py-4 rounded-sm text-sm tracking-[0.15em] uppercase hover:bg-[#4A3F3A] hover:text-white transition-all duration-300"
              style={{ fontFamily: 'var(--font-nunito)', fontWeight: 600 }}
            >
              View Events
            </Link>
          </div>
        </motion.div>

        {/* Bottom decorative element */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1px] h-24 bg-gradient-to-t from-transparent to-[#D4956A]" />
      </section>

      <style jsx global>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}
