'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import Link from 'next/link';
import { useRef } from 'react';
import { ChevronRight } from 'lucide-react';

const upcomingEvents = [
  {
    id: 1,
    title: 'Movie Night',
    subtitle: 'The Housemaid',
    date: 'Jan 8',
    time: '8:30pm',
    type: 'Social',
    color: '#e89660',
  },
  {
    id: 2,
    title: 'Community Walk',
    subtitle: 'Sunset & Murmuration',
    date: 'Jan 11',
    time: '3:20pm',
    type: 'Outdoors',
    color: '#7ab87a',
  },
  {
    id: 3,
    title: 'Yoga & Hot Chocolate',
    subtitle: 'Studio Sense',
    date: 'Jan 18',
    time: '12pm',
    type: 'Wellness',
    color: '#8b9dc3',
  },
  {
    id: 4,
    title: 'Yoga & Sunset',
    subtitle: 'Amelia Mccurdy',
    date: 'Jan 25',
    time: '3:30pm',
    type: 'Wellness',
    color: '#c49a6c',
  },
];

const gridImages = [
  { id: 1, span: 'col-span-2 row-span-2', src: '/hero-video.mov', isVideo: true },
  { id: 2, span: 'col-span-1 row-span-1', color: '#f4a574' },
  { id: 3, span: 'col-span-1 row-span-1', color: '#e8d4c4' },
  { id: 4, span: 'col-span-1 row-span-2', src: '/retreat-video.mov', isVideo: true },
  { id: 5, span: 'col-span-1 row-span-1', color: '#faf1ec' },
  { id: 6, span: 'col-span-1 row-span-1', color: '#d4a87c' },
];

