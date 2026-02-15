'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Calendar, Users, Heart, ArrowRight, Sparkles, Leaf, Sun } from 'lucide-react';
import { Playfair_Display, Nunito_Sans, Caveat } from 'next/font/google';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
});

const nunito = Nunito_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
});

const caveat = Caveat({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
});

const upcomingEvents = [
  {
    id: 1,
    title: 'Movie Night: The Housemaid',
    date: 'Thursday, January 8th',
    time: '8:30pm',
    type: 'Social',
    status: 'Message for details',
  },
  {
    id: 2,
    title: 'Community Walk',
    date: 'Sunday, January 11th',
    time: '3:20pm - 4pm',
    type: 'Outdoors',
    description: 'Sunset & murmuration together',
    status: 'Open',
  },
  {
    id: 3,
    title: 'Yoga & Hot Chocolate',
    date: 'Sunday, January 18th',
    time: '12pm - 1pm',
    type: 'Wellness',
    partner: 'Studio Sense Yoga',
    status: 'Sold Out',
  },
];

const features = [
  {
    icon: Users,
    title: 'Make New Friends',
    description: 'Connect with like-minded women in a welcoming, judgement-free space.',
    accent: 'terracotta',
  },
  {
    icon: Sparkles,
    title: 'Try New Things',
    description: 'From yoga to movie nights, community walks to creative workshops.',
    accent: 'olive',
  },
  {
    icon: Heart,
    title: 'Build Community',
    description: 'Be part of something special growing right here in Brighton & Hove.',
    accent: 'ochre',
  },
];

