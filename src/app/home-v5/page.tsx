'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import Link from 'next/link';
import { useRef } from 'react';

const upcomingEvents = [
  {
    id: 1,
    title: 'Movie Night: The Housemaid',
    date: 'Thursday, January 8th',
    time: '8:30pm',
  },
  {
    id: 2,
    title: 'Murmuration Walk',
    date: 'Sunday, January 11th',
    time: '3:20pm',
  },
  {
    id: 3,
    title: 'Yoga & Hot Chocolate',
    date: 'Sunday, January 18th',
    time: '12pm',
  },
];

export default function ImmersiveHomePage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  return (
    <div ref={containerRef} className="bg-[#0a0a0a]">
      {/* Section 1: Full Viewport Hero */}
      <section className="h-screen relative overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          style={{ objectPosition: 'center 75%' }}
          src="/hero-video.mov"
        />
        <div className="absolute inset-0 bg-black/40" />

        {/* Parallax Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2 }}
          className="absolute inset-0 flex flex-col items-center justify-center"
        >
          <img
            src="/sundays-logo.png"
            alt="Our Sundays"
            className="h-24 md:h-40 lg:h-48 w-auto mb-6"
          />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-white/80 text-lg md:text-xl text-center px-6"
            style={{ fontFamily: 'var(--font-nunito)', fontWeight: 300 }}
          >
            A women's community in Brighton & Hove
          </motion.p>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="flex flex-col items-center"
          >
            <span
              className="text-white/50 text-xs tracking-[0.3em] mb-4"
              style={{ fontFamily: 'var(--font-nunito)' }}
            >
              SCROLL
            </span>
            <div className="w-px h-12 bg-gradient-to-b from-white/50 to-transparent" />
          </motion.div>
        </motion.div>
      </section>

      {/* Section 2: About - Text Reveal */}
      <section className="min-h-screen flex items-center justify-center px-6 py-32 bg-[#fdf8f4]">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-20%' }}
          transition={{ duration: 1 }}
          className="max-w-3xl text-center"
        >
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-[#6b4f3a] text-4xl md:text-6xl lg:text-7xl mb-12"
            style={{ fontFamily: 'var(--font-cormorant)' }}
          >
            Building meaningful
            <br />connections together
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-[#8b6f5c] text-lg md:text-xl leading-relaxed"
            style={{ fontFamily: 'var(--font-nunito)', fontWeight: 300 }}
          >
            We create space for women to step outside their comfort zones,
            make meaningful friendships, and experience the simple joy of
            being together. From yoga to sunset walks, movie nights to wellness retreats.
          </motion.p>
        </motion.div>
      </section>

      {/* Section 3: Quote - Full Viewport */}
      <section className="h-screen flex items-center justify-center bg-[#f4a574] relative overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-30%' }}
          transition={{ duration: 0.8 }}
          className="text-center px-6"
        >
          <p
            className="text-white text-3xl md:text-5xl lg:text-6xl leading-relaxed max-w-4xl"
            style={{ fontFamily: 'var(--font-cormorant)', fontStyle: 'italic' }}
          >
            "Life begins at the end
            <br />of your comfort zone."
          </p>
        </motion.div>

        {/* Decorative Elements */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
      </section>

      {/* Section 4: Events - Staggered Cards */}
      <section className="min-h-screen py-32 px-6 bg-[#fdf8f4]">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <span
              className="text-[#d4956a] text-sm tracking-[0.3em] uppercase block mb-4"
              style={{ fontFamily: 'var(--font-nunito)' }}
            >
              What's Next
            </span>
            <h2
              className="text-[#6b4f3a] text-4xl md:text-5xl"
              style={{ fontFamily: 'var(--font-cormorant)' }}
            >
              Upcoming Events
            </h2>
          </motion.div>

          <div className="space-y-8">
            {upcomingEvents.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-10%' }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Link href="/events" className="block group">
                  <div className={`flex flex-col md:flex-row ${index % 2 === 1 ? 'md:flex-row-reverse' : ''} items-center gap-8 p-8 rounded-2xl bg-white hover:shadow-xl transition-shadow duration-500`}>
                    <div className="flex-1 text-center md:text-left">
                      <h3
                        className="text-[#6b4f3a] text-2xl md:text-3xl mb-3 group-hover:text-[#f4a574] transition-colors"
                        style={{ fontFamily: 'var(--font-cormorant)' }}
                      >
                        {event.title}
                      </h3>
                      <p
                        className="text-[#a68b76] text-base"
                        style={{ fontFamily: 'var(--font-nunito)' }}
                      >
                        {event.date} · {event.time}
                      </p>
                    </div>
                    <div className="w-16 h-16 rounded-full bg-[#f4a574]/10 flex items-center justify-center group-hover:bg-[#f4a574] transition-colors">
                      <span className="text-[#f4a574] group-hover:text-white transition-colors text-2xl">
                        →
                      </span>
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
            className="text-center mt-16"
          >
            <Link
              href="/events"
              className="inline-block text-[#6b4f3a] text-lg border-b-2 border-[#6b4f3a] pb-2 hover:text-[#f4a574] hover:border-[#f4a574] transition-colors"
              style={{ fontFamily: 'var(--font-nunito)' }}
            >
              View All Events
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Section 5: Retreat - Full Viewport Video */}
      <section className="h-screen relative overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          style={{ objectPosition: 'center 70%' }}
          src="/retreat-video.mov"
        />
        <div className="absolute inset-0 bg-black/50" />

        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-20%' }}
            transition={{ duration: 0.8 }}
          >
            <span
              className="text-white/60 text-sm tracking-[0.3em] uppercase block mb-6"
              style={{ fontFamily: 'var(--font-nunito)' }}
            >
              Coming Soon
            </span>
            <h2
              className="text-white text-5xl md:text-7xl lg:text-8xl mb-8"
              style={{ fontFamily: 'var(--font-cormorant)' }}
            >
              Our First Retreat
            </h2>
            <p
              className="text-white/80 text-lg md:text-xl max-w-xl mx-auto mb-12"
              style={{ fontFamily: 'var(--font-nunito)', fontWeight: 300 }}
            >
              An unforgettable weekend of connection, wellness, and adventure
            </p>
            <Link
              href="/retreat"
              className="inline-block bg-white text-[#6b4f3a] px-10 py-5 text-lg tracking-wide hover:bg-[#f4a574] hover:text-white transition-colors"
              style={{ fontFamily: 'var(--font-nunito)' }}
            >
              Discover More
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Section 6: Values - Fade In Grid */}
      <section className="min-h-screen py-32 px-6 bg-[#fdf8f4] flex items-center">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-16"
          >
            {[
              {
                title: 'Connect',
                desc: 'Form genuine friendships with like-minded women who get you.',
              },
              {
                title: 'Explore',
                desc: 'Try new experiences and step outside your comfort zone.',
              },
              {
                title: 'Belong',
                desc: 'Find your place in a supportive, welcoming community.',
              },
            ].map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                className="text-center"
              >
                <h3
                  className="text-[#6b4f3a] text-3xl md:text-4xl mb-6"
                  style={{ fontFamily: 'var(--font-cormorant)' }}
                >
                  {value.title}
                </h3>
                <p
                  className="text-[#8b6f5c] text-base leading-relaxed"
                  style={{ fontFamily: 'var(--font-nunito)', fontWeight: 300 }}
                >
                  {value.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Section 7: Final CTA - Bold */}
      <section className="h-screen flex items-center justify-center bg-[#6b4f3a] relative overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-center px-6"
        >
          <h2
            className="text-white text-4xl md:text-6xl lg:text-7xl mb-8"
            style={{ fontFamily: 'var(--font-cormorant)' }}
          >
            Ready to join us?
          </h2>
          <p
            className="text-white/70 text-lg md:text-xl mb-12 max-w-lg mx-auto"
            style={{ fontFamily: 'var(--font-nunito)', fontWeight: 300 }}
          >
            Follow along on Instagram for updates, events, and inspiration
          </p>
          <a
            href="https://www.instagram.com/oursun_days/?hl=en"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-[#f4a574] text-white px-12 py-5 text-lg tracking-wide hover:bg-white hover:text-[#6b4f3a] transition-colors"
            style={{ fontFamily: 'var(--font-nunito)' }}
          >
            @oursun_days
          </a>
        </motion.div>

        {/* Decorative */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#f4a574]/20 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#f4a574]/20 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />
      </section>
    </div>
  );
}
