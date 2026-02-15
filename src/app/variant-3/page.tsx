'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Calendar, Users, Heart, ArrowRight, Sparkles } from 'lucide-react';
import { Bodoni_Moda, Libre_Franklin } from 'next/font/google';

const bodoni = Bodoni_Moda({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
});

const libre = Libre_Franklin({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
});

const upcomingEvents = [
  {
    id: 1,
    title: 'Movie Night',
    subtitle: 'The Housemaid',
    date: 'January 8',
    time: '8:30pm',
    type: 'Social',
    status: 'Enquire',
  },
  {
    id: 2,
    title: 'Community Walk',
    subtitle: 'Sunset & Murmuration',
    date: 'January 11',
    time: '3:20pm',
    type: 'Outdoors',
    status: 'Available',
  },
  {
    id: 3,
    title: 'Yoga & Hot Chocolate',
    subtitle: 'with Studio Sense',
    date: 'January 18',
    time: '12pm',
    type: 'Wellness',
    status: 'Sold Out',
  },
  {
    id: 4,
    title: 'Yoga & Sunset',
    subtitle: 'with Amelia Mccurdy',
    date: 'January 25',
    time: '3:30pm',
    type: 'Wellness',
    status: 'Sold Out',
  },
];

const features = [
  {
    title: 'Connection',
    description: 'Meaningful friendships in a welcoming, judgement-free space.',
  },
  {
    title: 'Experience',
    description: 'From yoga to movie nights, community walks to creative workshops.',
  },
  {
    title: 'Community',
    description: 'Something special growing right here in Brighton & Hove.',
  },
];

