'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

const upcomingEvents = [
  {
    id: 1,
    title: 'Movie Night: The Housemaid',
    date: 'Thursday, January 8th',
    time: '8:30pm',
    type: 'Social',
  },
  {
    id: 2,
    title: 'Community Walk',
    date: 'Sunday, January 11th',
    time: '3:20pm - 4pm',
    type: 'Outdoors',
  },
  {
    id: 3,
    title: 'Yoga & Hot Chocolate',
    date: 'Sunday, January 18th',
    time: '12pm - 1pm',
    type: 'Wellness',
    partner: 'Studio Sense Yoga',
  },
  {
    id: 4,
    title: 'Yoga & Sunset Afternoon',
    date: 'Sunday, January 25th',
    time: '3:30pm - 5:30pm',
    type: 'Wellness',
    partner: 'Amelia Mccurdy Yoga',
  },
];

export default function EditorialHomePage() {
  return (
    <div className="bg-[#fdf8f4]">
      {/* Full-width Hero - Editorial Style */}
      <section className="relative h-[70vh] overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          style={{ objectPosition: 'center 75%' }}
          src="/hero-video.mov"
        />
        <div className="absolute inset-0 bg-black/30" />

        {/* Editorial Typography Overlay */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <span
              className="text-white/70 text-sm tracking-[0.3em] uppercase mb-4 block"
              style={{ fontFamily: 'var(--font-nunito)' }}
            >
              Brighton & Hove
            </span>
            <h1
              className="text-white text-6xl md:text-8xl lg:text-9xl font-light tracking-tight"
              style={{ fontFamily: 'var(--font-cormorant)' }}
            >
              Our Sundays
            </h1>
            <p
              className="text-white/80 text-lg md:text-xl mt-6 max-w-md mx-auto"
              style={{ fontFamily: 'var(--font-nunito)', fontWeight: 300 }}
            >
              A women's community for connection, wellness & adventure
            </p>
          </motion.div>
        </div>
      </section>

      {/* Asymmetric Two Column - About */}
      <section className="max-w-[1600px] mx-auto px-6 py-24">
        <div className="grid md:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:col-span-5"
          >
            <span
              className="text-[#d4956a] text-xs tracking-[0.3em] uppercase"
              style={{ fontFamily: 'var(--font-nunito)' }}
            >
              Who We Are
            </span>
            <h2
              className="text-[#6b4f3a] text-4xl md:text-5xl mt-4 leading-tight"
              style={{ fontFamily: 'var(--font-cormorant)' }}
            >
              Building meaningful
              <br />
              connections together
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:col-span-7"
          >
            <p
              className="text-[#8b6f5c] text-lg leading-relaxed"
              style={{ fontFamily: 'var(--font-nunito)', fontWeight: 300 }}
            >
              Our Sundays is a welcoming space for women in Brighton & Hove to step out of their comfort zones,
              make new friends, and experience the joy of community. From yoga sessions to sunset walks,
              movie nights to wellness retreats—we create moments that matter.
            </p>
            <Link
              href="/about"
              className="inline-block mt-8 text-[#d4956a] text-sm tracking-wide border-b border-[#d4956a] pb-1 hover:text-[#6b4f3a] hover:border-[#6b4f3a] transition-colors"
              style={{ fontFamily: 'var(--font-nunito)' }}
            >
              Learn more about us
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Pull Quote Section */}
      <section className="bg-[#f4a574] py-24">
        <div className="max-w-[1200px] mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <span className="text-white/40 text-[120px] md:text-[180px] leading-none block" style={{ fontFamily: 'Georgia, serif' }}>"</span>
            <p
              className="text-white text-2xl md:text-4xl -mt-16 md:-mt-24 leading-relaxed max-w-3xl mx-auto"
              style={{ fontFamily: 'var(--font-cormorant)', fontStyle: 'italic' }}
            >
              Life begins at the end of your comfort zone
            </p>
            <span className="text-white/40 text-[120px] md:text-[180px] leading-none block rotate-180" style={{ fontFamily: 'Georgia, serif' }}>"</span>
          </motion.div>
        </div>
      </section>

      {/* Events - Editorial List */}
      <section className="max-w-[1600px] mx-auto px-6 py-24">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex justify-between items-end mb-16"
        >
          <div>
            <span
              className="text-[#d4956a] text-xs tracking-[0.3em] uppercase"
              style={{ fontFamily: 'var(--font-nunito)' }}
            >
              What's On
            </span>
            <h2
              className="text-[#6b4f3a] text-4xl md:text-5xl mt-4"
              style={{ fontFamily: 'var(--font-cormorant)' }}
            >
              Upcoming Events
            </h2>
          </div>
          <Link
            href="/events"
            className="hidden md:block text-[#d4956a] text-sm tracking-wide border-b border-[#d4956a] pb-1 hover:text-[#6b4f3a] hover:border-[#6b4f3a] transition-colors"
            style={{ fontFamily: 'var(--font-nunito)' }}
          >
            View all events
          </Link>
        </motion.div>

        <div className="space-y-0">
          {upcomingEvents.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Link href="/events" className="block group">
                <div className="py-8 border-t border-[#e8d4c4] flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div className="md:w-1/3">
                    <span className="text-[#a68b76] text-sm" style={{ fontFamily: 'var(--font-nunito)' }}>
                      {event.date}
                    </span>
                  </div>
                  <div className="md:w-1/3">
                    <h3
                      className="text-[#6b4f3a] text-2xl group-hover:text-[#d4956a] transition-colors"
                      style={{ fontFamily: 'var(--font-cormorant)' }}
                    >
                      {event.title}
                    </h3>
                    {event.partner && (
                      <p className="text-[#a68b76] text-sm mt-1" style={{ fontFamily: 'var(--font-nunito)' }}>
                        with {event.partner}
                      </p>
                    )}
                  </div>
                  <div className="md:w-1/3 md:text-right">
                    <span className="text-[#a68b76] text-sm" style={{ fontFamily: 'var(--font-nunito)' }}>
                      {event.time}
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Retreat CTA - Full Width Image */}
      <section className="relative h-[60vh] overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          style={{ objectPosition: 'center 70%' }}
          src="/retreat-video.mov"
        />
        <div className="absolute inset-0 bg-black/40" />

        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span
              className="text-white/70 text-sm tracking-[0.3em] uppercase mb-4 block"
              style={{ fontFamily: 'var(--font-nunito)' }}
            >
              Coming Soon
            </span>
            <h2
              className="text-white text-5xl md:text-7xl font-light"
              style={{ fontFamily: 'var(--font-cormorant)' }}
            >
              Our First Retreat
            </h2>
            <p
              className="text-white/80 text-lg mt-6 max-w-md mx-auto"
              style={{ fontFamily: 'var(--font-nunito)', fontWeight: 300 }}
            >
              An unforgettable weekend of connection, wellness, and adventure
            </p>
            <Link
              href="/retreat"
              className="inline-block mt-8 bg-white text-[#6b4f3a] px-8 py-4 text-sm tracking-wide hover:bg-[#f4a574] hover:text-white transition-colors"
              style={{ fontFamily: 'var(--font-nunito)' }}
            >
              Discover More
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Instagram CTA */}
      <section className="max-w-[1600px] mx-auto px-6 py-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2
            className="text-[#6b4f3a] text-3xl md:text-4xl mb-6"
            style={{ fontFamily: 'var(--font-cormorant)' }}
          >
            Join Our Community
          </h2>
          <a
            href="https://www.instagram.com/oursun_days/?hl=en"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-[#d4956a] text-lg tracking-wide border-b-2 border-[#d4956a] pb-1 hover:text-[#6b4f3a] hover:border-[#6b4f3a] transition-colors"
            style={{ fontFamily: 'var(--font-nunito)' }}
          >
            @oursun_days
          </a>
        </motion.div>
      </section>
    </div>
  );
}
