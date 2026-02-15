'use client';

import { motion } from 'framer-motion';

const timeline = [
  {
    year: '2023',
    title: 'The First Sunday',
    description: 'It all started with a simple beach walk. Just a few friends looking for connection in a new city.',
  },
  {
    year: '2023',
    title: 'Growing the Circle',
    description: 'Word spread. More women joined. What started as casual meetups became something more meaningful.',
  },
  {
    year: '2024',
    title: 'Finding Our Rhythm',
    description: 'We introduced regular events - yoga, workshops, coffee mornings. A community was truly forming.',
  },
  {
    year: '2024',
    title: 'Our Sundays is Born',
    description: 'We gave ourselves a name and a mission: to create a space where women in Brighton can connect, explore, and belong.',
  },
  {
    year: '2025',
    title: 'The Adventure Continues',
    description: 'With new events, retreats on the horizon, and an ever-growing community, we\'re just getting started.',
  },
];

export default function AboutPage() {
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
          About Us
        </h1>
        <p
          className="text-lg text-[#8B5A3C] max-w-xl mx-auto"
          style={{ fontFamily: 'var(--font-quicksand)' }}
        >
          The story of how a simple idea became a community
        </p>
      </motion.div>

      {/* Founder Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="max-w-4xl mx-auto mb-24"
      >
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Profile Image Placeholder */}
          <div className="relative">
            <div className="aspect-[3/4] rounded-3xl bg-gradient-to-br from-[#D4A574]/30 to-[#C45C26]/20 overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-32 h-32 rounded-full bg-[#D4A574]/30 mx-auto mb-4 flex items-center justify-center">
                    <span className="text-5xl">👩</span>
                  </div>
                  <p
                    className="text-[#8B5A3C]/60 text-sm"
                    style={{ fontFamily: 'var(--font-quicksand)' }}
                  >
                    Profile photo
                  </p>
                </div>
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border-2 border-[#D4A574]/40 rounded-2xl -z-10" />
            <div className="absolute -top-4 -left-4 w-16 h-16 bg-[#C45C26]/10 rounded-full -z-10" />
          </div>

          {/* Bio */}
          <div>
            <h2
              className="text-3xl md:text-4xl text-[#3D2E2A] mb-2"
              style={{ fontFamily: 'var(--font-playfair)' }}
            >
              Hi, I'm [Name]
            </h2>
            <p
              className="text-[#C45C26] mb-6"
              style={{ fontFamily: 'var(--font-quicksand)', fontWeight: 500 }}
            >
              Founder of Our Sundays
            </p>
            <div className="space-y-4">
              <p
                className="text-[#3D2E2A]/80 leading-relaxed"
                style={{ fontFamily: 'var(--font-quicksand)' }}
              >
                When I moved to Brighton, I found myself craving connection. Not the kind you scroll through, but real, in-person moments with women who get it.
              </p>
              <p
                className="text-[#3D2E2A]/80 leading-relaxed"
                style={{ fontFamily: 'var(--font-quicksand)' }}
              >
                I started inviting women to join me for walks, coffee, yoga - anything to break the isolation that modern life can bring. What started as a personal quest for friendship became something bigger.
              </p>
              <p
                className="text-[#3D2E2A]/80 leading-relaxed"
                style={{ fontFamily: 'var(--font-quicksand)' }}
              >
                Our Sundays is my love letter to Brighton and to every woman looking for her people. This is a space where you can show up as you are, try new things, and find your tribe.
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Mission */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-3xl mx-auto text-center mb-24"
      >
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl shadow-[#3D2E2A]/5">
          <span
            className="text-[120px] leading-none text-[#D4A574]/30"
            style={{ fontFamily: 'Georgia, serif' }}
          >
            "
          </span>
          <p
            className="text-2xl md:text-3xl text-[#3D2E2A] leading-relaxed -mt-16 relative z-10"
            style={{ fontFamily: 'var(--font-playfair)' }}
          >
            We believe that the best moments in life are the ones shared with others. Our mission is to create a welcoming space where women can connect, explore, and find their sense of belonging.
          </p>
          <div className="mt-8 flex items-center justify-center gap-3">
            <div className="h-px w-12 bg-[#D4A574]" />
            <span
              className="text-sm tracking-[0.3em] text-[#8B5A3C] uppercase"
              style={{ fontFamily: 'var(--font-quicksand)' }}
            >
              Our Mission
            </span>
            <div className="h-px w-12 bg-[#D4A574]" />
          </div>
        </div>
      </motion.div>

      {/* Timeline */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="max-w-3xl mx-auto"
      >
        <h2
          className="text-3xl md:text-4xl text-[#3D2E2A] text-center mb-12"
          style={{ fontFamily: 'var(--font-playfair)' }}
        >
          Our Journey
        </h2>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#D4A574] via-[#C45C26] to-[#D4A574]" />

          {/* Timeline Items */}
          <div className="space-y-12">
            {timeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * index }}
                className={`relative flex items-center ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Dot */}
                <div className="absolute left-8 md:left-1/2 w-4 h-4 rounded-full bg-[#C45C26] border-4 border-[#FDF6EC] -translate-x-1/2 z-10" />

                {/* Content */}
                <div className={`ml-20 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                  <span
                    className="text-sm text-[#C45C26] font-semibold"
                    style={{ fontFamily: 'var(--font-quicksand)' }}
                  >
                    {item.year}
                  </span>
                  <h3
                    className="text-xl text-[#3D2E2A] mt-1 mb-2"
                    style={{ fontFamily: 'var(--font-playfair)' }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="text-[#3D2E2A]/70"
                    style={{ fontFamily: 'var(--font-quicksand)' }}
                  >
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Values */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-5xl mx-auto mt-24"
      >
        <h2
          className="text-3xl md:text-4xl text-[#3D2E2A] text-center mb-12"
          style={{ fontFamily: 'var(--font-playfair)' }}
        >
          What We Believe
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              icon: '🤝',
              title: 'Connection First',
              description: 'Real friendships are built in person, not through screens.',
            },
            {
              icon: '🌱',
              title: 'Growth Together',
              description: 'We encourage each other to try new things and step outside comfort zones.',
            },
            {
              icon: '💛',
              title: 'No Judgement',
              description: 'Everyone is welcome exactly as they are. This is a safe space.',
            },
          ].map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * index }}
              className="bg-white rounded-2xl p-6 text-center shadow-lg shadow-[#3D2E2A]/5"
            >
              <span className="text-4xl mb-4 block">{value.icon}</span>
              <h3
                className="text-xl text-[#3D2E2A] mb-2"
                style={{ fontFamily: 'var(--font-playfair)' }}
              >
                {value.title}
              </h3>
              <p
                className="text-[#3D2E2A]/70 text-sm"
                style={{ fontFamily: 'var(--font-quicksand)' }}
              >
                {value.description}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
