'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

const upcomingEvents = [
  {
    id: 1,
    title: 'Movie Night: The Housemaid',
    date: 'Thursday, January 8th',
    time: '8:30pm',
  },
  {
    id: 2,
    title: 'Community Walk',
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

export default function MinimalHomePage() {
  return (
    <div className="bg-[#faf8f6] min-h-screen">
      {/* Hero - Minimal Typography */}
      <section className="min-h-[80vh] flex flex-col items-center justify-center px-6 py-24">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2 }}
          className="text-center max-w-2xl"
        >
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-[#4a4a4a] text-5xl md:text-7xl lg:text-8xl font-light tracking-tight mb-8"
            style={{ fontFamily: 'var(--font-cormorant)' }}
          >
            Our Sundays
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-[#8a8a8a] text-lg md:text-xl leading-relaxed"
            style={{ fontFamily: 'var(--font-nunito)', fontWeight: 300 }}
          >
            A women's community for connection,<br />wellness & new beginnings
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="text-[#b0a090] text-sm mt-8 tracking-[0.2em]"
            style={{ fontFamily: 'var(--font-nunito)' }}
          >
            BRIGHTON & HOVE
          </motion.p>
        </motion.div>
      </section>

      {/* Divider Line */}
      <div className="max-w-[100px] mx-auto">
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          className="h-px bg-[#d0c8c0]"
        />
      </div>

      {/* About - Single Column */}
      <section className="max-w-xl mx-auto px-6 py-32 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p
            className="text-[#6a6a6a] text-lg md:text-xl leading-[1.9]"
            style={{ fontFamily: 'var(--font-nunito)', fontWeight: 300 }}
          >
            We create space for women to step outside their comfort zones,
            make meaningful connections, and experience the simple joy of
            being together. From yoga to walks, films to retreats.
          </p>
        </motion.div>
      </section>

      {/* Divider */}
      <div className="max-w-[100px] mx-auto">
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          className="h-px bg-[#d0c8c0]"
        />
      </div>

      {/* Quote */}
      <section className="max-w-3xl mx-auto px-6 py-32 text-center">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <p
            className="text-[#7a7a7a] text-2xl md:text-4xl leading-relaxed"
            style={{ fontFamily: 'var(--font-cormorant)', fontStyle: 'italic' }}
          >
            "Life begins at the end<br />of your comfort zone."
          </p>
        </motion.div>
      </section>

      {/* Divider */}
      <div className="max-w-[100px] mx-auto">
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          className="h-px bg-[#d0c8c0]"
        />
      </div>

      {/* Events - Minimal List */}
      <section className="max-w-xl mx-auto px-6 py-32">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <h2
            className="text-[#4a4a4a] text-2xl text-center mb-16"
            style={{ fontFamily: 'var(--font-cormorant)' }}
          >
            Upcoming
          </h2>

          <div className="space-y-12">
            {upcomingEvents.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link href="/events" className="block group text-center">
                  <h3
                    className="text-[#5a5a5a] text-xl mb-2 group-hover:text-[#9a8a7a] transition-colors"
                    style={{ fontFamily: 'var(--font-cormorant)' }}
                  >
                    {event.title}
                  </h3>
                  <p
                    className="text-[#a0a0a0] text-sm"
                    style={{ fontFamily: 'var(--font-nunito)', fontWeight: 300 }}
                  >
                    {event.date} — {event.time}
                  </p>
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
              className="text-[#9a8a7a] text-sm tracking-[0.15em] hover:text-[#6a6a6a] transition-colors"
              style={{ fontFamily: 'var(--font-nunito)' }}
            >
              VIEW ALL EVENTS
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Divider */}
      <div className="max-w-[100px] mx-auto">
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          className="h-px bg-[#d0c8c0]"
        />
      </div>

      {/* Retreat - Minimal */}
      <section className="max-w-xl mx-auto px-6 py-32 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span
            className="text-[#b0a090] text-xs tracking-[0.3em] block mb-6"
            style={{ fontFamily: 'var(--font-nunito)' }}
          >
            COMING SOON
          </span>
          <h2
            className="text-[#4a4a4a] text-3xl md:text-4xl mb-6"
            style={{ fontFamily: 'var(--font-cormorant)' }}
          >
            Our First Retreat
          </h2>
          <p
            className="text-[#8a8a8a] text-base leading-relaxed mb-10"
            style={{ fontFamily: 'var(--font-nunito)', fontWeight: 300 }}
          >
            An unforgettable weekend of connection,<br />wellness, and adventure.
          </p>
          <Link
            href="/retreat"
            className="inline-block text-[#9a8a7a] text-sm tracking-[0.15em] pb-1 border-b border-[#c0b8b0] hover:text-[#6a6a6a] hover:border-[#8a8a8a] transition-colors"
            style={{ fontFamily: 'var(--font-nunito)' }}
          >
            DISCOVER MORE
          </Link>
        </motion.div>
      </section>

      {/* Divider */}
      <div className="max-w-[100px] mx-auto">
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          className="h-px bg-[#d0c8c0]"
        />
      </div>

      {/* What We Offer */}
      <section className="max-w-3xl mx-auto px-6 py-32">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-16 text-center"
        >
          {[
            { title: 'Connect', desc: 'Make meaningful friendships' },
            { title: 'Explore', desc: 'Try something new' },
            { title: 'Belong', desc: 'Find your community' },
          ].map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
            >
              <h3
                className="text-[#5a5a5a] text-xl mb-3"
                style={{ fontFamily: 'var(--font-cormorant)' }}
              >
                {item.title}
              </h3>
              <p
                className="text-[#a0a0a0] text-sm"
                style={{ fontFamily: 'var(--font-nunito)', fontWeight: 300 }}
              >
                {item.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Divider */}
      <div className="max-w-[100px] mx-auto">
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          className="h-px bg-[#d0c8c0]"
        />
      </div>

      {/* Instagram - Minimal */}
      <section className="max-w-xl mx-auto px-6 py-32 text-center">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <p
            className="text-[#a0a0a0] text-sm mb-4"
            style={{ fontFamily: 'var(--font-nunito)', fontWeight: 300 }}
          >
            Follow along
          </p>
          <a
            href="https://www.instagram.com/oursun_days/?hl=en"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#5a5a5a] text-2xl hover:text-[#9a8a7a] transition-colors"
            style={{ fontFamily: 'var(--font-cormorant)' }}
          >
            @oursun_days
          </a>
        </motion.div>
      </section>

      {/* Footer Spacer */}
      <div className="h-16" />
    </div>
  );
}