export default function Variant2Page() {
  return (
    <div className={`min-h-screen bg-[#FEF9F3] ${nunito.className}`}>
      {/* Paper texture overlay */}
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.03] z-50"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-[#FEF9F3]/90 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-6 py-5">
          <div className="flex items-center justify-between">
            <Link href="/variant-2" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-[#BC6C25] flex items-center justify-center">
                <Sun className="w-5 h-5 text-[#FEF9F3]" />
              </div>
              <span className={`text-2xl text-[#3D405B] ${playfair.className}`}>
                our sundays
              </span>
            </Link>
            <div className="hidden md:flex items-center gap-8">
              {['Events', 'Gallery', 'Retreat', 'About'].map((item) => (
                <Link
                  key={item}
                  href="#"
                  className="text-[#6B705C] hover:text-[#BC6C25] transition-colors"
                >
                  {item}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        {/* Floating botanical elements */}
        <motion.div
          animate={{ y: [-15, 15, -15], rotate: [0, 5, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-32 right-20 text-[#606C38]/20 hidden lg:block"
        >
          <Leaf className="w-32 h-32" />
        </motion.div>
        <motion.div
          animate={{ y: [10, -10, 10], rotate: [0, -5, 0] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute bottom-40 left-20 text-[#DDA15E]/20 hidden lg:block"
        >
          <Leaf className="w-24 h-24 rotate-45" />
        </motion.div>

        <div className="relative z-10 max-w-6xl mx-auto px-6 py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="max-w-3xl mx-auto text-center"
          >
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className={`inline-block text-[#BC6C25] text-2xl mb-4 ${caveat.className}`}
            >
              ~ Brighton & Hove ~
            </motion.span>

            <h1 className={`text-5xl md:text-7xl text-[#3D405B] leading-[1.2] mb-6 ${playfair.className}`}>
              whats coming up
              <span className={`block italic text-[#BC6C25] ${playfair.className}`}>this month</span>
            </h1>

            <p className="text-lg text-[#6B705C] max-w-xl mx-auto mb-8 leading-relaxed">
              A community for women to meet, connect, make new friends,
              try new things & get out of their comfort zones.
            </p>

            {/* Hand-drawn style underline */}
            <svg className="w-48 h-4 mx-auto mb-8" viewBox="0 0 200 20">
              <motion.path
                d="M5 15 Q 50 5, 100 12 T 195 10"
                stroke="#BC6C25"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.5, delay: 0.5 }}
              />
            </svg>

            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/events"
                className="inline-flex items-center gap-2 bg-[#BC6C25] text-[#FEF9F3] px-8 py-4 rounded-full hover:bg-[#9B2226] transition-colors"
                style={{ borderRadius: '255px 15px 225px 15px/15px 225px 15px 255px' }}
              >
                View Events
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 border-2 border-[#BC6C25] text-[#BC6C25] px-8 py-4 rounded-full hover:bg-[#BC6C25] hover:text-[#FEF9F3] transition-colors"
                style={{ borderRadius: '15px 225px 15px 255px/255px 15px 225px 15px' }}
              >
                Learn More
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Wavy divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-20">
            <path
              d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V120H0Z"
              fill="#F5EBE0"
            />
          </svg>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-[#F5EBE0]">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className={`text-[#BC6C25] text-2xl ${caveat.className}`}>
              Why join us?
            </span>
            <h2 className={`text-4xl md:text-5xl text-[#3D405B] mt-2 ${playfair.className}`}>
              Our <span className="italic">Sundays</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30, rotate: -2 }}
                whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, type: 'spring', stiffness: 100 }}
                className="relative bg-[#FEF9F3] p-8 shadow-lg"
                style={{ borderRadius: '255px 15px 225px 15px/15px 225px 15px 255px' }}
              >
                {/* Washi tape decoration */}
                <div
                  className={`absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-6 ${
                    feature.accent === 'terracotta' ? 'bg-[#BC6C25]/60' :
                    feature.accent === 'olive' ? 'bg-[#606C38]/60' : 'bg-[#DDA15E]/60'
                  }`}
                  style={{ transform: 'translateX(-50%) rotate(-2deg)' }}
                />

                <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-6 ${
                  feature.accent === 'terracotta' ? 'bg-[#BC6C25]/20' :
                  feature.accent === 'olive' ? 'bg-[#606C38]/20' : 'bg-[#DDA15E]/20'
                }`}>
                  <feature.icon className={`w-8 h-8 ${
                    feature.accent === 'terracotta' ? 'text-[#BC6C25]' :
                    feature.accent === 'olive' ? 'text-[#606C38]' : 'text-[#DDA15E]'
                  }`} />
                </div>

                <h3 className={`text-2xl text-[#3D405B] mb-3 ${playfair.className}`}>
                  {feature.title}
                </h3>
                <p className="text-[#6B705C] leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section className="py-24 bg-[#FEF9F3]">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12"
          >
            <div>
              <span className={`text-[#BC6C25] text-2xl ${caveat.className}`}>
                January 2025
              </span>
              <h2 className={`text-4xl md:text-5xl text-[#3D405B] ${playfair.className}`}>
                Upcoming <span className="italic">Events</span>
              </h2>
            </div>
            <Link
              href="/events"
              className={`text-[#BC6C25] text-xl hover:underline mt-4 md:mt-0 ${caveat.className}`}
            >
              View all events ~
            </Link>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingEvents.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group bg-white p-1 shadow-md hover:shadow-xl transition-shadow cursor-pointer"
                style={{ transform: `rotate(${index % 2 === 0 ? -1 : 1}deg)` }}
              >
                {/* Polaroid style card */}
                <div className={`aspect-[4/3] flex items-center justify-center ${
                  event.type === 'Social' ? 'bg-[#9B2226]/10' :
                  event.type === 'Outdoors' ? 'bg-[#606C38]/10' : 'bg-[#BC6C25]/10'
                }`}>
                  <span className={`text-4xl ${
                    event.type === 'Social' ? 'text-[#9B2226]/30' :
                    event.type === 'Outdoors' ? 'text-[#606C38]/30' : 'text-[#BC6C25]/30'
                  } ${caveat.className}`}>
                    {event.type}
                  </span>
                </div>
                <div className="p-4 bg-white">
                  <div className="flex justify-between items-start mb-2">
                    <span className={`text-sm ${
                      event.type === 'Social' ? 'text-[#9B2226]' :
                      event.type === 'Outdoors' ? 'text-[#606C38]' : 'text-[#BC6C25]'
                    }`}>
                      {event.type}
                    </span>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      event.status === 'Sold Out' ? 'bg-[#6B705C]/20 text-[#6B705C]' :
                      event.status === 'Open' ? 'bg-[#606C38]/20 text-[#606C38]' : 'bg-[#DDA15E]/20 text-[#BC6C25]'
                    }`}>
                      {event.status}
                    </span>
                  </div>
                  <h3 className={`text-xl text-[#3D405B] mb-2 ${playfair.className}`}>
                    {event.title}
                  </h3>
                  <p className={`text-[#6B705C] text-sm ${caveat.className}`}>
                    {event.date} ~ {event.time}
                  </p>
                  {event.partner && (
                    <p className="text-sm text-[#BC6C25] mt-1">
                      with {event.partner}
                    </p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Retreat CTA */}
      <section className="py-24 relative overflow-hidden">
        {/* Earthy gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#BC6C25] via-[#DDA15E] to-[#606C38]" />

        {/* Decorative leaves */}
        <motion.div
          animate={{ rotate: [0, 10, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-10 left-10 text-white/10"
        >
          <Leaf className="w-40 h-40" />
        </motion.div>
        <motion.div
          animate={{ rotate: [0, -10, 0] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute bottom-10 right-10 text-white/10"
        >
          <Leaf className="w-32 h-32 rotate-90" />
        </motion.div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <span className={`text-white/80 text-2xl ${caveat.className}`}>
              ~ New for 2025 ~
            </span>
            <h2 className={`text-4xl md:text-6xl text-white mt-4 mb-6 ${playfair.className}`}>
              Our First <span className="italic">Retreat</span>
            </h2>
            <p className="text-white/80 max-w-xl mx-auto mb-8 text-lg leading-relaxed">
              An unforgettable weekend of connection, wellness, and adventure.
              Escape the everyday and join us for something truly special.
            </p>
            <Link
              href="/retreat"
              className="inline-flex items-center gap-2 bg-[#FEF9F3] text-[#BC6C25] px-8 py-4 rounded-full hover:bg-white transition-colors"
              style={{ borderRadius: '255px 15px 225px 15px/15px 225px 15px 255px' }}
            >
              Discover More
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Instagram CTA */}
      <section className="py-24 bg-[#F5EBE0]">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className={`text-4xl md:text-5xl text-[#3D405B] mb-4 ${playfair.className}`}>
              Join the <span className="italic">Community</span>
            </h2>
            <p className={`text-[#BC6C25] text-xl mb-8 ${caveat.className}`}>
              ~ follow along on instagram ~
            </p>
            <a
              href="https://instagram.com/oursun_days"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#BC6C25] text-[#FEF9F3] px-8 py-4 rounded-full hover:bg-[#9B2226] transition-colors"
              style={{ borderRadius: '15px 225px 15px 255px/255px 15px 225px 15px' }}
            >
              @oursun_days
              <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 bg-[#3D405B]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-[#BC6C25] flex items-center justify-center">
                <Sun className="w-5 h-5 text-[#FEF9F3]" />
              </div>
              <span className={`text-2xl text-[#FEF9F3] ${playfair.className}`}>
                our sundays
              </span>
            </div>
            <p className={`text-[#FEF9F3]/60 text-lg ${caveat.className}`}>
              ~ Made with love in Brighton & Hove ~
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
