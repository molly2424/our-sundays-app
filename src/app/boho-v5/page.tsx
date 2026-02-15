'use client';

import { motion } from 'framer-motion';
import { Libre_Baskerville, Source_Sans_3, Caveat } from 'next/font/google';

const libreBaskerville = Libre_Baskerville({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-libre',
  style: ['normal', 'italic'],
});

const sourceSans = Source_Sans_3({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-source-sans',
});

const caveat = Caveat({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-caveat',
});

const events = [
  { id: 1, title: 'Morning Pages & Coffee', date: 'Jan 19', location: 'The Flour Pot', note: 'Bring your journal!' },
  { id: 2, title: 'Coastal Sketching', date: 'Jan 26', location: 'Hove Lagoon', note: 'All skill levels' },
  { id: 3, title: 'Vintage Market Crawl', date: 'Feb 2', location: 'North Laine', note: 'Treasure hunting' },
  { id: 4, title: 'Storytelling Evening', date: 'Feb 9', location: 'The Basketmakers', note: 'Share your tale' },
];

const journalEntries = [
  {
    title: 'Find Your People',
    content: 'The best adventures are the ones shared with kindred spirits.',
    rotation: -2,
  },
  {
    title: 'Collect Moments',
    content: 'Every Sunday is a new page waiting to be written.',
    rotation: 1,
  },
  {
    title: 'Embrace the Journey',
    content: 'It\'s not about the destination, it\'s about who walks beside you.',
    rotation: -1,
  },
];

