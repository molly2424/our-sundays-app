'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

const upcomingEvents = [
  { id: 1, title: 'Murmuration Walk', date: 'Jan 11', note: 'Free!', color: '#f4a574' },
  { id: 2, title: 'Yoga & Hot Chocolate', date: 'Jan 18', note: 'Sold out!', color: '#A8D4A5' },
  { id: 3, title: 'Yoga & Sunset', date: 'Jan 25', note: '£22', color: '#B8A9C9' },
  { id: 4, title: 'Pub Quiz', date: 'Feb 6', note: '£5', color: '#E6C87A' },
];

export default function LandingV5() {
  return (
    <div className="min-h-screen relative overflow-hidden" style={{ backgroundColor: '#faf5ef' }}>

      {/* Paper texture overlay */}
      <div
        className="fixed inset-0 pointer-events-none opacity-40 z-0"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.08'/%3E%3C/svg%3E")`,
        }}
      />

      {/* HERO - Scrapbook Style */}
      <section className="relative min-h-screen flex items-center justify-center px-6 py-24">
        {/* Scattered decorative elements */}
        <div className="absolute top-20 left-[5%] w-20 h-20 bg-[#F5C7A9] rounded-full opacity-20 rotate-12" />
        <div className="absolute top-40 right-[10%] w-6 h-6 bg-[#D4956A] rotate-45" />
        <div className="absolute bottom-32 left-[15%] w-12 h-12 border-2 border-[#E8A87C]/30 rounded-full" />

        {/* Washi tape strips */}
        <div className="absolute top-32 left-[20%] w-32 h-6 bg-[#D4956A]/20 -rotate-6 rounded-sm" />
        <div className="absolute bottom-40 right-[25%] w-24 h-5 bg-[#B8A9C9]/30 rotate-3 rounded-sm" />

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          {/* Logo as stamp */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: -3 }}
            transition={{ duration: 0.6 }}
            className="inline-block mb-8"
          >
            <div className="relative">
              <img
                src="/sundays-logo.png"
                alt="Our Sundays"
                className="h-24 md:h-32 mx-auto drop-shadow-lg"
              />
              {/* Stamp border effect */}
              <div className="absolute -inset-4 border-4 border-dashed border-[#D4956A]/30 rounded-lg -rotate-2" />
            </div>
          </motion.div>

          {/* Handwritten headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-7xl text-[#4A3F3A] mb-4 -rotate-1"
            style={{ fontFamily: 'var(--font-caveat)' }}
          >
            Brighton's coziest
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-4xl md:text-6xl text-[#D4956A] mb-8 rotate-1"
            style={{ fontFamily: 'var(--font-caveat)' }}
          >
            women's community ♡
          </motion.h2>

          {/* Subtext as note */}
          <motion.div
            initial={{ opacity: 0, rotate: 0 }}
            animate={{ opacity: 1, rotate: 2 }}
            transition={{ delay: 0.4 }}
            className="inline-block bg-[#fffbf5] p-6 rounded-sm shadow-md mb-8 max-w-md"
            style={{ boxShadow: '4px 4px 0px rgba(212, 149, 106, 0.2)' }}
          >
            <p className="text-[#6b5a4d] text-lg" style={{ fontFamily: 'var(--font-caveat)' }}>
              A judgment-free space to make friends, try new things,
              and find your people 🌻
            </p>
          </motion.div>

          {/* CTAs as buttons with tape */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <Link
              href="/events"
              className="relative group"
            >
              {/* Tape effect */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-4 bg-[#F5C7A9]/60 -rotate-2" />
              <div className="bg-[#D4956A] text-white px-8 py-4 rounded-sm text-lg shadow-lg group-hover:-translate-y-1 group-hover:shadow-xl transition-all" style={{ fontFamily: 'var(--font-caveat)' }}>
                See what's on! →
              </div>
            </Link>

            <a
              href="https://www.instagram.com/oursun_days/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#7A6F68] hover:text-[#D4956A] text-lg transition-colors"
              style={{ fontFamily: 'var(--font-caveat)' }}
            >
              @oursun_days 📸
            </a>
          </motion.div>

          {/* Stats as stickers */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="flex flex-wrap items-center justify-center gap-4 mt-12"
          >
            {[
              { text: '300+ friends', rotate: -4, bg: '#F5C7A9' },
              { text: '50+ events', rotate: 3, bg: '#B8A9C9' },
              { text: 'est. 2024', rotate: -2, bg: '#A8D4A5' },
            ].map((sticker, i) => (
              <span
                key={i}
                className="px-4 py-2 rounded-full text-white text-sm shadow-md"
                style={{
                  fontFamily: 'var(--font-caveat)',
                  backgroundColor: sticker.bg,
                  transform: `rotate(${sticker.rotate}deg)`,
                }}
              >
                {sticker.text}
              </span>
            ))}
          </motion.div>
        </div>

        {/* Arrow doodle pointing down */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2"
        >
          <svg width="40" height="60" viewBox="0 0 40 60" className="text-[#D4956A]">
            <path
              d="M20 5 Q15 20 20 35 Q25 50 20 55 M10 45 Q20 58 30 45"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </motion.div>
      </section>

      {/* WHAT WE DO - Polaroid Cards */}
      <section className="relative py-24 px-6">
        <div className="max-w-5xl mx-auto">
          {/* Section title as torn paper */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span
              className="text-3xl md:text-4xl text-[#4A3F3A] -rotate-1 inline-block"
              style={{ fontFamily: 'var(--font-caveat)' }}
            >
              What we're all about ✨
            </span>
          </motion.div>

          {/* Polaroid-style cards */}
          <div className="grid md:grid-cols-3 gap-8 md:gap-4">
            {[
              { title: 'Make Friends', desc: 'Connect with amazing women', rotate: -3, color: '#F5C7A9' },
              { title: 'Try New Things', desc: 'Yoga, walks, quizzes & more', rotate: 2, color: '#E8A87C' },
              { title: 'Build Community', desc: 'Something meaningful, together', rotate: -2, color: '#C9B1BD' },
            ].map((card, index) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 30, rotate: 0 }}
                whileInView={{ opacity: 1, y: 0, rotate: card.rotate }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                whileHover={{ scale: 1.05, rotate: 0 }}
                className="bg-white p-4 pb-8 shadow-xl cursor-pointer"
                style={{ boxShadow: '6px 6px 20px rgba(0,0,0,0.1)' }}
              >
                {/* "Photo" area */}
                <div
                  className="aspect-square mb-4 flex items-center justify-center"
                  style={{ backgroundColor: card.color }}
                >
                  <span className="text-6xl opacity-80">
                    {index === 0 ? '💛' : index === 1 ? '🌿' : '✨'}
                  </span>
                </div>

                {/* Caption */}
                <h3
                  className="text-2xl text-[#4A3F3A] text-center"
                  style={{ fontFamily: 'var(--font-caveat)' }}
                >
                  {card.title}
                </h3>
                <p
                  className="text-[#7A6F68] text-center text-sm mt-1"
                  style={{ fontFamily: 'var(--font-caveat)' }}
                >
                  {card.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* EVENTS - Sticky Notes Style */}
      <section className="relative py-24 px-6 bg-[#f5ebe3]">
        {/* Washi tape decoration */}
        <div className="absolute top-0 left-0 right-0 h-8 flex justify-around overflow-hidden">
          <div className="w-24 h-full bg-[#F5C7A9]/40 -rotate-2 -translate-y-2" />
          <div className="w-20 h-full bg-[#B8A9C9]/40 rotate-3 -translate-y-1" />
          <div className="w-28 h-full bg-[#A8D4A5]/40 -rotate-1 -translate-y-2" />
        </div>

        <div className="max-w-5xl mx-auto pt-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex justify-between items-end mb-12"
          >
            <h2
              className="text-3xl md:text-4xl text-[#4A3F3A] -rotate-1"
              style={{ fontFamily: 'var(--font-caveat)' }}
            >
              Coming up soon! 📅
            </h2>
            <Link
              href="/events"
              className="text-[#D4956A] hover:underline"
              style={{ fontFamily: 'var(--font-caveat)', fontSize: '1.2rem' }}
            >
              see all →
            </Link>
          </motion.div>

          {/* Sticky notes grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {upcomingEvents.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 20, rotate: 0 }}
                whileInView={{ opacity: 1, y: 0, rotate: (index % 2 === 0 ? -3 : 3) }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05, rotate: 0 }}
              >
                <Link href="/events" className="block">
                  <div
                    className="p-5 shadow-lg aspect-square flex flex-col justify-between"
                    style={{
                      backgroundColor: event.color,
                      boxShadow: '4px 4px 0px rgba(0,0,0,0.1)',
                    }}
                  >
                    <div>
                      <span
                        className="text-white/80 text-sm"
                        style={{ fontFamily: 'var(--font-caveat)' }}
                      >
                        {event.date}
                      </span>
                      <h3
                        className="text-white text-xl mt-1"
                        style={{ fontFamily: 'var(--font-caveat)' }}
                      >
                        {event.title}
                      </h3>
                    </div>
                    <span
                      className="text-white/90 text-lg self-end"
                      style={{ fontFamily: 'var(--font-caveat)' }}
                    >
                      {event.note}
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* RETREAT - Postcard Style */}
      <section className="relative py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30, rotate: -1 }}
            whileInView={{ opacity: 1, y: 0, rotate: -1 }}
            viewport={{ once: true }}
            className="bg-white p-8 md:p-12 shadow-2xl relative"
            style={{ boxShadow: '8px 8px 30px rgba(0,0,0,0.15)' }}
          >
            {/* Stamp in corner */}
            <div className="absolute top-4 right-4 w-16 h-20 bg-[#D4956A] p-2 rotate-6">
              <div className="w-full h-full border-2 border-white/50 flex items-center justify-center">
                <span className="text-white text-2xl" style={{ fontFamily: 'var(--font-caveat)' }}>2025</span>
              </div>
            </div>

            {/* Postmark effect */}
            <div className="absolute top-8 right-24 opacity-20">
              <div className="w-20 h-20 border-2 border-[#4A3F3A] rounded-full flex items-center justify-center -rotate-12">
                <span className="text-xs text-[#4A3F3A]" style={{ fontFamily: 'var(--font-nunito)' }}>SUSSEX</span>
              </div>
            </div>

            <div className="max-w-xl">
              <span
                className="text-[#D4956A] text-lg"
                style={{ fontFamily: 'var(--font-caveat)' }}
              >
                Wish you were here... ✉️
              </span>

              <h2
                className="text-4xl md:text-5xl text-[#4A3F3A] mt-4 mb-6"
                style={{ fontFamily: 'var(--font-caveat)' }}
              >
                Our First Retreat!
              </h2>

              <p
                className="text-[#6b5a4d] text-xl leading-relaxed mb-8"
                style={{ fontFamily: 'var(--font-caveat)' }}
              >
                Two nights in the beautiful Sussex countryside.
                Yoga every day, amazing food, and the best company.
                Just 20 spots! 🌻
              </p>

              {/* Handwritten list */}
              <div className="space-y-2 mb-8">
                {['✓ 2 nights accommodation', '✓ All meals included', '✓ Daily yoga sessions', '✓ New friends guaranteed'].map((item, i) => (
                  <p
                    key={i}
                    className="text-[#7A6F68]"
                    style={{ fontFamily: 'var(--font-caveat)', fontSize: '1.1rem' }}
                  >
                    {item}
                  </p>
                ))}
              </div>

              <Link
                href="/retreat"
                className="inline-block bg-[#4A3F3A] text-white px-8 py-4 shadow-lg hover:bg-[#D4956A] transition-colors"
                style={{ fontFamily: 'var(--font-caveat)', fontSize: '1.3rem' }}
              >
                Join the waitlist! 💌
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* TESTIMONIALS - Note Cards */}
      <section className="relative py-24 px-6 bg-[#f5ebe3]">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2
              className="text-3xl md:text-4xl text-[#4A3F3A] rotate-1"
              style={{ fontFamily: 'var(--font-caveat)' }}
            >
              What the girls say 💬
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { quote: "I moved to Brighton knowing no one. Our Sundays changed everything!", author: "Sarah 💛", rotate: -3 },
              { quote: "Finally found my people. No judgment, just genuine connection.", author: "Emma 🌻", rotate: 2 },
              { quote: "Every Sunday is now something I look forward to all week!", author: "Maya ✨", rotate: -2 },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30, rotate: 0 }}
                whileInView={{ opacity: 1, y: 0, rotate: item.rotate }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="bg-[#fffbf5] p-6 shadow-lg relative"
                style={{ boxShadow: '4px 4px 0px rgba(212, 149, 106, 0.3)' }}
              >
                {/* Pin/tape effect */}
                <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-8 h-4 bg-[#D4956A]/60 rounded-sm" />

                <p
                  className="text-[#4A3F3A] text-xl leading-relaxed mb-4"
                  style={{ fontFamily: 'var(--font-caveat)' }}
                >
                  "{item.quote}"
                </p>
                <span
                  className="text-[#D4956A]"
                  style={{ fontFamily: 'var(--font-caveat)', fontSize: '1.1rem' }}
                >
                  — {item.author}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA - Scrapbook Page */}
      <section className="relative py-32 px-6 text-center">
        {/* Decorative scattered elements */}
        <div className="absolute top-16 left-[10%] w-12 h-12 bg-[#F5C7A9]/30 rounded-full -rotate-12" />
        <div className="absolute bottom-20 right-[15%] w-8 h-8 bg-[#B8A9C9]/40 rotate-45" />
        <div className="absolute top-1/2 left-[5%] w-6 h-20 bg-[#A8D4A5]/30 -rotate-12" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative z-10 max-w-2xl mx-auto"
        >
          <h2
            className="text-5xl md:text-6xl text-[#4A3F3A] mb-6 -rotate-1"
            style={{ fontFamily: 'var(--font-caveat)' }}
          >
            Come hang out with us! 🌸
          </h2>

          <p
            className="text-xl text-[#7A6F68] mb-10 rotate-1"
            style={{ fontFamily: 'var(--font-caveat)' }}
          >
            300+ amazing women in Brighton & Hove. You're invited!
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link
              href="/events"
              className="relative group"
            >
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-4 bg-[#B8A9C9]/60 rotate-1" />
              <div
                className="bg-[#D4956A] text-white px-10 py-5 shadow-lg group-hover:-translate-y-1 group-hover:shadow-xl transition-all"
                style={{ fontFamily: 'var(--font-caveat)', fontSize: '1.4rem' }}
              >
                Join the fun! ✨
              </div>
            </Link>

            <a
              href="https://www.instagram.com/oursun_days/"
              target="_blank"
              rel="noopener noreferrer"
              className="relative group"
            >
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-4 bg-[#F5C7A9]/60 -rotate-2" />
              <div
                className="bg-[#4A3F3A] text-white px-10 py-5 shadow-lg group-hover:-translate-y-1 group-hover:shadow-xl transition-all"
                style={{ fontFamily: 'var(--font-caveat)', fontSize: '1.4rem' }}
              >
                @oursun_days 📸
              </div>
            </a>
          </div>

          {/* Little doodle */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-12"
          >
            <span className="text-4xl">🌻</span>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
}