export default function InstagramHomePage() {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <div className="bg-[#fdf8f4] min-h-screen">
      {/* Photo Mosaic Hero */}
      <section className="px-4 pt-6">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-4 gap-2 auto-rows-[100px] md:auto-rows-[140px]">
            {gridImages.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className={`${item.span} rounded-2xl overflow-hidden relative`}
                style={{ backgroundColor: item.color || '#f0e0d6' }}
              >
                {item.isVideo && (
                  <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover"
                    src={item.src}
                  />
                )}
                {index === 0 && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                    <img
                      src="/sundays-logo.png"
                      alt="Our Sundays"
                      className="h-20 md:h-32 w-auto"
                    />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof Bar */}
      <section className="py-8 border-y border-[#f0e0d6] mt-8">
        <div className="max-w-[1400px] mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-wrap items-center justify-center gap-6 md:gap-12"
          >
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full bg-gradient-to-br from-[#f4a574] to-[#e89660] border-2 border-white"
                  />
                ))}
              </div>
              <span
                className="text-[#6b4f3a] text-sm"
                style={{ fontFamily: 'var(--font-nunito)' }}
              >
                <strong>200+</strong> women in our community
              </span>
            </div>
            <div className="text-[#a68b76] text-sm" style={{ fontFamily: 'var(--font-nunito)' }}>
              Brighton & Hove
            </div>
            <a
              href="https://www.instagram.com/oursun_days/?hl=en"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#f4a574] text-sm hover:text-[#d4956a] transition-colors"
              style={{ fontFamily: 'var(--font-nunito)' }}
            >
              @oursun_days
            </a>
          </motion.div>
        </div>
      </section>

      {/* Stories-Style Events Scroll */}
      <section className="py-12">
        <div className="max-w-[1400px] mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <h2
              className="text-[#6b4f3a] text-2xl"
              style={{ fontFamily: 'var(--font-cormorant)' }}
            >
              Upcoming Events
            </h2>
            <Link
              href="/events"
              className="text-[#f4a574] text-sm flex items-center gap-1 hover:text-[#d4956a] transition-colors"
              style={{ fontFamily: 'var(--font-nunito)' }}
            >
              See all <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Horizontal Scroll */}
          <div
            ref={scrollRef}
            className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {upcomingEvents.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02, y: -4 }}
                className="flex-shrink-0 w-[200px]"
              >
                <Link href="/events">
                  <div className="relative">
                    {/* Story-style ring */}
                    <div
                      className="p-[3px] rounded-2xl"
                      style={{
                        background: `linear-gradient(135deg, ${event.color}, ${event.color}88)`,
                      }}
                    >
                      <div className="bg-[#fdf8f4] rounded-2xl p-4 h-[260px] flex flex-col">
                        <div
                          className="w-12 h-12 rounded-full mb-4 flex items-center justify-center text-white text-lg"
                          style={{ backgroundColor: event.color }}
                        >
                          {event.type === 'Social' ? '🎬' : event.type === 'Outdoors' ? '🌅' : '🧘'}
                        </div>
                        <h3
                          className="text-[#6b4f3a] text-base font-medium mb-1"
                          style={{ fontFamily: 'var(--font-nunito)' }}
                        >
                          {event.title}
                        </h3>
                        <p
                          className="text-[#a68b76] text-xs mb-auto"
                          style={{ fontFamily: 'var(--font-nunito)' }}
                        >
                          {event.subtitle}
                        </p>
                        <div className="mt-4 pt-4 border-t border-[#f0e0d6]">
                          <p className="text-[#6b4f3a] text-sm font-medium">{event.date}</p>
                          <p className="text-[#a68b76] text-xs">{event.time}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}

            {/* View More Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex-shrink-0 w-[200px]"
            >
              <Link href="/events">
                <div className="h-[266px] rounded-2xl border-2 border-dashed border-[#e8d4c4] flex items-center justify-center hover:border-[#f4a574] transition-colors group">
                  <div className="text-center">
                    <div className="w-12 h-12 rounded-full bg-[#faf1ec] mx-auto mb-3 flex items-center justify-center group-hover:bg-[#f4a574]/10 transition-colors">
                      <ChevronRight className="w-6 h-6 text-[#a68b76] group-hover:text-[#f4a574]" />
                    </div>
                    <span className="text-[#a68b76] text-sm group-hover:text-[#f4a574] transition-colors">
                      View More
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Card Grid - Features */}
      <section className="py-12 bg-white">
        <div className="max-w-[1400px] mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-4">
            {[
              {
                title: 'Make New Friends',
                desc: 'Connect with like-minded women in a welcoming, judgement-free space.',
                icon: '👋',
                color: '#f4a574',
              },
              {
                title: 'Try New Things',
                desc: 'From yoga to movie nights, walks to workshops—expand your horizons.',
                icon: '✨',
                color: '#8b9dc3',
              },
              {
                title: 'Build Community',
                desc: 'Be part of something special right here in Brighton & Hove.',
                icon: '💛',
                color: '#7ab87a',
              },
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -4 }}
                className="p-6 rounded-2xl bg-[#fdf8f4] border border-[#f0e0d6] hover:border-[#f4a574] transition-all cursor-pointer"
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-4"
                  style={{ backgroundColor: `${feature.color}20` }}
                >
                  {feature.icon}
                </div>
                <h3
                  className="text-[#6b4f3a] text-lg font-medium mb-2"
                  style={{ fontFamily: 'var(--font-nunito)' }}
                >
                  {feature.title}
                </h3>
                <p
                  className="text-[#8b6f5c] text-sm leading-relaxed"
                  style={{ fontFamily: 'var(--font-nunito)', fontWeight: 300 }}
                >
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Retreat Banner */}
      <section className="py-12">
        <div className="max-w-[1400px] mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative rounded-3xl overflow-hidden"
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
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />

            <div className="relative z-10 p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <span
                  className="inline-block px-3 py-1 rounded-full bg-white/20 text-white text-xs mb-4"
                  style={{ fontFamily: 'var(--font-nunito)' }}
                >
                  Coming Soon
                </span>
                <h2
                  className="text-white text-3xl md:text-4xl mb-2"
                  style={{ fontFamily: 'var(--font-cormorant)' }}
                >
                  Our First Retreat
                </h2>
                <p
                  className="text-white/80 text-sm max-w-md"
                  style={{ fontFamily: 'var(--font-nunito)', fontWeight: 300 }}
                >
                  An unforgettable weekend of connection, wellness, and adventure.
                </p>
              </div>
              <Link
                href="/retreat"
                className="bg-white text-[#6b4f3a] px-6 py-3 rounded-full text-sm font-medium hover:bg-[#f4a574] hover:text-white transition-all flex items-center gap-2"
                style={{ fontFamily: 'var(--font-nunito)' }}
              >
                Learn More <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Quotes Grid */}
      <section className="py-12 bg-[#faf1ec]">
        <div className="max-w-[1400px] mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-4">
            {[
              "Life begins at the end of your comfort zone.",
              "Surround yourself with those who lift you higher.",
              "You don't have to be great to start, but you have to start to be great.",
            ].map((quote, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 rounded-2xl bg-white text-center"
              >
                <p
                  className="text-[#8b6f5c] text-lg leading-relaxed"
                  style={{ fontFamily: 'var(--font-indie-flower)' }}
                >
                  "{quote}"
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram CTA */}
      <section className="py-16">
        <div className="max-w-[1400px] mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2
              className="text-[#6b4f3a] text-2xl mb-4"
              style={{ fontFamily: 'var(--font-cormorant)' }}
            >
              Join the Community
            </h2>
            <p
              className="text-[#8b6f5c] text-sm mb-6"
              style={{ fontFamily: 'var(--font-nunito)' }}
            >
              Follow us for updates, inspiration, and more
            </p>
            <a
              href="https://www.instagram.com/oursun_days/?hl=en"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-gradient-to-r from-[#f4a574] to-[#e89660] text-white px-8 py-4 rounded-full text-sm font-medium hover:opacity-90 transition-opacity"
              style={{ fontFamily: 'var(--font-nunito)' }}
            >
              <span>Follow @oursun_days</span>
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
