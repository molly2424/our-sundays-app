'use client';

import { motion } from 'framer-motion';
import { Playfair_Display, Quicksand } from 'next/font/google';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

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

const navLinks = [
  { name: 'Events', href: '/events' },
  { name: 'Our Days', href: '/our-days' },
  { name: 'Retreat', href: '/retreat' },
  { name: 'About', href: '/about' },
  { name: 'Brands', href: '/brands' },
];

export default function NavV1Layout({ children }: { children: React.ReactNode }) {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={`${playfair.variable} ${quicksand.variable} min-h-screen bg-[#FDF6EC] relative`}>
      {/* Grain texture overlay */}
      <div
        className="fixed inset-0 pointer-events-none z-50 opacity-15"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Floating Pill Nav */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
        className={`fixed top-4 left-1/2 -translate-x-1/2 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#FDF6EC]/95 backdrop-blur-md shadow-lg shadow-[#3D2E2A]/10'
            : 'bg-[#3D2E2A]/40 backdrop-blur-sm'
        } rounded-full px-2 py-2`}
      >
        <div className="flex items-center gap-1">
          <Link
            href="/"
            className={`px-3 py-2 rounded-full text-sm font-medium transition-colors ${
              scrolled ? 'text-[#C45C26] hover:bg-[#D4A574]/20' : 'text-white hover:bg-white/20'
            }`}
            style={{ fontFamily: 'var(--font-playfair)' }}
          >
            OS
          </Link>
          <div className={`w-px h-4 ${scrolled ? 'bg-[#D4A574]/40' : 'bg-white/30'}`} />
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`px-3 py-2 rounded-full text-sm transition-colors ${
                pathname === link.href
                  ? scrolled
                    ? 'bg-[#C45C26] text-white'
                    : 'bg-white/90 text-[#C45C26]'
                  : scrolled
                    ? 'text-[#3D2E2A] hover:bg-[#D4A574]/20'
                    : 'text-white hover:bg-white/20'
              }`}
              style={{ fontFamily: 'var(--font-quicksand)', fontWeight: 500 }}
            >
              {link.name}
            </Link>
          ))}
          <a
            href="https://www.instagram.com/oursun_days/"
            target="_blank"
            rel="noopener noreferrer"
            className={`px-3 py-2 rounded-full text-sm transition-colors ${
              scrolled
                ? 'bg-[#C45C26] text-white hover:bg-[#8B5A3C]'
                : 'bg-white/90 text-[#C45C26] hover:bg-white'
            }`}
            style={{ fontFamily: 'var(--font-quicksand)', fontWeight: 500 }}
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
          </a>
        </div>
      </motion.nav>

      {/* Page Content */}
      <main className="pt-24">
        {children}
      </main>

      {/* Footer */}
      <footer className="px-6 py-8 border-t border-[#D4A574]/30 mt-16">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-[#8B5A3C]" style={{ fontFamily: 'var(--font-quicksand)' }}>
            © 2025 Our Sundays · Brighton & Hove
          </p>
          <p className="text-sm text-[#8B5A3C]" style={{ fontFamily: 'var(--font-quicksand)' }}>
            Made with sunshine
          </p>
        </div>
      </footer>
    </div>
  );
}
