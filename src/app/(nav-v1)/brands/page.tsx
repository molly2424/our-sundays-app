'use client';

import { motion } from 'framer-motion';

const partnershipTypes = [
  {
    icon: '🎪',
    title: 'Event Sponsorship',
    description: 'Partner with us to sponsor our community events, workshops, and gatherings.',
    features: ['Brand visibility at events', 'Social media features', 'Product sampling opportunities', 'Direct engagement with our community'],
  },
  {
    icon: '🤝',
    title: 'Collaborations',
    description: 'Create unique experiences together that align with both our values.',
    features: ['Co-hosted events', 'Exclusive member offers', 'Content collaborations', 'Community takeovers'],
  },
  {
    icon: '🎁',
    title: 'Gifting & Sampling',
    description: 'Get your products into the hands of engaged, community-minded women.',
    features: ['Event goodie bags', 'Member welcome packs', 'Giveaway partnerships', 'Product reviews'],
  },
];

const values = [
  'Women-led businesses',
  'Sustainable & ethical brands',
  'Local Brighton businesses',
  'Wellness & lifestyle brands',
  'Creative & artisan makers',
  'Community-focused companies',
];

export default function BrandsPage() {
  return (
    <div className="px-6 pb-16">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16"
      >
        <h1
          className="text-5xl md:text-6xl text-[#3D2E2A] mb-4"
          style={{ fontFamily: 'var(--font-playfair)' }}
        >
          Partner With Us
        </h1>
        <p
          className="text-lg text-[#8B5A3C] max-w-2xl mx-auto"
          style={{ fontFamily: 'var(--font-quicksand)' }}
        >
          Connect your brand with an engaged community of women who value authentic experiences, meaningful connections, and supporting businesses that align with their values.
        </p>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="max-w-4xl mx-auto mb-20"
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { number: '200+', label: 'Active Members' },
            { number: '50+', label: 'Events Hosted' },
            { number: '5K+', label: 'Instagram Reach' },
            { number: '95%', label: 'Engagement Rate' },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 + index * 0.1 }}
              className="bg-white rounded-2xl p-6 text-center shadow-lg shadow-[#3D2E2A]/5"
            >
              <p
                className="text-3xl md:text-4xl text-[#C45C26] font-bold"
                style={{ fontFamily: 'var(--font-playfair)' }}
              >
                {stat.number}
              </p>
              <p
                className="text-sm text-[#8B5A3C] mt-1"
                style={{ fontFamily: 'var(--font-quicksand)' }}
              >
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Partnership Types */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="max-w-6xl mx-auto mb-20"
      >
        <h2
          className="text-3xl md:text-4xl text-[#3D2E2A] text-center mb-12"
          style={{ fontFamily: 'var(--font-playfair)' }}
        >
          Ways to Work Together
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {partnershipTypes.map((type, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * index }}
              className="bg-white rounded-3xl p-8 shadow-xl shadow-[#3D2E2A]/5 hover:shadow-2xl transition-shadow"
            >
              <span className="text-5xl mb-4 block">{type.icon}</span>
              <h3
                className="text-2xl text-[#3D2E2A] mb-3"
                style={{ fontFamily: 'var(--font-playfair)' }}
              >
                {type.title}
              </h3>
              <p
                className="text-[#3D2E2A]/70 mb-6"
                style={{ fontFamily: 'var(--font-quicksand)' }}
              >
                {type.description}
              </p>
              <ul className="space-y-2">
                {type.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-[#C45C26]" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span
                      className="text-sm text-[#3D2E2A]/80"
                      style={{ fontFamily: 'var(--font-quicksand)' }}
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Our Audience */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto mb-20"
      >
        <div className="bg-gradient-to-br from-[#D4A574]/20 to-[#C45C26]/10 rounded-3xl p-8 md:p-12">
          <h2
            className="text-3xl md:text-4xl text-[#3D2E2A] text-center mb-8"
            style={{ fontFamily: 'var(--font-playfair)' }}
          >
            Our Community
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3
                className="text-xl text-[#C45C26] mb-4"
                style={{ fontFamily: 'var(--font-playfair)' }}
              >
                Who They Are
              </h3>
              <ul className="space-y-3">
                {[
                  'Women aged 25-45',
                  'Based in Brighton & Hove',
                  'Health & wellness conscious',
                  'Socially engaged & community-minded',
                  'Value experiences over things',
                  'Active on social media',
                ].map((item, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-2 text-[#3D2E2A]/80"
                    style={{ fontFamily: 'var(--font-quicksand)' }}
                  >
                    <span className="w-2 h-2 rounded-full bg-[#C45C26]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3
                className="text-xl text-[#C45C26] mb-4"
                style={{ fontFamily: 'var(--font-playfair)' }}
              >
                What They Love
              </h3>
              <ul className="space-y-3">
                {[
                  'Local & independent businesses',
                  'Sustainable products',
                  'Wellness & self-care',
                  'Creative experiences',
                  'Good food & coffee',
                  'Meaningful connections',
                ].map((item, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-2 text-[#3D2E2A]/80"
                    style={{ fontFamily: 'var(--font-quicksand)' }}
                  >
                    <span className="w-2 h-2 rounded-full bg-[#D4A574]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Brands We Love */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-3xl mx-auto mb-20 text-center"
      >
        <h2
          className="text-3xl md:text-4xl text-[#3D2E2A] mb-8"
          style={{ fontFamily: 'var(--font-playfair)' }}
        >
          Brands We Love Working With
        </h2>
        <div className="flex flex-wrap justify-center gap-3">
          {values.map((value, index) => (
            <motion.span
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.05 * index }}
              className="px-4 py-2 bg-white rounded-full text-sm text-[#3D2E2A] shadow-md"
              style={{ fontFamily: 'var(--font-quicksand)' }}
            >
              {value}
            </motion.span>
          ))}
        </div>
      </motion.div>

      {/* Contact CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-2xl mx-auto"
      >
        <div className="bg-[#C45C26] rounded-3xl p-8 md:p-12 text-center">
          <h2
            className="text-3xl md:text-4xl text-white mb-4"
            style={{ fontFamily: 'var(--font-playfair)' }}
          >
            Let's Chat
          </h2>
          <p
            className="text-white/90 mb-8 max-w-md mx-auto"
            style={{ fontFamily: 'var(--font-quicksand)' }}
          >
            Interested in partnering with Our Sundays? We'd love to hear from you and explore how we can work together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:hello@oursundays.co.uk"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-[#C45C26] rounded-full font-medium hover:bg-[#FDF6EC] transition-colors"
              style={{ fontFamily: 'var(--font-quicksand)' }}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Email Us
            </a>
            <a
              href="https://www.instagram.com/oursun_days/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/20 text-white rounded-full font-medium hover:bg-white/30 transition-colors"
              style={{ fontFamily: 'var(--font-quicksand)' }}
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
              DM on Instagram
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
