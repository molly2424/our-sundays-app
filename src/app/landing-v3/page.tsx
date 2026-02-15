'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

const upcomingEvents = [
  { id: 1, title: 'Murmuration Walk', date: 'Jan 11', type: 'Walk', price: 'Free' },
  { id: 2, title: 'Yoga & Hot Chocolate', date: 'Jan 18', type: 'Wellness', price: '£18' },
  { id: 3, title: 'Yoga & Sunset', date: 'Jan 25', type: 'Wellness', price: '£22' },
  { id: 4, title: 'February Pub Quiz', date: 'Feb 6', type: 'Social', price: '£5' },
];

const stats = [
  { value: '300+', label: 'Members', icon: '◉' },
  { value: '50+', label: 'Events', icon: '◈' },
  { value: '2024', label: 'Founded', icon: '◇' },
];

export default function LandingV3() {
  return (
    <div className="bg-[#fdf8f4] min-h-screen">

      {/* HERO - Clean Grid */}
      <section className="px-4 md:px-8 pt-8 pb-4">
        <div className="max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-gradient-to-br from-[#4A3F3A] to-[#3a302c] rounded-2xl p-8 md:p-16 relative overflow-hidden"
          >
            {/* Grid pattern overlay */}
            <div
              className="absolute inset-0 opacity-[0.03]"
              style={{
                backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`,
                backgroundSize: '40px 40px'
              }}
            />

            {/* Accent shape */}
            <div className="absolute -right-20 -top-20 w-[400px] h-[400px] bg-[#D4956A]/20 rounded-full blur-3xl" />

            <div className="relative z-10 max-w-3xl">
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-8"
              >
                <span className="w-2 h-2 rounded-full bg-[#7A9A7A] animate-pulse" />
                <span className="text-white/80 text-xs tracking-wide" style={{ fontFamily: 'var(--font-nunito)' }}>
                  300+ women connected
                </span>
              </motion.div>

              {/* Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-4xl md:text-6xl lg:text-7xl text-white leading-[1.1] mb-6"
                style={{ fontFamily: 'var(--font-cormorant)', fontWeight: 400 }}
              >
                The community for
                <br />
                <span className="text-[#F5C7A9]">women in Brighton</span>
              </motion.h1>

              {/* Subhead */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-white/70 text-lg max-w-lg mb-10"
                style={{ fontFamily: 'var(--font-outfit)', fontWeight: 300 }}
              >
                Make friends, try new things, and build genuine connections
                in a judgment-free space. From yoga to pub quizzes.
              </motion.p>

              {/* CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="flex flex-wrap gap-4"
              >
                <Link
                  href="/events"
                  className="group inline-flex items-center gap-2 bg-[#D4956A] hover:bg-[#c4855a] text-white px-6 py-3 rounded-lg text-sm font-medium transition-colors"
                  style={{ fontFamily: 'var(--font-nunito)' }}
                >
                  View Events
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
                <a
                  href="https://www.instagram.com/oursun_days/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-lg text-sm font-medium transition-colors"
                  style={{ fontFamily: 'var(--font-nunito)' }}
                >
                  Follow @oursun_days
                </a>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* BENTO GRID - Features & Stats */}
      <section className="px-4 md:px-8 py-4">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid md:grid-cols-12 gap-4">

            {/* Feature 1 - Large */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="md:col-span-8 bg-white rounded-2xl p-8 border border-[#E8DDD4] hover:border-[#D4956A]/50 hover:shadow-lg transition-all duration-300 group"
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="w-12 h-12 bg-[#F5C7A9]/30 rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#D4956A]/20 transition-colors">
                    <span className="text-2xl">✦</span>
                  </div>
                  <h3
                    className="text-2xl md:text-3xl text-[#4A3F3A] mb-3"
                    style={{ fontFamily: 'var(--font-cormorant)' }}
                  >
                    Make Genuine Connections
                  </h3>
                  <p className="text-[#7A6F68] max-w-md" style={{ fontFamily: 'var(--font-outfit)', fontWeight: 300 }}>
                    Meet like-minded women through curated events. No awkward networking—just
                    authentic friendships waiting to happen.
                  </p>
                </div>
                <Link
                  href="/about"
                  className="text-[#D4956A] hover:text-[#c4855a] text-sm hidden md:block transition-colors"
                  style={{ fontFamily: 'var(--font-nunito)' }}
                >
                  Learn more →
                </Link>
              </div>
            </motion.div>

            {/* Stats Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="md:col-span-4 bg-gradient-to-br from-[#D4956A] to-[#E8A87C] rounded-2xl p-8 text-white"
            >
              <h4 className="text-sm uppercase tracking-wider opacity-80 mb-6" style={{ fontFamily: 'var(--font-nunito)' }}>
                By The Numbers
              </h4>
              <div className="space-y-4">
                {stats.map((stat, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <span className="text-xl opacity-60">{stat.icon}</span>
                    <div>
                      <span className="text-2xl font-light block" style={{ fontFamily: 'var(--font-cormorant)' }}>{stat.value}</span>
                      <span className="text-xs uppercase tracking-wider opacity-70">{stat.label}</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Feature 2 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="md:col-span-4 bg-white rounded-2xl p-8 border border-[#E8DDD4] hover:border-[#D4956A]/50 hover:shadow-lg transition-all duration-300 group"
            >
              <div className="w-12 h-12 bg-[#B8A9C9]/30 rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#B8A9C9]/40 transition-colors">
                <span className="text-2xl">◐</span>
              </div>
              <h3
                className="text-xl text-[#4A3F3A] mb-3"
                style={{ fontFamily: 'var(--font-cormorant)' }}
              >
                Step Outside Your Comfort Zone
              </h3>
              <p className="text-[#7A6F68] text-sm" style={{ fontFamily: 'var(--font-outfit)', fontWeight: 300 }}>
                Yoga, nature walks, movie nights, workshops. Come alone or with friends.
              </p>
            </motion.div>

            {/* Feature 3 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="md:col-span-4 bg-white rounded-2xl p-8 border border-[#E8DDD4] hover:border-[#D4956A]/50 hover:shadow-lg transition-all duration-300 group"
            >
              <div className="w-12 h-12 bg-[#A8D4A5]/30 rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#A8D4A5]/40 transition-colors">
                <span className="text-2xl">◎</span>
              </div>
              <h3
                className="text-xl text-[#4A3F3A] mb-3"
                style={{ fontFamily: 'var(--font-cormorant)' }}
              >
                Build Real Community
              </h3>
              <p className="text-[#7A6F68] text-sm" style={{ fontFamily: 'var(--font-outfit)', fontWeight: 300 }}>
                Be part of something meaningful right here in Brighton & Hove.
              </p>
            </motion.div>

            {/* Instagram Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25 }}
              className="md:col-span-4 bg-[#4A3F3A] rounded-2xl p-8 flex flex-col justify-between"
            >
              <div>
                <span className="text-white/60 text-xs uppercase tracking-wider" style={{ fontFamily: 'var(--font-nunito)' }}>Instagram</span>
                <p
                  className="text-white text-2xl mt-4"
                  style={{ fontFamily: 'var(--font-cormorant)' }}
                >
                  @oursun_days
                </p>
              </div>
              <a
                href="https://www.instagram.com/oursun_days/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#F5C7A9] hover:text-white text-sm transition-colors mt-4"
                style={{ fontFamily: 'var(--font-nunito)' }}
              >
                Follow us
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* EVENTS - Clean Table */}
      <section className="px-4 md:px-8 py-16">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex justify-between items-end mb-8">
            <div>
              <span className="text-xs uppercase tracking-wider text-[#D4956A]" style={{ fontFamily: 'var(--font-nunito)', fontWeight: 600 }}>
                What's On
              </span>
              <h2
                className="text-3xl md:text-4xl text-[#4A3F3A] mt-2"
                style={{ fontFamily: 'var(--font-cormorant)' }}
              >
                Upcoming Events
              </h2>
            </div>
            <Link
              href="/events"
              className="text-[#D4956A] hover:text-[#c4855a] text-sm transition-colors hidden md:block"
              style={{ fontFamily: 'var(--font-nunito)' }}
            >
              View all →
            </Link>
          </div>

          {/* Events grid */}
          <div className="bg-white rounded-2xl border border-[#E8DDD4] overflow-hidden">
            {upcomingEvents.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link href="/events" className="block group">
                  <div className={`px-6 py-5 flex items-center justify-between hover:bg-[#faf8f6] transition-colors ${index !== upcomingEvents.length - 1 ? 'border-b border-[#E8DDD4]' : ''}`}>
                    <div className="flex items-center gap-6">
                      {/* Date */}
                      <div className="text-center min-w-[60px]">
                        <span className="text-xs uppercase text-[#7A6F68]" style={{ fontFamily: 'var(--font-nunito)' }}>{event.date.split(' ')[0]}</span>
                      </div>

                      {/* Title */}
                      <div>
                        <h3
                          className="text-lg text-[#4A3F3A] group-hover:text-[#D4956A] transition-colors"
                          style={{ fontFamily: 'var(--font-cormorant)', fontWeight: 500 }}
                        >
                          {event.title}
                        </h3>
                        <span className="text-xs text-[#7A6F68]">{event.type}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-6">
                      <span className="text-sm text-[#4A3F3A] font-medium" style={{ fontFamily: 'var(--font-nunito)' }}>
                        {event.price}
                      </span>
                      <svg className="w-4 h-4 text-[#D4956A] opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          <Link
            href="/events"
            className="text-[#D4956A] hover:text-[#c4855a] text-sm transition-colors block md:hidden mt-4 text-center"
            style={{ fontFamily: 'var(--font-nunito)' }}
          >
            View all events →
          </Link>
        </div>
      </section>

      {/* RETREAT - Feature Card */}
      <section className="px-4 md:px-8 py-8">
        <div className="max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-[#faf1ec] to-[#F5E6DC] rounded-2xl p-8 md:p-12 border border-[#E8DDD4] relative overflow-hidden"
          >
            {/* Decorative circles */}
            <div className="absolute -right-10 -top-10 w-40 h-40 bg-[#D4956A]/10 rounded-full" />
            <div className="absolute -right-5 top-10 w-24 h-24 bg-[#E8A87C]/10 rounded-full" />

            <div className="relative z-10 grid md:grid-cols-2 gap-8 items-center">
              <div>
                <div className="inline-flex items-center gap-2 bg-white rounded-full px-4 py-2 mb-6 shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-[#D4956A]" />
                  <span className="text-xs text-[#7A6F68]" style={{ fontFamily: 'var(--font-nunito)' }}>Coming 2025</span>
                </div>

                <h2
                  className="text-3xl md:text-4xl text-[#4A3F3A] mb-4"
                  style={{ fontFamily: 'var(--font-cormorant)' }}
                >
                  Our First Retreat
                </h2>
                <p className="text-[#7A6F68] mb-8" style={{ fontFamily: 'var(--font-outfit)', fontWeight: 300 }}>
                  An unforgettable weekend in the Sussex countryside. Two nights of yoga,
                  nourishing food, and deep connection with 20 women.
                </p>

                <div className="flex flex-wrap gap-2 mb-8">
                  {['2 nights', '20 women', 'All meals', 'Yoga daily'].map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1.5 bg-white rounded-lg text-xs text-[#4A3F3A] shadow-sm"
                      style={{ fontFamily: 'var(--font-nunito)' }}
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <Link
                  href="/retreat"
                  className="inline-flex items-center gap-2 bg-[#4A3F3A] hover:bg-[#3a302c] text-white px-6 py-3 rounded-lg text-sm font-medium transition-colors"
                  style={{ fontFamily: 'var(--font-nunito)' }}
                >
                  Join Waitlist
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>

              {/* Visual element */}
              <div className="hidden md:block relative">
                <div className="aspect-square max-w-[300px] ml-auto relative">
                  {/* Stacked circles */}
                  <div className="absolute inset-0 bg-[#D4956A] rounded-full opacity-20" />
                  <div className="absolute inset-4 bg-[#E8A87C] rounded-full opacity-30" />
                  <div className="absolute inset-8 bg-[#F5C7A9] rounded-full opacity-40" />
                  <div className="absolute inset-12 bg-white rounded-full shadow-lg flex items-center justify-center">
                    <div className="text-center">
                      <span className="text-4xl text-[#4A3F3A] block" style={{ fontFamily: 'var(--font-cormorant)' }}>2</span>
                      <span className="text-xs uppercase tracking-wider text-[#7A6F68]">nights</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* TESTIMONIALS - Quote Cards */}
      <section className="px-4 md:px-8 py-16">
        <div className="max-w-[1400px] mx-auto">
          <div className="text-center mb-12">
            <span className="text-xs uppercase tracking-wider text-[#D4956A]" style={{ fontFamily: 'var(--font-nunito)', fontWeight: 600 }}>
              Testimonials
            </span>
            <h2
              className="text-3xl md:text-4xl text-[#4A3F3A] mt-2"
              style={{ fontFamily: 'var(--font-cormorant)' }}
            >
              What Members Say
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            {[
              { quote: "I moved to Brighton knowing no one. Our Sundays changed everything.", author: "Sarah, 28" },
              { quote: "Finally found my people. No judgment, just genuine connection.", author: "Emma, 34" },
              { quote: "Every Sunday is now something I look forward to all week.", author: "Maya, 31" },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 border border-[#E8DDD4]"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-4 h-4 text-[#E6C87A]" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-[#4A3F3A] mb-4" style={{ fontFamily: 'var(--font-outfit)', fontWeight: 300 }}>
                  "{item.quote}"
                </p>
                <span className="text-sm text-[#7A6F68]" style={{ fontFamily: 'var(--font-nunito)' }}>
                  — {item.author}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-4 md:px-8 py-16 pb-24">
        <div className="max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-[#4A3F3A] rounded-2xl p-8 md:p-16 text-center relative overflow-hidden"
          >
            {/* Grid pattern */}
            <div
              className="absolute inset-0 opacity-[0.02]"
              style={{
                backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`,
                backgroundSize: '40px 40px'
              }}
            />

            <div className="relative z-10">
              <h2
                className="text-3xl md:text-5xl text-white mb-4"
                style={{ fontFamily: 'var(--font-cormorant)' }}
              >
                Ready to join?
              </h2>
              <p className="text-white/70 max-w-md mx-auto mb-8" style={{ fontFamily: 'var(--font-outfit)', fontWeight: 300 }}>
                Join 300+ women building genuine connections in Brighton & Hove.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="/events"
                  className="inline-flex items-center gap-2 bg-[#D4956A] hover:bg-[#c4855a] text-white px-8 py-4 rounded-lg text-sm font-medium transition-colors"
                  style={{ fontFamily: 'var(--font-nunito)' }}
                >
                  Explore Events
                </Link>
                <a
                  href="https://www.instagram.com/oursun_days/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-lg text-sm font-medium transition-colors"
                  style={{ fontFamily: 'var(--font-nunito)' }}
                >
                  Follow @oursun_days
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
