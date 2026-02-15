'use client';

import { motion } from 'framer-motion';
import { Playfair_Display, Quicksand, Caveat } from 'next/font/google';
import Link from 'next/link';
import { useEffect, useState } from 'react';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-playfair',
});

const quicksand = Quicksand({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-quicksand',
});

const caveat = Caveat({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-caveat',
});

const events = [
  { id: 1, title: 'Sunrise Yoga', date: 'Jan 18', time: '7:00am', type: 'Wellness' },
  { id: 2, title: 'Beach Walk & Coffee', date: 'Jan 25', time: '10:00am', type: 'Social' },
  { id: 3, title: 'Pottery Workshop', date: 'Feb 1', time: '2:00pm', type: 'Creative' },
  { id: 4, title: 'Sunset Meditation', date: 'Feb 8', time: '5:30pm', type: 'Wellness' },
];

export default function NavV2Page() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={`${playfair.variable} ${quicksand.variable} ${caveat.variable} min-h-screen bg-[#FDF6EC] relative overflow-hidden`}>
      {/* Grain texture overlay */}
      <div
        className="fixed inset-0 pointer-events-none z-50 opacity-15"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Full Width Nav - Logo Left, Links Center, Instagram Right */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#FDF6EC]/95 backdrop-blur-md shadow-md'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <motion.a
            href="#"
            className="flex-shrink-0"
            whileHover={{ scale: 1.05 }}
          >
            <img
              src="/sundays-logo.png"
              alt="Our Sundays"
              className={`transition-all duration-300 ${scrolled ? 'h-10' : 'h-12'}`}
            />
          </motion.a>

          {/* Center Links */}
          <div className="hidden md:flex items-center gap-6">
            {[
              { name: 'Events', href: '/events' },
              { name: 'Our Days', href: '/our-days' },
              { name: 'Retreat', href: '/retreat' },
              { name: 'About', href: '/about' },
              { name: 'Brands', href: '/brands' },
            ].map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`text-sm tracking-wide transition-colors ${
                  scrolled ? 'text-[#3D2E2A] hover:text-[#C45C26]' : 'text-white hover:text-[#D4A574]'
                }`}
                style={{ fontFamily: 'var(--font-quicksand)', fontWeight: 500 }}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Instagram Button */}
          <motion.a
            href="https://www.instagram.com/oursun_days/"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm transition-all ${
              scrolled
                ? 'bg-[#C45C26] text-white hover:bg-[#8B5A3C]'
                : 'bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 border border-white/30'
            }`}
            style={{ fontFamily: 'var(--font-quicksand)', fontWeight: 500 }}
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
            <span className="hidden sm:inline">@oursun_days</span>
          </motion.a>
        </div>
      </motion.nav>

      {/* Hero Section */}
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
          <div
            className="absolute inset-0"
            style={{
              background: 'radial-gradient(ellipse at 50% 120%, rgba(212, 165, 116, 0.4) 0%, rgba(196, 92, 38, 0.2) 40%, rgba(61, 46, 42, 0.5) 100%)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background: 'radial-gradient(ellipse at center, transparent 40%, rgba(61, 46, 42, 0.4) 100%)',
            }}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <div className="relative group cursor-pointer">
            {/* Animated sun rays */}
            <div className="absolute inset-0 flex items-center justify-center">
              {[...Array(12)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1 bg-gradient-to-t from-[#D4A574] to-transparent opacity-0 group-hover:opacity-60"
                  style={{
                    height: '200px',
                    transformOrigin: 'bottom center',
                    transform: `rotate(${i * 30}deg) translateY(-120px)`,
                  }}
                  initial={{ scaleY: 0 }}
                  whileHover={{ scaleY: 1 }}
                  transition={{ duration: 0.5, delay: i * 0.03 }}
                />
              ))}
            </div>
            <img
              src="/sundays-logo.png"
              alt="Our Sundays"
              className="h-40 md:h-56 lg:h-72 w-auto relative z-10 drop-shadow-2xl"
            />
          </div>
        </motion.div>

        <svg
          className="absolute bottom-0 w-full h-20 md:h-32"
          viewBox="0 0 1200 100"
          preserveAspectRatio="none"
        >
          <path
            d="M0,100 L0,20 Q30,25 60,15 Q90,5 120,18 Q150,30 180,22 Q210,14 240,25 Q270,35 300,20 Q330,5 360,15 Q390,25 420,18 Q450,10 480,22 Q510,33 540,25 Q570,17 600,28 Q630,38 660,22 Q690,8 720,18 Q750,28 780,20 Q810,12 840,25 Q870,37 900,22 Q930,8 960,18 Q990,28 1020,15 Q1050,3 1080,18 Q1110,32 1140,20 Q1170,8 1200,15 L1200,100 Z"
            fill="#FDF6EC"
          />
        </svg>
      </section>

      {/* About Section */}
      <section id="about" className="px-6 py-20 md:py-32 relative">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p
              className="text-2xl md:text-3xl lg:text-4xl text-[#3D2E2A] leading-relaxed relative z-10"
              style={{ fontFamily: 'var(--font-caveat)' }}
            >
              We're building a space for you to build your confidence,
              <span className="text-[#C45C26]"> try new things</span> and find your people.
            </p>
            <div className="mt-12 flex items-center justify-center gap-3">
              <div className="h-px w-12 bg-[#D4A574]" />
              <span
                className="text-sm tracking-[0.3em] text-[#8B5A3C] uppercase"
                style={{ fontFamily: 'var(--font-quicksand)' }}
              >
                Our Sunday Promise
              </span>
              <div className="h-px w-12 bg-[#D4A574]" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Events Section */}
      <section id="events" className="px-6 py-16 md:py-24 bg-gradient-to-b from-transparent via-[#D4A574]/10 to-transparent">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl text-[#3D2E2A] text-center mb-16"
            style={{ fontFamily: 'var(--font-playfair)' }}
          >
            Upcoming Gatherings
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {events.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`group cursor-pointer ${index % 3 === 0 ? 'md:col-span-2' : ''}`}
              >
                <div
                  className={`relative p-6 md:p-8 rounded-2xl bg-[#FFFBF7] border border-[#D4A574]/30 hover:border-[#C45C26]/50 hover:shadow-xl hover:shadow-[#D4A574]/20 transition-all duration-300 ${index % 3 === 0 ? 'md:flex md:items-center md:gap-8' : ''}`}
                >
                  <div className={`${index % 3 === 0 ? 'md:flex-shrink-0' : ''}`}>
                    <span
                      className="inline-block px-3 py-1 text-xs tracking-wider uppercase bg-[#D4A574]/20 text-[#8B5A3C] rounded-full mb-3"
                      style={{ fontFamily: 'var(--font-quicksand)' }}
                    >
                      {event.type}
                    </span>
                    <h3
                      className="text-2xl md:text-3xl text-[#3D2E2A] group-hover:text-[#C45C26] transition-colors"
                      style={{ fontFamily: 'var(--font-playfair)' }}
                    >
                      {event.title}
                    </h3>
                  </div>
                  <div className={`mt-4 ${index % 3 === 0 ? 'md:mt-0 md:ml-auto' : ''}`}>
                    <p className="text-[#8B5A3C]" style={{ fontFamily: 'var(--font-quicksand)' }}>
                      {event.date} · {event.time}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative px-6 py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-40">
          <svg viewBox="0 0 1440 320" className="absolute bottom-0 w-full" preserveAspectRatio="none">
            <path fill="#C45C26" d="M0,192L48,197.3C96,203,192,213,288,229.3C384,245,480,267,576,250.7C672,235,768,181,864,181.3C960,181,1056,235,1152,234.7C1248,235,1344,181,1392,154.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z" />
          </svg>
          <svg viewBox="0 0 1440 320" className="absolute bottom-0 w-full" preserveAspectRatio="none" style={{ transform: 'translateY(20px)' }}>
            <path fill="#D4A574" d="M0,288L48,272C96,256,192,224,288,213.3C384,203,480,213,576,218.7C672,224,768,224,864,213.3C960,203,1056,181,1152,181.3C1248,181,1344,203,1392,213.3L1440,224L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z" />
          </svg>
        </div>
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
            <h2 className="text-4xl md:text-6xl text-[#3D2E2A] mb-6" style={{ fontFamily: 'var(--font-playfair)' }}>Ready to join us?</h2>
            <p className="text-lg text-[#3D2E2A]/70 mb-10 max-w-xl mx-auto" style={{ fontFamily: 'var(--font-quicksand)' }}>
              Follow along on Instagram for event updates, behind-the-scenes moments, and daily doses of sunshine.
            </p>
            <motion.a
              href="https://www.instagram.com/oursun_days/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-3 px-10 py-4 bg-[#C45C26] text-[#FDF6EC] rounded-full text-lg tracking-wide hover:bg-[#8B5A3C] transition-colors shadow-lg shadow-[#C45C26]/30"
              style={{ fontFamily: 'var(--font-quicksand)', fontWeight: 500 }}
            >
              <span>Follow @oursun_days</span>
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-8 border-t border-[#D4A574]/30">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-[#8B5A3C]" style={{ fontFamily: 'var(--font-quicksand)' }}>© 2025 Our Sundays · Brighton & Hove</p>
          <p className="text-sm text-[#8B5A3C]" style={{ fontFamily: 'var(--font-quicksand)' }}>Made with sunshine</p>
        </div>
      </footer>
    </div>
  );
}
