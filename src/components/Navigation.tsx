'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { href: '/', label: 'HOME' },
  { href: '/events', label: 'EVENTS' },
  { href: '/past-events', label: 'OUR DAYS' },
  { href: '/retreat', label: 'RETREAT' },
  { href: '/about', label: 'ABOUT' },
  { href: '/brands', label: 'BRANDS' },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#fdf8f4] px-3 pt-3 pb-3">
      <div className="max-w-[1600px] mx-auto rounded-xl bg-[#f4a574]">
        <div className="px-5 py-3">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center">
              <img
                src="/sundays-logo.png"
                alt="Our Sundays"
                className="h-10 md:h-12 w-auto"
              />
            </Link>

            {/* Desktop Navigation - Right aligned */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="relative group overflow-hidden"
                >
                  <motion.span
                    className={`block text-xs tracking-[0.15em] transition-colors ${
                      pathname === link.href
                        ? 'text-white'
                        : 'text-white/80 group-hover:text-white'
                    }`}
                    style={{ fontFamily: 'var(--font-nunito)' }}
                    whileHover={{ y: -2 }}
                    transition={{ duration: 0.2, ease: 'easeOut' }}
                  >
                    {link.label}
                  </motion.span>
                  {/* Animated underline on hover */}
                  <motion.span
                    className="absolute bottom-0 left-0 h-[1px] bg-white"
                    initial={{ width: pathname === link.href ? '100%' : '0%' }}
                    whileHover={{ width: '100%' }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                  />
                </Link>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-white/20 transition-colors"
            >
              {isOpen ? (
                <X className="w-5 h-5 text-white" />
              ) : (
                <Menu className="w-5 h-5 text-white" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden max-w-[1600px] mx-auto bg-[#f4a574] rounded-b-xl overflow-hidden"
          >
            <div className="px-5 py-3 space-y-3">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`block py-1.5 text-xs tracking-[0.15em] ${
                      pathname === link.href
                        ? 'text-white'
                        : 'text-white/80'
                    }`}
                    style={{ fontFamily: 'var(--font-nunito)' }}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
