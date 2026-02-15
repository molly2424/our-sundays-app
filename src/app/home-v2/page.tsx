'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

const upcomingEvents = [
  {
    id: 1,
    title: 'Movie Night: The Housemaid',
    date: 'Jan 8',
    time: '8:30pm',
    type: 'Social',
  },
  {
    id: 2,
    title: 'Community Walk',
    date: 'Jan 11',
    time: '3:20pm',
    type: 'Outdoors',
  },
  {
    id: 3,
    title: 'Yoga & Hot Chocolate',
    date: 'Jan 18',
    time: '12pm',
    type: 'Wellness',
  },
  {
    id: 4,
    title: 'Yoga & Sunset',
    date: 'Jan 25',
    time: '3:30pm',
    type: 'Wellness',
  },
];

const features = [
  { title: 'Make New Friends', icon: '👋' },
  { title: 'Try New Things', icon: '✨' },
  { title: 'Build Community', icon: '💛' },
];

export default function BentoHomePage() {
  return (
    <div className="bg-[#fdf8f4] min-h-screen px-4 py-6">
      <div className="max-w-[1400px] mx-auto">
        {/* Bento Grid Layout */}
        <div className="grid grid-cols-12 gap-4 auto-rows-[120px]">

          {/* Hero Video - Large Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="col-span-12 md:col-span-8 row-span-4 relative rounded-3xl overflow-hidden group"
          >
            <video
              autoPlay
              muted
              loop
              playsInline
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              style={{ objectPosition: 'center 75%' }}
              src="/hero-video.mov"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <img
                src="/sundays-logo.png"
                alt="Our Sundays"
                className="h-16 md:h-20 w-auto mb-4"
              />
              <p
                className="text-white/90 text-lg max-w-md"
                style={{ fontFamily: 'var(--font-nunito)', fontWeight: 300 }}
              >
                A women's community in Brighton & Hove
              </p>
            </div>
          </motion.div>

          {/* Feature Cards - Stacked */}
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.1 }}
              whileHover={{ scale: 1.02, y: -4 }}
              className="col-span-6 md:col-span-4 row-span-1 bg-white rounded-2xl p-5 shadow-sm hover:shadow-lg transition-all duration-300 flex items-center gap-4 cursor-pointer border border-[#f0e0d6]"
            >
              <span className="text-3xl">{feature.icon}</span>
              <span
                className="text-[#6b4f3a] text-sm font-medium"
                style={{ fontFamily: 'var(--font-nunito)' }}
              >
                {feature.title}
              </span>
            </motion.div>
          ))}

          {/* Quote Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            whileHover={{ scale: 1.01 }}
            className="col-span-12 md:col-span-4 row-span-2 bg-[#f4a574] rounded-3xl p-8 flex flex-col justify-center"
          >
            <p
              className="text-white text-xl md:text-2xl leading-relaxed"
              style={{ fontFamily: 'var(--font-indie-flower)' }}
            >
              "Life begins at the end of your comfort zone."
            </p>
          </motion.div>

          {/* Events Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="col-span-12 md:col-span-8 row-span-3 bg-white rounded-3xl p-6 shadow-sm border border-[#f0e0d6]"
          >
            <div className="flex justify-between items-center mb-6">
              <h2
                className="text-[#6b4f3a] text-2xl"
                style={{ fontFamily: 'var(--font-cormorant)' }}
              >
                Upcoming Events
              </h2>
              <Link
                href="/events"
                className="text-[#f4a574] text-sm hover:text-[#d4956a] transition-colors"
                style={{ fontFamily: 'var(--font-nunito)' }}
              >
                View all →
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {upcomingEvents.map((event, index) => (
                <motion.div
                  key={event.id}
                  whileHover={{ scale: 1.02, backgroundColor: '#faf1ec' }}
                  className="p-4 rounded-xl bg-[#fdf8f4] cursor-pointer transition-colors"
                >
                  <Link href="/events">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3
                          className="text-[#6b4f3a] text-sm font-medium mb-1"
                          style={{ fontFamily: 'var(--font-nunito)' }}
                        >
                          {event.title}
                        </h3>
                        <p className="text-[#a68b76] text-xs">
                          {event.date} · {event.time}
                        </p>
                      </div>
                      <span className="text-xs px-2 py-1 rounded-full bg-[#f4a574]/10 text-[#f4a574]">
                        {event.type}
                      </span>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Retreat CTA Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            whileHover={{ scale: 1.02 }}
            className="col-span-12 md:col-span-4 row-span-3 relative rounded-3xl overflow-hidden group"
          >
            <video
              autoPlay
              muted
              loop
              playsInline
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              style={{ objectPosition: 'center 70%' }}
              src="/retreat-video.mov"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/20" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
              <span
                className="text-white/70 text-xs tracking-[0.2em] uppercase mb-2"
                style={{ fontFamily: 'var(--font-nunito)' }}
              >
                Coming Soon
              </span>
              <h3
                className="text-white text-2xl md:text-3xl mb-4"
                style={{ fontFamily: 'var(--font-cormorant)' }}
              >
                Our First Retreat
              </h3>
              <Link
                href="/retreat"
                className="bg-white/90 text-[#6b4f3a] px-5 py-2 rounded-full text-sm hover:bg-white transition-colors"
                style={{ fontFamily: 'var(--font-nunito)' }}
              >
                Learn More
              </Link>
            </div>
          </motion.div>

          {/* About Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            whileHover={{ scale: 1.01 }}
            className="col-span-12 md:col-span-6 row-span-2 bg-[#faf1ec] rounded-3xl p-8 flex flex-col justify-center"
          >
            <h3
              className="text-[#6b4f3a] text-2xl mb-4"
              style={{ fontFamily: 'var(--font-cormorant)' }}
            >
              About Us
            </h3>
            <p
              className="text-[#8b6f5c] text-sm leading-relaxed mb-4"
              style={{ fontFamily: 'var(--font-nunito)' }}
            >
              A community for women in Brighton & Hove to connect, try new things,
              and build meaningful friendships.
            </p>
            <Link
              href="/about"
              className="text-[#f4a574] text-sm hover:text-[#d4956a] transition-colors inline-flex items-center gap-2"
              style={{ fontFamily: 'var(--font-nunito)' }}
            >
              Learn more <span>→</span>
            </Link>
          </motion.div>

          {/* Instagram Card */}
          <motion.a
            href="https://www.instagram.com/oursun_days/?hl=en"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            whileHover={{ scale: 1.02, backgroundColor: '#f4a574' }}
            className="col-span-12 md:col-span-6 row-span-2 bg-gradient-to-br from-[#f4a574] to-[#e89660] rounded-3xl p-8 flex flex-col justify-center items-center text-center cursor-pointer transition-all duration-300"
          >
            <span className="text-white/80 text-sm mb-2" style={{ fontFamily: 'var(--font-nunito)' }}>
              Follow us on Instagram
            </span>
            <span
              className="text-white text-2xl"
              style={{ fontFamily: 'var(--font-cormorant)' }}
            >
              @oursun_days
            </span>
          </motion.a>

          {/* Second Quote */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8 }}
            className="col-span-12 row-span-1 bg-white rounded-2xl p-6 flex items-center justify-center border border-[#f0e0d6]"
          >
            <p
              className="text-[#8b6f5c] text-lg md:text-xl text-center"
              style={{ fontFamily: 'var(--font-indie-flower)' }}
            >
              "Surround yourself with those who lift you higher."
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
