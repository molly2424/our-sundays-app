'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

/**
 * V9: SEA GLASS
 * Aesthetic: Ethereal, translucent, dreamy. Soft gradients like tumbled glass.
 * Typography: Fraunces (variable, optical) + Sora (modern geometric)
 * Palette: Sea glass greens, frosted blues, soft lavender, pearl white, warm sand
 * Vibe: A collection of beach treasures, light filtering through waves
 */

const events = [
  { id: 1, title: 'Movie Night: The Housemaid', date: 'Jan 8', time: '8:30pm', tag: 'Social', color: '#B8C9C0' },
  { id: 2, title: 'Murmuration Walk', date: 'Jan 11', time: '3:20pm', tag: 'Outdoors', color: '#C4D4E0' },
  { id: 3, title: 'Yoga & Hot Chocolate', date: 'Jan 18', time: '12pm', tag: 'Wellness', color: '#D4C4D0' },
  { id: 4, title: 'Sunset Yoga', date: 'Jan 25', time: '3:30pm', tag: 'Wellness', color: '#E0D4C4' },
];

export default function SeaGlassHomePage() {
  return (
    <div className="bg-[#FAFBFC] min-h-screen overflow-hidden">
      {/* Ethereal gradient background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-[#E8F0EC] via-[#F5F8FA] to-[#F0EBF0]" />
        {/* Floating sea glass orbs */}
        <motion.div
          animate={{
            y: [0, -20, 0],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[20%] left-[15%] w-64 h-64 rounded-full bg-gradient-to-br from-[#B8C9C0]/40 to-transparent blur-3xl"
        />
        <motion.div
          animate={{
            y: [0, 20, 0],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="absolute top-[50%] right-[10%] w-80 h-80 rounded-full bg-gradient-to-tl from-[#C4D4E0]/30 to-transparent blur-3xl"
        />
        <motion.div
          animate={{
            y: [0, -15, 0],
            opacity: [0.25, 0.45, 0.25],
          }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 4 }}
          className="absolute bottom-[20%] left-[40%] w-72 h-72 rounded-full bg-gradient-to-tr from-[#D4C4D0]/30 to-transparent blur-3xl"
        />
      </div>

      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center px-6">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2 }}
          >
            {/* Decorative sea glass shapes */}
            <div className="flex justify-center gap-3 mb-10">
              {[
                { color: '#B8C9C0', size: 'w-4 h-6', rotate: -15 },
                { color: '#C4D4E0', size: 'w-3 h-5', rotate: 10 },
                { color: '#D4C4D0', size: 'w-5 h-4', rotate: -5 },
                { color: '#E0D4C4', size: 'w-3 h-6', rotate: 20 },
                { color: '#B8C9C0', size: 'w-4 h-5', rotate: -10 },
              ].map((glass, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 0.6, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  className={`${glass.size} rounded-full`}
                  style={{
                    background: glass.color,
                    transform: `rotate(${glass.rotate}deg)`,
                    borderRadius: '60% 40% 50% 50%',
                  }}
                />
              ))}
            </div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-[#4A5A52] text-6xl md:text-8xl lg:text-9xl"
              style={{ fontFamily: 'Fraunces, Georgia, serif', fontWeight: 300 }}
            >
              Our Sundays
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="text-[#7A8A82] text-lg md:text-xl mt-8 max-w-xl mx-auto"
              style={{ fontFamily: 'Sora, sans-serif', fontWeight: 300 }}
            >
              Where women gather to connect, explore & find their light
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="mt-12"
            >
              <span
                className="text-[#9AA9A0] text-sm tracking-[0.5em]"
                style={{ fontFamily: 'Sora, sans-serif' }}
              >
                BRIGHTON & HOVE
              </span>
            </motion.div>
          </motion.div>
        </div>

        {/* Floating Video Card */}
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 w-[85%] max-w-3xl"
        >
          <div
            className="relative rounded-[32px] overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0.4) 100%)',
              backdropFilter: 'blur(20px)',
              boxShadow: '0 8px 60px rgba(138, 168, 158, 0.15), inset 0 1px 1px rgba(255,255,255,0.8)',
              padding: '12px',
            }}
          >
            <video
              autoPlay
              muted
              loop
              playsInline
              className="w-full aspect-[2.5/1] object-cover rounded-[24px]"
              style={{ objectPosition: 'center 75%' }}
              src="/hero-video.mov"
            />
          </div>
        </motion.div>
      </section>

      {/* Spacer */}
      <div className="h-[20vh]" />

      {/* About - Frosted Glass Cards */}
      <section className="relative py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Connect', icon: '◯', desc: 'Build friendships that last beyond the moment' },
              { title: 'Explore', icon: '◇', desc: 'Step outside your comfort zone together' },
              { title: 'Belong', icon: '△', desc: 'Find your community by the sea' },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="relative group cursor-pointer"
              >
                <div
                  className="absolute inset-0 rounded-[28px] transition-all duration-500 group-hover:scale-105"
                  style={{
                    background: 'linear-gradient(135deg, rgba(184, 201, 192, 0.3) 0%, rgba(196, 212, 224, 0.2) 100%)',
                    filter: 'blur(40px)',
                  }}
                />
                <div
                  className="relative p-10 rounded-[28px]"
                  style={{
                    background: 'linear-gradient(135deg, rgba(255,255,255,0.7) 0%, rgba(255,255,255,0.4) 100%)',
                    backdropFilter: 'blur(20px)',
                    border: '1px solid rgba(255,255,255,0.5)',
                  }}
                >
                  <span className="text-[#9AA9A0] text-3xl block mb-6">{item.icon}</span>
                  <h3
                    className="text-[#4A5A52] text-2xl mb-4"
                    style={{ fontFamily: 'Fraunces, Georgia, serif', fontWeight: 400 }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="text-[#7A8A82]"
                    style={{ fontFamily: 'Sora, sans-serif', fontWeight: 300 }}
                  >
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote */}
      <section className="py-32 px-6">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center"
        >
          <div className="relative inline-block">
            <div
              className="absolute -inset-8 rounded-full opacity-50"
              style={{
                background: 'radial-gradient(circle, rgba(184, 201, 192, 0.4) 0%, transparent 70%)',
              }}
            />
            <p
              className="relative text-[#4A5A52] text-3xl md:text-5xl leading-relaxed"
              style={{ fontFamily: 'Fraunces, Georgia, serif', fontWeight: 300, fontStyle: 'italic' }}
            >
              "Life begins at the end
              <br />
              <span className="text-[#9AA9A0]">of your comfort zone"</span>
            </p>
          </div>
        </motion.div>
      </section>

      {/* Events - Sea Glass Collection */}
      <section className="py-32 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2
              className="text-[#4A5A52] text-4xl md:text-5xl"
              style={{ fontFamily: 'Fraunces, Georgia, serif', fontWeight: 300 }}
            >
              Upcoming Gatherings
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {events.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.03 }}
              >
                <Link href="/events">
                  <div
                    className="relative p-8 rounded-[24px] overflow-hidden group cursor-pointer"
                    style={{
                      background: `linear-gradient(135deg, ${event.color}40 0%, ${event.color}20 100%)`,
                      border: `1px solid ${event.color}50`,
                    }}
                  >
                    {/* Shimmer effect on hover */}
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                      style={{
                        background: `linear-gradient(135deg, transparent 0%, ${event.color}30 50%, transparent 100%)`,
                      }}
                    />

                    <div className="relative">
                      <span
                        className="text-[#7A8A82] text-xs tracking-[0.2em] uppercase"
                        style={{ fontFamily: 'Sora, sans-serif' }}
                      >
                        {event.tag}
                      </span>
                      <h3
                        className="text-[#4A5A52] text-xl md:text-2xl mt-4"
                        style={{ fontFamily: 'Fraunces, Georgia, serif', fontWeight: 400 }}
                      >
                        {event.title}
                      </h3>
                      <div className="flex items-center gap-4 mt-4">
                        <span
                          className="text-[#7A8A82] text-sm"
                          style={{ fontFamily: 'Sora, sans-serif' }}
                        >
                          {event.date}
                        </span>
                        <span className="w-1 h-1 rounded-full bg-[#9AA9A0]" />
                        <span
                          className="text-[#7A8A82] text-sm"
                          style={{ fontFamily: 'Sora, sans-serif' }}
                        >
                          {event.time}
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link
              href="/events"
              className="inline-block text-[#7A8A82] hover:text-[#4A5A52] transition-colors"
              style={{ fontFamily: 'Sora, sans-serif', letterSpacing: '0.1em' }}
            >
              View all events →
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Retreat */}
      <section className="py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative rounded-[40px] overflow-hidden"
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
            <div
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(135deg, rgba(74, 90, 82, 0.85) 0%, rgba(74, 90, 82, 0.6) 100%)',
              }}
            />

            <div className="relative z-10 p-12 md:p-20 text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                {/* Sea glass decoration */}
                <div className="flex justify-center gap-2 mb-8">
                  {['#B8C9C0', '#C4D4E0', '#D4C4D0'].map((color, i) => (
                    <div
                      key={i}
                      className="w-3 h-4 rounded-full opacity-60"
                      style={{
                        background: color,
                        borderRadius: '50% 50% 50% 50%',
                        transform: `rotate(${(i - 1) * 15}deg)`,
                      }}
                    />
                  ))}
                </div>

                <span
                  className="text-white/60 text-xs tracking-[0.4em] uppercase block mb-4"
                  style={{ fontFamily: 'Sora, sans-serif' }}
                >
                  Coming Soon
                </span>
                <h2
                  className="text-white text-4xl md:text-6xl mb-6"
                  style={{ fontFamily: 'Fraunces, Georgia, serif', fontWeight: 300 }}
                >
                  Our First Retreat
                </h2>
                <p
                  className="text-white/80 text-lg max-w-md mx-auto mb-10"
                  style={{ fontFamily: 'Sora, sans-serif', fontWeight: 300 }}
                >
                  A weekend of deep connection and coastal serenity
                </p>
                <Link
                  href="/retreat"
                  className="inline-block px-10 py-4 rounded-full transition-all hover:scale-105"
                  style={{
                    background: 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.7) 100%)',
                    color: '#4A5A52',
                    fontFamily: 'Sora, sans-serif',
                  }}
                >
                  Discover More
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Instagram */}
      <section className="py-32 px-6 text-center">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <div className="flex justify-center gap-2 mb-8">
            {[...Array(7)].map((_, i) => (
              <motion.div
                key={i}
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 2, delay: i * 0.2, repeat: Infinity }}
                className="w-2 h-3 rounded-full"
                style={{
                  background: ['#B8C9C0', '#C4D4E0', '#D4C4D0', '#E0D4C4'][i % 4],
                  opacity: 0.5,
                  borderRadius: '50%',
                }}
              />
            ))}
          </div>
          <p
            className="text-[#9AA9A0] text-sm mb-4"
            style={{ fontFamily: 'Sora, sans-serif' }}
          >
            Follow our journey
          </p>
          <a
            href="https://www.instagram.com/oursun_days/?hl=en"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#4A5A52] text-2xl md:text-3xl hover:text-[#7A8A82] transition-colors"
            style={{ fontFamily: 'Fraunces, Georgia, serif', fontWeight: 300 }}
          >
            @oursun_days
          </a>
        </motion.div>
      </section>
    </div>
  );
}