export default function Variant3Page() {
  return (
    <div className={`min-h-screen bg-[#FAF9F7] ${libre.className}`}>
      {/* Subtle grain overlay */}
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.015] z-50"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-[#FAF9F7]/95 backdrop-blur-sm border-b border-[#E5E2DD]">
        <div className="max-w-7xl mx-auto px-8 py-6">
          <div className="flex items-center justify-between">
            <Link href="/variant-3">
              <span className={`text-lg tracking-[0.3em] text-[#1C1C1C] ${bodoni.className}`}>
                OUR SUNDAYS
              </span>
            </Link>
            <div className="hidden md:flex items-center gap-12">
              {['Events', 'Gallery', 'Retreat', 'About'].map((item) => (
                <Link
                  key={item}
                  href="#"
                  className="text-xs tracking-[0.2em] text-[#6B6B6B] hover:text-[#C9A962] transition-colors uppercase"
                >
                  {item}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-24">
        <div className="max-w-7xl mx-auto px-8 py-20 w-full">
          <div className="grid lg:grid-cols-12 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="h-px w-12 bg-[#C9A962]" />
                <span className="text-xs tracking-[0.3em] text-[#8B7355] uppercase">
                  Brighton & Hove
                </span>
              </div>

              <h1 className={`text-5xl md:text-7xl lg:text-8xl text-[#1C1C1C] leading-[1.05] mb-8 tracking-[-0.02em] ${bodoni.className}`}>
                Whats Coming
                <span className={`block italic text-[#8B7355]`}>This Month</span>
              </h1>

              <p className="text-[#6B6B6B] max-w-lg mb-12 leading-relaxed text-lg font-light">
                A refined community for women to connect, discover new experiences,
                and cultivate meaningful friendships.
              </p>

              <div className="flex flex-wrap gap-6">
                <Link
                  href="/events"
                  className="group inline-flex items-center gap-3 bg-[#1C1C1C] text-[#FAF9F7] px-10 py-5 text-xs tracking-[0.2em] uppercase hover:bg-[#C9A962] transition-colors duration-500"
                >
                  View Events
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-3 border border-[#1C1C1C] text-[#1C1C1C] px-10 py-5 text-xs tracking-[0.2em] uppercase hover:border-[#C9A962] hover:text-[#C9A962] transition-colors duration-500"
                >
                  Our Story
                </Link>
              </div>
            </motion.div>

            {/* Right decorative element */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 hidden lg:block"
            >
              <div className="relative aspect-[3/4]">
                {/* Gold frame */}
                <div className="absolute inset-0 border border-[#C9A962]" />
                <div className="absolute inset-4 border border-[#C9A962]/50" />
                <div className="absolute inset-8 bg-gradient-to-br from-[#F0EDE8] to-[#E5E2DD] flex items-center justify-center">
                  <span className={`text-[#C9A962]/20 text-9xl ${bodoni.className}`}>OS</span>
                </div>
                {/* Corner ornaments */}
                <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[#C9A962]" />
                <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[#C9A962]" />
                <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-[#C9A962]" />
                <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[#C9A962]" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-32 bg-[#1C1C1C]">
        <div className="max-w-7xl mx-auto px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <div className="flex items-center justify-center gap-6 mb-6">
              <div className="h-px w-16 bg-[#C9A962]" />
              <span className="text-xs tracking-[0.3em] text-[#C9A962] uppercase">
                Why Join
              </span>
              <div className="h-px w-16 bg-[#C9A962]" />
            </div>
            <h2 className={`text-4xl md:text-5xl text-[#FAF9F7] tracking-[-0.02em] ${bodoni.className}`}>
              Our Sundays
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-0">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className={`p-12 text-center ${index !== 2 ? 'border-r border-[#333333]' : ''}`}
              >
                <h3 className={`text-2xl text-[#C9A962] mb-4 tracking-wide ${bodoni.className}`}>
                  {feature.title}
                </h3>
                <p className="text-[#999999] leading-relaxed font-light">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section className="py-32 bg-[#FAF9F7]">
        <div className="max-w-7xl mx-auto px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16"
          >
            <div>
              <div className="flex items-center gap-4 mb-4">
                <div className="h-px w-12 bg-[#C9A962]" />
                <span className="text-xs tracking-[0.3em] text-[#8B7355] uppercase">
                  January 2025
                </span>
              </div>
              <h2 className={`text-4xl md:text-5xl text-[#1C1C1C] tracking-[-0.02em] ${bodoni.className}`}>
                Upcoming Events
              </h2>
            </div>
            <Link
              href="/events"
              className="group inline-flex items-center gap-2 text-xs tracking-[0.2em] text-[#8B7355] hover:text-[#C9A962] uppercase mt-6 md:mt-0 transition-colors"
            >
              View Calendar
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>

          <div className="border-t border-[#E5E2DD]">
            {upcomingEvents.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group py-8 border-b border-[#E5E2DD] cursor-pointer hover:bg-[#F0EDE8] transition-colors duration-500 px-4 -mx-4"
              >
                <div className="grid grid-cols-12 gap-8 items-center">
                  <div className="col-span-2">
                    <span className={`text-3xl text-[#E5E2DD] group-hover:text-[#C9A962] transition-colors ${bodoni.className}`}>
                      {event.date.split(' ')[1]}
                    </span>
                    <span className="block text-xs tracking-[0.2em] text-[#8B7355] uppercase mt-1">
                      {event.date.split(' ')[0]}
                    </span>
                  </div>
                  <div className="col-span-6">
                    <h3 className={`text-xl text-[#1C1C1C] group-hover:text-[#8B7355] transition-colors ${bodoni.className}`}>
                      {event.title}
                    </h3>
                    <p className="text-sm text-[#6B6B6B] mt-1">{event.subtitle}</p>
                  </div>
                  <div className="col-span-2 text-sm text-[#6B6B6B]">
                    {event.time}
                  </div>
                  <div className="col-span-2 text-right">
                    <span className={`text-xs tracking-[0.15em] uppercase ${
                      event.status === 'Sold Out' ? 'text-[#999999]' :
                      event.status === 'Available' ? 'text-[#8B7355]' : 'text-[#C9A962]'
                    }`}>
                      {event.status}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Retreat CTA */}
      <section className="py-32 bg-[#F0EDE8] relative overflow-hidden">
        {/* Decorative borders */}
        <div className="absolute top-8 left-8 right-8 bottom-8 border border-[#C9A962]/30 pointer-events-none" />

        <div className="max-w-4xl mx-auto px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center justify-center gap-6 mb-8">
              <div className="h-px w-16 bg-[#C9A962]" />
              <Sparkles className="w-5 h-5 text-[#C9A962]" />
              <div className="h-px w-16 bg-[#C9A962]" />
            </div>

            <span className="text-xs tracking-[0.3em] text-[#8B7355] uppercase block mb-4">
              Introducing for 2025
            </span>

            <h2 className={`text-4xl md:text-6xl text-[#1C1C1C] mb-6 tracking-[-0.02em] ${bodoni.className}`}>
              Our First <span className="italic text-[#8B7355]">Retreat</span>
            </h2>

            <p className="text-[#6B6B6B] max-w-xl mx-auto mb-10 leading-relaxed text-lg font-light">
              An intimate weekend of connection, wellness, and rejuvenation
              in the beautiful Sussex countryside.
            </p>

            <Link
              href="/retreat"
              className="group inline-flex items-center gap-3 bg-[#1C1C1C] text-[#FAF9F7] px-12 py-5 text-xs tracking-[0.2em] uppercase hover:bg-[#C9A962] transition-colors duration-500"
            >
              Discover More
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Instagram CTA */}
      <section className="py-32 bg-[#FAF9F7]">
        <div className="max-w-7xl mx-auto px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className={`text-4xl md:text-5xl text-[#1C1C1C] mb-6 tracking-[-0.02em] ${bodoni.className}`}>
              Join the Community
            </h2>

            <div className="flex items-center justify-center gap-6 mb-8">
              <div className="h-px w-24 bg-gradient-to-r from-transparent to-[#C9A962]" />
              <span className="text-xs tracking-[0.3em] text-[#8B7355] uppercase">
                Follow Along
              </span>
              <div className="h-px w-24 bg-gradient-to-l from-transparent to-[#C9A962]" />
            </div>

            <a
              href="https://instagram.com/oursun_days"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 border border-[#1C1C1C] text-[#1C1C1C] px-12 py-5 text-xs tracking-[0.2em] uppercase hover:border-[#C9A962] hover:text-[#C9A962] transition-colors duration-500"
            >
              @oursun_days
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 bg-[#1C1C1C] border-t border-[#333333]">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <span className={`text-sm tracking-[0.3em] text-[#FAF9F7] ${bodoni.className}`}>
              OUR SUNDAYS
            </span>
            <div className="flex items-center gap-4">
              <div className="h-px w-8 bg-[#C9A962]" />
              <p className="text-xs tracking-[0.2em] text-[#666666] uppercase">
                Brighton & Hove
              </p>
              <div className="h-px w-8 bg-[#C9A962]" />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
