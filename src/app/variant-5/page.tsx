'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Calendar, Users, Heart, ArrowRight, Sparkles, Sun, Waves } from 'lucide-react';
import { Fraunces, Karla, Pacifico } from 'next/font/google';

const fraunces = Fraunces({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
});

const karla = Karla({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
});

const pacifico = Pacifico({
  subsets: ['latin'],
  weight: ['400'],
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
    color: 'teal',
  },
  {
    icon: Sparkles,
    title: 'Try New Things',
    description: 'From yoga to movie nights, community walks to creative workshops.',
    color: 'coral',
  },
  {
    icon: Heart,
    title: 'Build Community',
    description: 'Be part of something special growing right here in Brighton & Hove.',
    color: 'sand',
  },
];

export default function Variant5Page() {
  return (
    <div className={`min-h-screen bg-[#FBF8F4] ${karla.className}`}>
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-[#FBF8F4]/95 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-6 py-5">
          <div className="flex items-center justify-between">
            <Link href="/variant-5" className="flex items-center gap-2">
              <div className="relative">
                <Sun className="w-8 h-8 text-[#E8985E]" />
                <Waves className="w-4 h-4 text-[#5B9A8B] absolute -bottom-1 -right-1" />
              </div>
              <span className={`text-2xl text-[#4A5043] ${fraunces.className}`}>
                our sundays
              </span>
            </Link>
            <div className="hidden md:flex items-center gap-8">
              {['Events', 'Gallery', 'Retreat', 'About'].map((item) => (
                <Link
                  key={item}
                  href="#"
                  className="text-[#7A8075] hover:text-[#5B9A8B] transition-colors text-sm font-medium"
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
        {/* Ocean wave decoration */}
        <div className="absolute bottom-0 left-0 right-0 h-32 opacity-10">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-full">
            <motion.path
              d="M0,60 Q150,20 300,60 T600,60 T900,60 T1200,60 V120 H0 Z"
              fill="#5B9A8B"
              animate={{
                d: [
                  "M0,60 Q150,20 300,60 T600,60 T900,60 T1200,60 V120 H0 Z",
                  "M0,60 Q150,100 300,60 T600,60 T900,60 T1200,60 V120 H0 Z",
                  "M0,60 Q150,20 300,60 T600,60 T900,60 T1200,60 V120 H0 Z",
                ],
              }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            />
          </svg>
        </div>

        {/* Floating sun */}
        <motion.div
          animate={{ y: [-5, 5, -5], rotate: [0, 5, 0] }}
          transition={{ duration: 6, repeat: Infinity }}
          className="absolute top-32 right-20 hidden lg:block"
        >
          <div className="w-32 h-32 rounded-full bg-gradient-to-br from-[#E8985E] to-[#E5B99D] opacity-20" />
        </motion.div>

        <div className="relative z-10 max-w-6xl mx-auto px-6 py-20">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 bg-[#5B9A8B]/10 text-[#5B9A8B] px-4 py-2 rounded-full mb-6"
              >
                <Waves className="w-4 h-4" />
                <span className="text-sm font-medium">Brighton & Hove</span>
              </motion.div>

              <h1 className={`text-5xl md:text-7xl text-[#4A5043] leading-[1.1] mb-6 ${fraunces.className}`}>
                whats coming up
                <span className={`block text-[#E8985E] mt-2 ${pacifico.className}`} style={{ fontSize: '0.7em' }}>
                  this month
                </span>
              </h1>

              <p className="text-lg text-[#7A8075] max-w-md mb-8 leading-relaxed">
                A community for women to meet, connect, make new friends,
                try new things & get out of their comfort zones.
              </p>

              <div className="flex flex-wrap gap-4">
                <Link
                  href="/events"
                  className="group inline-flex items-center gap-2 bg-[#5B9A8B] text-white px-8 py-4 rounded-full hover:bg-[#4A8B7C] transition-all duration-300 shadow-lg shadow-[#5B9A8B]/20"
                >
                  View Events
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 border-2 border-[#E8985E] text-[#E8985E] px-8 py-4 rounded-full hover:bg-[#E8985E] hover:text-white transition-all duration-300"
                >
                  Learn More
                </Link>
              </div>
            </motion.div>

            {/* Right side - Beach/sunset inspired shape */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="hidden lg:block"
            >
              <div className="relative">
                {/* Main organic shape */}
                <div
                  className="aspect-square bg-gradient-to-br from-[#E5B99D] via-[#E8985E] to-[#5B9A8B] opacity-80"
                  style={{ borderRadius: '60% 40% 50% 50% / 50% 60% 40% 50%' }}
                />
                {/* Overlay texture */}
                <div
                  className="absolute inset-0 bg-[#FBF8F4]/30"
                  style={{ borderRadius: '60% 40% 50% 50% / 50% 60% 40% 50%' }}
                />
                {/* Center text */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className={`text-white/40 text-7xl ${pacifico.className}`}>OS</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className={`text-[#E8985E] text-2xl ${pacifico.className}`}>
              why join us?
            </span>
            <h2 className={`text-4xl md:text-5xl text-[#4A5043] mt-2 ${fraunces.className}`}>
              Our Sundays
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className={`relative p-8 rounded-3xl overflow-hidden ${
                  feature.color === 'teal' ? 'bg-[#5B9A8B]/10' :
                  feature.color === 'coral' ? 'bg-[#E8985E]/10' : 'bg-[#E5B99D]/10'
                }`}
              >
                {/* Decorative wave */}
                <div className="absolute -bottom-4 -right-4 opacity-10">
                  <Waves className={`w-24 h-24 ${
                    feature.color === 'teal' ? 'text-[#5B9A8B]' :
                    feature.color === 'coral' ? 'text-[#E8985E]' : 'text-[#E5B99D]'
                  }`} />
                </div>

                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${
                  feature.color === 'teal' ? 'bg-[#5B9A8B]' :
                  feature.color === 'coral' ? 'bg-[#E8985E]' : 'bg-[#E5B99D]'
                }`}>
                  <feature.icon className="w-7 h-7 text-white" />
                </div>

                <h3 className={`text-2xl text-[#4A5043] mb-3 ${fraunces.className}`}>
                  {feature.title}
                </h3>
                <p className="text-[#7A8075] leading-relaxed relative z-10">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section className="py-24 bg-[#FBF8F4]">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12"
          >
            <div>
              <span className={`text-[#E8985E] text-xl ${pacifico.className}`}>
                january 2025
              </span>
              <h2 className={`text-4xl md:text-5xl text-[#4A5043] ${fraunces.className}`}>
                Upcoming Events
              </h2>
            </div>
            <Link
              href="/events"
              className="group inline-flex items-center gap-2 text-[#5B9A8B] hover:text-[#4A8B7C] font-medium mt-4 md:mt-0 transition-colors"
            >
              View all events
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {upcomingEvents.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group bg-white p-6 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer border border-transparent hover:border-[#5B9A8B]/20"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className={`text-sm px-3 py-1 rounded-full font-medium ${
                    event.type === 'Social' ? 'bg-[#E8985E]/10 text-[#E8985E]' :
                    event.type === 'Outdoors' ? 'bg-[#5B9A8B]/10 text-[#5B9A8B]' : 'bg-[#E5B99D]/20 text-[#C4896A]'
                  }`}>
                    {event.type}
                  </span>
                  <span className={`text-xs font-medium ${
                    event.status === 'Sold Out' ? 'text-[#7A8075]' :
                    event.status === 'Open' ? 'text-[#5B9A8B]' : 'text-[#E8985E]'
                  }`}>
                    {event.status}
                  </span>
                </div>

                <h3 className={`text-xl text-[#4A5043] mb-2 group-hover:text-[#5B9A8B] transition-colors ${fraunces.className}`}>
                  {event.title}
                </h3>

                <div className="flex items-center gap-2 text-[#7A8075] text-sm">
                  <Calendar className="w-4 h-4" />
                  <span>{event.date}</span>
                </div>
                <p className="text-[#7A8075] text-sm mt-1">{event.time}</p>

                {event.partner && (
                  <p className="text-sm text-[#5B9A8B] mt-2 font-medium">
                    with {event.partner}
                  </p>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Retreat CTA */}
      <section className="py-24 relative overflow-hidden">
        {/* Gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#5B9A8B] via-[#4A8B7C] to-[#E8985E]" />

        {/* Wave overlay */}
        <div className="absolute inset-0 opacity-10">
          <svg viewBox="0 0 1200 600" preserveAspectRatio="none" className="w-full h-full">
            <path d="M0,300 Q300,200 600,300 T1200,300 V600 H0 Z" fill="white"/>
          </svg>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 bg-white/20 text-white px-4 py-2 rounded-full mb-6">
              <Sparkles className="w-4 h-4" />
              <span className="text-sm font-medium">New for 2025</span>
            </div>

            <h2 className={`text-4xl md:text-6xl text-white mb-6 ${fraunces.className}`}>
              Our First <span className={`${pacifico.className}`} style={{ fontSize: '0.9em' }}>Retreat</span>
            </h2>

            <p className="text-white/80 max-w-xl mx-auto mb-10 text-lg leading-relaxed">
              An unforgettable weekend of connection, wellness, and adventure.
              Escape the everyday and join us for something truly special.
            </p>

            <Link
              href="/retreat"
              className="group inline-flex items-center gap-2 bg-white text-[#5B9A8B] px-8 py-4 rounded-full hover:bg-[#FBF8F4] transition-all duration-300 shadow-lg"
            >
              Discover More
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Instagram CTA */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className={`text-4xl md:text-5xl text-[#4A5043] mb-4 ${fraunces.className}`}>
              Join the Community
            </h2>
            <p className={`text-[#E8985E] text-xl mb-8 ${pacifico.className}`}>
              follow along on instagram
            </p>
            <a
              href="https://instagram.com/oursun_days"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 bg-[#5B9A8B] text-white px-8 py-4 rounded-full hover:bg-[#4A8B7C] transition-all duration-300 shadow-lg shadow-[#5B9A8B]/20"
            >
              @oursun_days
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 bg-[#4A5043]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2">
              <Sun className="w-6 h-6 text-[#E8985E]" />
              <span className={`text-xl text-white ${fraunces.className}`}>
                our sundays
              </span>
            </div>
            <p className={`text-[#E5B99D] text-lg ${pacifico.className}`}>
              made with love in brighton & hove
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