export default function BohoV5Page() {
  return (
    <div
      className={`${libreBaskerville.variable} ${sourceSans.variable} ${caveat.variable} min-h-screen relative`}
      style={{
        backgroundColor: '#F7F3ED',
        backgroundImage: `
          radial-gradient(circle at 20% 50%, rgba(196, 167, 125, 0.1) 0%, transparent 50%),
          radial-gradient(circle at 80% 80%, rgba(184, 92, 56, 0.05) 0%, transparent 40%)
        `,
      }}
    >
      {/* Paper texture overlay */}
      <div
        className="fixed inset-0 pointer-events-none z-50 opacity-40"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Hero Section with Torn Paper Edge */}
      <section className="relative h-[75vh] min-h-[550px]">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2 }}
          className="absolute inset-0"
        >
          <video
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
            style={{ objectPosition: 'center 75%' }}
            src="/hero-video.mov"
          />

          {/* Vintage photo overlay */}
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(to bottom, rgba(247, 243, 237, 0.1) 0%, rgba(247, 243, 237, 0.3) 70%, rgba(247, 243, 237, 1) 100%)',
            }}
          />

          {/* Sepia tint */}
          <div className="absolute inset-0 bg-[#C4A77D]/10 mix-blend-multiply" />
        </motion.div>

        {/* Torn paper edge */}
        <svg
          className="absolute bottom-0 w-full h-20 md:h-32"
          viewBox="0 0 1200 100"
          preserveAspectRatio="none"
        >
          <path
            d="M0,100 L0,20
               Q30,25 60,15 Q90,5 120,18 Q150,30 180,22 Q210,14 240,25
               Q270,35 300,20 Q330,5 360,15 Q390,25 420,18 Q450,10 480,22
               Q510,33 540,25 Q570,17 600,28 Q630,38 660,22 Q690,8 720,18
               Q750,28 780,20 Q810,12 840,25 Q870,37 900,22 Q930,8 960,18
               Q990,28 1020,15 Q1050,3 1080,18 Q1110,32 1140,20 Q1170,8 1200,15
               L1200,100 Z"
            fill="#F7F3ED"
          />
        </svg>

        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <div className="relative">
            {/* Tape effect top */}
            <div
              className="absolute -top-6 left-1/2 -translate-x-1/2 w-24 h-8 bg-[#C4A77D]/40 -rotate-3"
              style={{ clipPath: 'polygon(5% 0%, 95% 5%, 100% 100%, 0% 95%)' }}
            />
            <img
              src="/sundays-logo.png"
              alt="Our Sundays"
              className="h-36 md:h-52 lg:h-64 w-auto drop-shadow-md"
              style={{ filter: 'sepia(10%)' }}
            />
          </div>
        </motion.div>
      </section>

      {/* Handwritten Welcome */}
      <section className="px-6 py-16 md:py-24 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p
            className="text-4xl md:text-6xl lg:text-7xl text-[#8B6F5C]"
            style={{ fontFamily: 'var(--font-caveat)' }}
          >
            Welcome to your next chapter...
          </p>
        </motion.div>
      </section>

      {/* Journal Entries Section */}
      <section className="px-6 py-12 md:py-20 relative z-10">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {journalEntries.map((entry, index) => (
              <motion.div
                key={entry.title}
                initial={{ opacity: 0, y: 30, rotate: entry.rotation }}
                whileInView={{ opacity: 1, y: 0, rotate: entry.rotation }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                whileHover={{ rotate: 0, scale: 1.02 }}
                className="relative cursor-pointer"
              >
                {/* Lined paper effect */}
                <div
                  className="p-6 bg-[#FFFEF9] shadow-md relative overflow-hidden"
                  style={{
                    backgroundImage: `
                      repeating-linear-gradient(
                        transparent,
                        transparent 27px,
                        #E8DDD4 27px,
                        #E8DDD4 28px
                      )
                    `,
                    backgroundPosition: '0 20px',
                  }}
                >
                  {/* Red margin line */}
                  <div className="absolute left-8 top-0 bottom-0 w-px bg-[#B85C38]/30" />

                  {/* Tape corners */}
                  <div
                    className="absolute -top-1 -left-1 w-10 h-10 bg-[#C4A77D]/50 rotate-45"
                    style={{ clipPath: 'polygon(0 0, 100% 0, 0 100%)' }}
                  />
                  <div
                    className="absolute -top-1 -right-1 w-10 h-10 bg-[#C4A77D]/40 -rotate-45"
                    style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%)' }}
                  />

                  <div className="pl-6">
                    <h3
                      className="text-2xl text-[#3C3632] mb-3"
                      style={{ fontFamily: 'var(--font-caveat)', fontWeight: 600 }}
                    >
                      {entry.title}
                    </h3>
                    <p
                      className="text-[#8B6F5C] leading-relaxed"
                      style={{ fontFamily: 'var(--font-source-sans)' }}
                    >
                      {entry.content}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About - Book Style */}
      <section className="px-6 py-16 md:py-24 relative z-10">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2
              className="text-3xl md:text-5xl text-[#3C3632] mb-8"
              style={{ fontFamily: 'var(--font-libre)' }}
            >
              Our Story
            </h2>
            <p
              className="text-lg text-[#8B6F5C] leading-loose"
              style={{ fontFamily: 'var(--font-libre)', fontStyle: 'italic' }}
            >
              We're a collective of wanderers, dreamers, and seekers—women in Brighton
              who believe that the best memories are made when you step outside your front door
              and into a community that feels like home.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Events as Polaroids */}
      <section className="px-6 py-16 md:py-24 relative z-10 overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl text-center mb-16 text-[#3C3632]"
            style={{ fontFamily: 'var(--font-libre)' }}
          >
            Upcoming Adventures
          </motion.h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {events.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 30, rotate: (index % 2 === 0 ? -3 : 3) }}
                whileInView={{ opacity: 1, y: 0, rotate: (index % 2 === 0 ? -3 : 3) }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ rotate: 0, y: -5 }}
                className="cursor-pointer group"
              >
                {/* Polaroid frame */}
                <div className="bg-white p-3 pb-12 shadow-lg relative">
                  {/* Photo area */}
                  <div className="aspect-square bg-gradient-to-br from-[#E8DDD4] to-[#C4A77D]/30 mb-3 relative overflow-hidden">
                    {/* Placeholder pattern */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-4xl opacity-30">📸</span>
                    </div>

                    {/* Date stamp */}
                    <div
                      className="absolute bottom-2 right-2 px-2 py-1 bg-[#B85C38] text-white text-xs tracking-wider"
                      style={{ fontFamily: 'var(--font-source-sans)', fontWeight: 600 }}
                    >
                      {event.date}
                    </div>
                  </div>

                  {/* Handwritten caption */}
                  <div className="space-y-1">
                    <h3
                      className="text-lg text-[#3C3632] group-hover:text-[#B85C38] transition-colors"
                      style={{ fontFamily: 'var(--font-caveat)', fontWeight: 600 }}
                    >
                      {event.title}
                    </h3>
                    <p
                      className="text-xs text-[#8B6F5C]"
                      style={{ fontFamily: 'var(--font-source-sans)' }}
                    >
                      {event.location}
                    </p>
                  </div>

                  {/* Sticky note */}
                  <div
                    className="absolute -bottom-4 -right-2 w-20 h-16 bg-[#F7E896] shadow-sm p-2 rotate-6"
                    style={{ clipPath: 'polygon(0 0, 100% 5%, 95% 100%, 5% 95%)' }}
                  >
                    <p
                      className="text-xs text-[#3C3632]"
                      style={{ fontFamily: 'var(--font-caveat)' }}
                    >
                      {event.note}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote on Sticky Note */}
      <section className="px-6 py-16 md:py-24 relative z-10">
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, rotate: -2 }}
            whileInView={{ opacity: 1, rotate: -2 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Sticky note */}
            <div
              className="bg-[#F7E896] p-8 md:p-12 shadow-lg relative"
              style={{
                clipPath: 'polygon(2% 0%, 100% 2%, 98% 100%, 0% 97%)',
              }}
            >
              {/* Tape at top */}
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-16 h-6 bg-[#C4A77D]/60 rotate-1" />

              <p
                className="text-2xl md:text-3xl text-[#3C3632] text-center leading-relaxed"
                style={{ fontFamily: 'var(--font-caveat)' }}
              >
                "The best stories are written with friends by your side and sunshine in your heart."
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Timeline */}
      <section className="px-6 py-16 md:py-24 relative z-10">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl text-center mb-16 text-[#3C3632]"
            style={{ fontFamily: 'var(--font-libre)' }}
          >
            How It Works
          </motion.h2>

          <div className="relative">
            {/* Dotted line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-0 border-l-2 border-dashed border-[#C4A77D]/50 -translate-x-1/2" />

            {[
              { step: '01', title: 'Follow Along', desc: 'Join us on Instagram for updates' },
              { step: '02', title: 'Pick an Event', desc: 'Choose what sparks your interest' },
              { step: '03', title: 'Show Up', desc: 'Come as you are, leave as friends' },
            ].map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className={`relative flex items-center gap-8 mb-12 ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
              >
                <div className={`flex-1 ${index % 2 === 0 ? 'text-right' : 'text-left'}`}>
                  <span
                    className="text-5xl text-[#C4A77D]"
                    style={{ fontFamily: 'var(--font-caveat)', fontWeight: 700 }}
                  >
                    {item.step}
                  </span>
                  <h3
                    className="text-xl text-[#3C3632] mt-2"
                    style={{ fontFamily: 'var(--font-libre)', fontWeight: 700 }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="text-[#8B6F5C] mt-1"
                    style={{ fontFamily: 'var(--font-source-sans)' }}
                  >
                    {item.desc}
                  </p>
                </div>

                {/* Center dot */}
                <div className="w-4 h-4 rounded-full bg-[#B85C38] border-4 border-[#F7F3ED] z-10" />

                <div className="flex-1" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA - Stamp Style */}
      <section className="px-6 py-24 md:py-32 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2
              className="text-4xl md:text-5xl text-[#3C3632] mb-6"
              style={{ fontFamily: 'var(--font-libre)' }}
            >
              Start Your Story
            </h2>
            <p
              className="text-lg text-[#8B6F5C] mb-10 max-w-xl mx-auto"
              style={{ fontFamily: 'var(--font-source-sans)' }}
            >
              Every adventure starts with a single step. Follow us on Instagram to begin yours.
            </p>

            <motion.a
              href="https://www.instagram.com/oursun_days/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05, rotate: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-3 px-10 py-4 border-4 border-[#B85C38] text-[#B85C38] rounded-lg text-lg tracking-wider uppercase hover:bg-[#B85C38] hover:text-white transition-all relative overflow-hidden group"
              style={{ fontFamily: 'var(--font-source-sans)', fontWeight: 600 }}
            >
              {/* Worn edges effect */}
              <span className="relative z-10">@oursun_days</span>
              <svg className="w-5 h-5 relative z-10" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>

              {/* Postmark circle */}
              <div className="absolute -right-8 -bottom-8 w-24 h-24 border-4 border-[#B85C38]/30 rounded-full opacity-50 group-hover:opacity-100 transition-opacity" />
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-8 border-t border-[#C4A77D]/30 relative z-10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-[#8B6F5C]" style={{ fontFamily: 'var(--font-source-sans)' }}>
            © 2025 Our Sundays · Brighton & Hove
          </p>
          <p
            className="text-sm text-[#C4A77D]"
            style={{ fontFamily: 'var(--font-caveat)', fontSize: '1.1rem' }}
          >
            Every page is a new beginning ✧
          </p>
        </div>
      </footer>
    </div>
  );
}
