'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Calendar, Users, Heart, ArrowRight, Sparkles, ArrowUpRight } from 'lucide-react';
import { Space_Grotesk, Inter } from 'next/font/google';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
});

const upcomingEvents = [
  {
    id: 1,
    title: 'Movie Night: The Housemaid',
    date: 'Jan 8',
    time: '8:30pm',
    type: 'Social',
    status: 'Message for details',
  },
  {
    id: 2,
    title: 'Community Walk',
    date: 'Jan 11',
    time: '3:20pm',
    type: 'Outdoors',
    status: 'Open',
  },
  {
    id: 3,
    title: 'Yoga & Hot Chocolate',
    date: 'Jan 18',
    time: '12pm',
    type: 'Wellness',
    status: 'Sold Out',
  },
];

const features = [
  {
    number: '01',
    title: 'Make New Friends',
    description: 'Connect with like-minded women in a welcoming, judgement-free space.',
  },
  {
    number: '02',
    title: 'Try New Things',
    description: 'From yoga to movie nights, community walks to creative workshops.',
  },
  {
    number: '03',
    title: 'Build Community',
    description: 'Be part of something special growing right here in Brighton & Hove.',
  },
];

export default function Variant1Page() {
  return (
    <div className={`min-h-screen bg-[#FAFAFA] ${inter.className}`}>
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#FAFAFA] border-b border-[#E5E5E5]">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/variant-1" className={`text-xl font-bold tracking-tight text-[#1A1A1A] ${spaceGrotesk.className}`}>
              OUR SUNDAYS
            </Link>
            <div className="hidden md:flex items-center gap-8">
              {['Events', 'Gallery', 'Retreat', 'About'].map((item) => (
                <Link
                  key={item}
                  href="#"
                  className="text-sm text-[#666666] hover:text-[#1A1A1A] transition-colors uppercase tracking-wider"
                >
                  {item}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20">
        {/* Grid Pattern Background */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `
              linear-gradient(#E5E5E5 1px, transparent 1px),
              linear-gradient(90deg, #E5E5E5 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <span className="inline-block text-[#FF6B35] text-sm font-semibold tracking-widest uppercase mb-6">
                Brighton & Hove
              </span>

              <h1 className={`text-5xl md:text-7xl font-bold text-[#1A1A1A] leading-[1.1] mb-6 ${spaceGrotesk.className}`}>
                Whats coming up
                <span className="block text-[#FF6B35]">this month</span>
              </h1>

              <div className="w-24 h-1 bg-[#1A1A1A] mb-6" />

              <p className="text-lg text-[#666666] max-w-md mb-8 leading-relaxed">
                A community for women to meet, connect, make new friends,
                try new things & get out of their comfort zones.
              </p>

              <div className="flex flex-wrap gap-4">
                <Link
                  href="/events"
                  className="inline-flex items-center gap-2 bg-[#1A1A1A] text-white px-8 py-4 text-sm font-semibold uppercase tracking-wider hover:bg-[#FF6B35] transition-colors"
                >
                  View Events
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 border-2 border-[#1A1A1A] text-[#1A1A1A] px-8 py-4 text-sm font-semibold uppercase tracking-wider hover:bg-[#1A1A1A] hover:text-white transition-colors"
                >
                  Learn More
                </Link>
              </div>
            </motion.div>

            {/* Right Side - Geometric Shape */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              <div className="aspect-square bg-[#FF6B35] relative">
                <div className="absolute inset-8 border-2 border-white/30" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className={`text-white/20 text-[200px] font-bold ${spaceGrotesk.className}`}>
                    OS
                  </span>
                </div>
              </div>
              {/* Floating elements */}
              <motion.div
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -top-8 -right-8 w-16 h-16 bg-[#FF9F1C]"
              />
              <motion.div
                animate={{ y: [10, -10, 10] }}
                transition={{ duration: 5, repeat: Infinity }}
                className="absolute -bottom-8 -left-8 w-24 h-24 border-4 border-[#1A1A1A]"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="mb-16"
          >
            <span className="text-[#FF6B35] text-sm font-semibold tracking-widest uppercase mb-4 block">
              Why Join
            </span>
            <h2 className={`text-4xl md:text-5xl font-bold text-[#1A1A1A] ${spaceGrotesk.className}`}>
              Our Sundays
            </h2>
            <div className="w-16 h-1 bg-[#FF6B35] mt-6" />
          </motion.div>

          <div className="grid md:grid-cols-3 gap-0 border-t border-l border-[#E5E5E5]">
            {features.map((feature, index) => (
              <motion.div
                key={feature.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="p-8 border-r border-b border-[#E5E5E5] group hover:bg-[#1A1A1A] transition-colors duration-300"
              >
                <span className={`text-6xl font-bold text-[#E5E5E5] group-hover:text-[#FF6B35] transition-colors ${spaceGrotesk.className}`}>
                  {feature.number}
                </span>
                <h3 className={`text-xl font-semibold text-[#1A1A1A] group-hover:text-white mt-6 mb-3 transition-colors ${spaceGrotesk.className}`}>
                  {feature.title}
                </h3>
                <p className="text-[#666666] group-hover:text-[#999999] transition-colors leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section className="py-32 bg-[#FAFAFA]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-end mb-16">
            <div>
              <span className="text-[#FF6B35] text-sm font-semibold tracking-widest uppercase mb-4 block">
                January 2025
              </span>
              <h2 className={`text-4xl md:text-5xl font-bold text-[#1A1A1A] ${spaceGrotesk.className}`}>
                Upcoming Events
              </h2>
              <div className="w-16 h-1 bg-[#FF6B35] mt-6" />
            </div>
            <Link
              href="/events"
              className="hidden md:inline-flex items-center gap-2 text-[#1A1A1A] hover:text-[#FF6B35] font-semibold uppercase tracking-wider text-sm transition-colors"
            >
              View All
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="space-y-0">
            {upcomingEvents.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="group border-t border-[#E5E5E5] py-8 flex items-center justify-between hover:bg-white px-6 -mx-6 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-8">
                  <div className={`text-4xl font-bold text-[#E5E5E5] group-hover:text-[#FF6B35] transition-colors w-20 ${spaceGrotesk.className}`}>
                    {event.date.split(' ')[1]}
                  </div>
                  <div>
                    <span className="text-xs text-[#FF6B35] uppercase tracking-wider font-semibold">
                      {event.type}
                    </span>
                    <h3 className={`text-xl font-semibold text-[#1A1A1A] group-hover:text-[#FF6B35] transition-colors ${spaceGrotesk.className}`}>
                      {event.title}
                    </h3>
                    <p className="text-sm text-[#666666]">{event.time}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className={`text-xs font-semibold uppercase tracking-wider ${
                    event.status === 'Sold Out' ? 'text-[#999999]' :
                    event.status === 'Open' ? 'text-[#22C55E]' : 'text-[#FF9F1C]'
                  }`}>
                    {event.status}
                  </span>
                  <ArrowRight className="w-5 h-5 text-[#E5E5E5] group-hover:text-[#FF6B35] transition-colors" />
                </div>
              </motion.div>
            ))}
            <div className="border-t border-[#E5E5E5]" />
          </div>
        </div>
      </section>

      {/* Retreat CTA */}
      <section className="py-32 bg-[#1A1A1A]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="grid lg:grid-cols-2 gap-16 items-center"
          >
            <div>
              <span className="text-[#FF6B35] text-sm font-semibold tracking-widest uppercase mb-6 block">
                New for 2025
              </span>
              <h2 className={`text-4xl md:text-6xl font-bold text-white leading-tight mb-6 ${spaceGrotesk.className}`}>
                Our First
                <span className="block text-[#FF6B35]">Retreat</span>
              </h2>
              <div className="w-16 h-1 bg-[#FF6B35] mb-6" />
              <p className="text-[#999999] text-lg mb-8 leading-relaxed max-w-md">
                An unforgettable weekend of connection, wellness, and adventure.
                Escape the everyday and join us for something truly special.
              </p>
              <Link
                href="/retreat"
                className="inline-flex items-center gap-2 bg-[#FF6B35] text-white px-8 py-4 text-sm font-semibold uppercase tracking-wider hover:bg-[#FF9F1C] transition-colors"
              >
                Discover More
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="relative">
              <div className="aspect-[4/3] bg-[#FF6B35]/20 border border-[#FF6B35]/30 flex items-center justify-center">
                <span className={`text-[#FF6B35]/30 text-8xl font-bold ${spaceGrotesk.className}`}>2025</span>
              </div>
              <motion.div
                animate={{ rotate: [0, 90, 0] }}
                transition={{ duration: 20, repeat: Infinity }}
                className="absolute -top-4 -right-4 w-8 h-8 border-2 border-[#FF6B35]"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Instagram CTA */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className={`text-4xl md:text-5xl font-bold text-[#1A1A1A] mb-4 ${spaceGrotesk.className}`}>
              Join the Community
            </h2>
            <div className="w-16 h-1 bg-[#FF6B35] mx-auto mb-6" />
            <p className="text-[#666666] max-w-md mx-auto mb-8">
              Follow us on Instagram for updates, behind-the-scenes moments,
              and to connect with other members.
            </p>
            <a
              href="https://instagram.com/oursun_days"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#1A1A1A] text-white px-8 py-4 text-sm font-semibold uppercase tracking-wider hover:bg-[#FF6B35] transition-colors"
            >
              @oursun_days
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 bg-[#1A1A1A] border-t border-[#333333]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <span className={`text-xl font-bold text-white ${spaceGrotesk.className}`}>
              OUR SUNDAYS
            </span>
            <p className="text-[#666666] text-sm">
              Made with love in Brighton & Hove
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
