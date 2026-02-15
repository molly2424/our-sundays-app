'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Calendar, Users, Heart, ArrowRight, Sparkles, Flower2, Sun } from 'lucide-react';
import { Lora, DM_Sans, Dancing_Script } from 'next/font/google';

const lora = Lora({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
});

const dancing = Dancing_Script({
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
  },
  {
    icon: Sparkles,
    title: 'Try New Things',
    description: 'From yoga to movie nights, community walks to creative workshops.',
  },
  {
    icon: Heart,
    title: 'Build Community',
    description: 'Be part of something special growing right here in Brighton & Hove.',
  },
];

export default function Variant4Page() {
  return (
    <div className={`min-h-screen bg-[#FAF7F2] ${dmSans.className}`}>
      {/* Subtle linen texture */}
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.04] z-50"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23967969' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-sm border-b border-[#E8E0D5]">
        <div className="max-w-6xl mx-auto px-6 py-5">
          <div className="flex items-center justify-between">
            <Link href="/variant-4" className="flex items-center gap-3">
              <Flower2 className="w-8 h-8 text-[#B8860B]" />
              <span className={`text-2xl text-[#5D4E37] ${lora.className}`}>
                our sundays
              </span>
            </Link>
            <div className="hidden md:flex items-center gap-8">
              {['Events', 'Gallery', 'Retreat', 'About'].map((item) => (
                <Link
                  key={item}
                  href="#"
                  className="text-[#8B7355] hover:text-[#B8860B] transition-colors text-sm"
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
        {/* Decorative dried flower illustrations */}
        <div className="absolute top-32 right-16 opacity-10 hidden lg:block">
          <svg width="120" height="200" viewBox="0 0 120 200">
            <path d="M60 0 Q70 50 60 100 Q50 150 60 200" stroke="#B8860B" strokeWidth="2" fill="none"/>
            <circle cx="60" cy="30" r="15" fill="#C9A88C" opacity="0.5"/>
            <circle cx="45" cy="50" r="10" fill="#D4A5A5" opacity="0.5"/>
            <circle cx="75" cy="45" r="12" fill="#A8B5A0" opacity="0.5"/>
          </svg>
        </div>
        <div className="absolute bottom-32 left-16 opacity-10 hidden lg:block">
          <svg width="100" height="160" viewBox="0 0 100 160">
            <path d="M50 160 Q40 100 50 50 Q60 0 50 0" stroke="#A8B5A0" strokeWidth="2" fill="none"/>
            <ellipse cx="50" cy="20" rx="20" ry="15" fill="#C9A88C" opacity="0.5"/>
          </svg>
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-6 py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="max-w-3xl"
          >
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className={`inline-block text-[#B8860B] text-3xl mb-6 ${dancing.className}`}
            >
              Brighton & Hove
            </motion.span>

            <h1 className={`text-5xl md:text-7xl text-[#5D4E37] leading-[1.15] mb-6 ${lora.className}`}>
              whats coming up
              <span className={`block italic text-[#967969]`}>this month</span>
            </h1>

            {/* Decorative botanical divider */}
            <div className="flex items-center gap-4 my-8">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#C9A88C] to-transparent" />
              <Flower2 className="w-5 h-5 text-[#B8860B]" />
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#C9A88C] to-transparent" />
            </div>

            <p className="text-lg text-[#8B7355] max-w-xl mb-10 leading-relaxed">
              A community for women to meet, connect, make new friends,
              try new things & get out of their comfort zones.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                href="/events"
                className="group inline-flex items-center gap-2 bg-[#967969] text-[#FAF7F2] px-8 py-4 rounded-full hover:bg-[#5D4E37] transition-all duration-300"
              >
                View Events
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 border-2 border-[#C9A88C] text-[#967969] px-8 py-4 rounded-full hover:bg-[#C9A88C]/20 transition-all duration-300"
              >
                Learn More
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-[#F5EFE6]">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className={`text-[#B8860B] text-3xl ${dancing.className}`}>
              Why join us?
            </span>
            <h2 className={`text-4xl md:text-5xl text-[#5D4E37] mt-2 ${lora.className}`}>
              Our Sundays
            </h2>
            <div className="flex items-center justify-center gap-4 mt-6">
              <div className="h-px w-16 bg-[#C9A88C]" />
              <Flower2 className="w-4 h-4 text-[#B8860B]" />
              <div className="h-px w-16 bg-[#C9A88C]" />
            </div>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="bg-[#FAF7F2] p-8 rounded-2xl border border-[#E8E0D5] hover:shadow-lg transition-shadow duration-300"
              >
                <div className="w-14 h-14 rounded-full bg-[#A8B5A0]/20 flex items-center justify-center mb-6">
                  <feature.icon className="w-7 h-7 text-[#A8B5A0]" />
                </div>
                <h3 className={`text-2xl text-[#5D4E37] mb-3 ${lora.className}`}>
                  {feature.title}
                </h3>
                <p className="text-[#8B7355] leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section className="py-24 bg-[#FAF7F2]">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12"
          >
            <div>
              <span className={`text-[#B8860B] text-2xl ${dancing.className}`}>
                January 2025
              </span>
              <h2 className={`text-4xl md:text-5xl text-[#5D4E37] ${lora.className}`}>
                Upcoming Events
              </h2>
            </div>
            <Link
              href="/events"
              className={`text-[#967969] hover:text-[#B8860B] text-xl mt-4 md:mt-0 transition-colors ${dancing.className}`}
            >
              View all events
            </Link>
          </motion.div>

          <div className="space-y-4">
            {upcomingEvents.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group bg-white p-6 rounded-2xl border border-[#E8E0D5] hover:border-[#C9A88C] transition-all duration-300 cursor-pointer"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-full bg-[#F5EFE6] flex items-center justify-center flex-shrink-0">
                      <Calendar className="w-6 h-6 text-[#967969]" />
                    </div>
                    <div>
                      <span className={`text-sm text-[#B8860B] ${dancing.className}`}>
                        {event.type}
                      </span>
                      <h3 className={`text-xl text-[#5D4E37] group-hover:text-[#967969] transition-colors ${lora.className}`}>
                        {event.title}
                      </h3>
                      <p className="text-sm text-[#8B7355] mt-1">
                        {event.date} &middot; {event.time}
                      </p>
                      {event.partner && (
                        <p className="text-sm text-[#A8B5A0] mt-1">
                          with {event.partner}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-4 ml-18 md:ml-0">
                    <span className={`text-sm px-4 py-1 rounded-full ${
                      event.status === 'Sold Out' ? 'bg-[#D4A5A5]/20 text-[#967969]' :
                      event.status === 'Open' ? 'bg-[#A8B5A0]/20 text-[#5D7052]' : 'bg-[#B8860B]/10 text-[#B8860B]'
                    }`}>
                      {event.status}
                    </span>
                    <ArrowRight className="w-5 h-5 text-[#C9A88C] group-hover:text-[#967969] group-hover:translate-x-1 transition-all" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Retreat CTA */}
      <section className="py-24 relative overflow-hidden bg-[#5D4E37]">
        {/* Decorative pattern */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23FAF7F2' fill-rule='evenodd'%3E%3Ccircle cx='40' cy='40' r='8'/%3E%3Ccircle cx='0' cy='40' r='8'/%3E%3Ccircle cx='80' cy='40' r='8'/%3E%3Ccircle cx='40' cy='0' r='8'/%3E%3Ccircle cx='40' cy='80' r='8'/%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Flower2 className="w-10 h-10 text-[#B8860B] mx-auto mb-6" />

            <span className={`text-[#C9A88C] text-2xl ${dancing.className}`}>
              New for 2025
            </span>

            <h2 className={`text-4xl md:text-6xl text-[#FAF7F2] mt-4 mb-6 ${lora.className}`}>
              Our First <span className="italic text-[#C9A88C]">Retreat</span>
            </h2>

            <p className="text-[#C9A88C] max-w-xl mx-auto mb-10 text-lg leading-relaxed">
              An unforgettable weekend of connection, wellness, and adventure.
              Escape the everyday and join us for something truly special.
            </p>

            <Link
              href="/retreat"
              className="group inline-flex items-center gap-2 bg-[#FAF7F2] text-[#5D4E37] px-8 py-4 rounded-full hover:bg-[#B8860B] hover:text-[#FAF7F2] transition-all duration-300"
            >
              Discover More
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Instagram CTA */}
      <section className="py-24 bg-[#F5EFE6]">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className={`text-4xl md:text-5xl text-[#5D4E37] mb-4 ${lora.className}`}>
              Join the Community
            </h2>
            <div className="flex items-center justify-center gap-4 mb-8">
              <div className="h-px w-16 bg-[#C9A88C]" />
              <span className={`text-[#B8860B] text-xl ${dancing.className}`}>follow along</span>
              <div className="h-px w-16 bg-[#C9A88C]" />
            </div>
            <a
              href="https://instagram.com/oursun_days"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 bg-[#967969] text-[#FAF7F2] px-8 py-4 rounded-full hover:bg-[#5D4E37] transition-all duration-300"
            >
              @oursun_days
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 bg-[#5D4E37]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-3">
              <Flower2 className="w-6 h-6 text-[#B8860B]" />
              <span className={`text-xl text-[#FAF7F2] ${lora.className}`}>
                our sundays
              </span>
            </div>
            <p className={`text-[#C9A88C] text-lg ${dancing.className}`}>
              Made with love in Brighton & Hove
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
