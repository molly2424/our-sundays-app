'use client';

import Link from 'next/link';
import { Instagram, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#fdf8f4] px-3 py-6">
      <div className="max-w-[1600px] mx-auto rounded-2xl bg-[#faf1ec] border border-[#f0e0d6] p-8 md:p-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Email signup */}
          <div className="space-y-4">
            <h4
              className="text-lg text-[#6b4f3a]"
              style={{ fontFamily: 'var(--font-cormorant)' }}
            >
              sign up to our emails.
            </h4>
            <div className="space-y-3">
              <input
                type="email"
                placeholder="YOUR EMAIL"
                className="w-full bg-transparent border-b border-[#d4c4b4] py-2 text-xs tracking-wider text-[#8b6f5c] placeholder-[#b89a82] focus:outline-none focus:border-[#d4956a]"
              />
              <button
                className="w-full py-2 px-4 rounded-full border border-[#d4c4b4] text-xs tracking-wider text-[#8b6f5c] hover:border-[#d4956a] hover:text-[#d4956a] transition-colors"
                style={{ fontFamily: 'var(--font-nunito)' }}
              >
                SUBSCRIBE NOW
              </button>
            </div>
          </div>

          {/* Explore Links */}
          <div className="space-y-4">
            <h4
              className="text-sm text-[#8b6f5c] uppercase tracking-wider"
              style={{ fontFamily: 'var(--font-nunito)' }}
            >
              Explore
            </h4>
            <div className="flex flex-col gap-2">
              {[
                { href: '/events', label: 'Events' },
                { href: '/past-events', label: 'Our Days' },
                { href: '/retreat', label: 'Retreat' },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-[#a68b76] hover:text-[#d4956a] transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* About Links */}
          <div className="space-y-4">
            <h4
              className="text-sm text-[#8b6f5c] uppercase tracking-wider"
              style={{ fontFamily: 'var(--font-nunito)' }}
            >
              About
            </h4>
            <div className="flex flex-col gap-2">
              {[
                { href: '/about', label: 'About Us' },
                { href: '/brands', label: 'Brands' },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-[#a68b76] hover:text-[#d4956a] transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Connect */}
          <div className="space-y-4">
            <h4
              className="text-sm text-[#8b6f5c] uppercase tracking-wider"
              style={{ fontFamily: 'var(--font-nunito)' }}
            >
              Connect
            </h4>
            <div className="flex gap-3">
              <a
                href="https://www.instagram.com/oursun_days/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-[#fdf8f4] border border-[#f0e0d6] flex items-center justify-center hover:border-[#d4956a] transition-colors"
              >
                <Instagram className="w-4 h-4 text-[#a68b76]" />
              </a>
              <a
                href="mailto:hello@oursundays.co.uk"
                className="w-9 h-9 rounded-full bg-[#fdf8f4] border border-[#f0e0d6] flex items-center justify-center hover:border-[#d4956a] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#a68b76]" />
              </a>
            </div>
            <p className="text-sm text-[#a68b76]">
              @oursun_days
            </p>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-8 pt-6 border-t border-[#f0e0d6]">
          <p className="text-xs text-[#b89a82] text-center">
            &copy; {new Date().getFullYear()} Our Sundays. Made with love in Brighton.
          </p>
        </div>
      </div>
    </footer>
  );
}
