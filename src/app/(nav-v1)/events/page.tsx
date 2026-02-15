'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths, isToday } from 'date-fns';

const upcomingEvents = [
  { id: 1, title: 'Sunrise Yoga', date: new Date(2025, 0, 18), time: '7:00am', type: 'Wellness', location: 'Hove Beach', description: 'Start your day with gentle yoga as the sun rises over the sea.' },
  { id: 2, title: 'Beach Walk & Coffee', date: new Date(2025, 0, 25), time: '10:00am', type: 'Social', location: 'Brighton Pier', description: 'A leisurely walk along the beach followed by coffee and conversation.' },
  { id: 3, title: 'Pottery Workshop', date: new Date(2025, 1, 1), time: '2:00pm', type: 'Creative', location: 'Clay Studio Brighton', description: 'Get your hands dirty and create something beautiful.' },
  { id: 4, title: 'Sunset Meditation', date: new Date(2025, 1, 8), time: '5:30pm', type: 'Wellness', location: 'West Pier', description: 'Find your calm as the sun sets on another beautiful day.' },
  { id: 5, title: 'Book Club Brunch', date: new Date(2025, 1, 15), time: '11:00am', type: 'Social', location: 'The Flour Pot', description: 'Discuss this month\'s read over delicious brunch.' },
  { id: 6, title: 'Wild Swimming', date: new Date(2025, 1, 22), time: '8:00am', type: 'Wellness', location: 'Brighton Beach', description: 'Take the plunge with fellow cold water enthusiasts.' },
];

const typeColors: Record<string, string> = {
  Wellness: 'bg-[#7BA38F]',
  Social: 'bg-[#D4A574]',
  Creative: 'bg-[#C45C26]',
};

export default function EventsPage() {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const daysInMonth = eachDayOfInterval({ start: monthStart, end: monthEnd });

  // Pad the beginning with empty days
  const startDay = monthStart.getDay();
  const paddedDays = [...Array(startDay).fill(null), ...daysInMonth];

  const eventsOnDate = (date: Date) => {
    return upcomingEvents.filter(event => isSameDay(event.date, date));
  };

  const selectedEvents = selectedDate ? eventsOnDate(selectedDate) : [];

  return (
    <div className="px-6 pb-16">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h1
          className="text-5xl md:text-6xl text-[#3D2E2A] mb-4"
          style={{ fontFamily: 'var(--font-playfair)' }}
        >
          Upcoming Events
        </h1>
        <p
          className="text-lg text-[#8B5A3C] max-w-xl mx-auto"
          style={{ fontFamily: 'var(--font-quicksand)' }}
        >
          Join us for gatherings, workshops, and adventures around Brighton
        </p>
      </motion.div>

      <div className="max-w-6xl mx-auto grid lg:grid-cols-3 gap-8">
        {/* Calendar */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2"
        >
          <div className="bg-white rounded-3xl shadow-xl shadow-[#3D2E2A]/5 p-6 md:p-8">
            {/* Calendar Header */}
            <div className="flex items-center justify-between mb-8">
              <button
                onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
                className="p-2 hover:bg-[#FDF6EC] rounded-full transition-colors"
              >
                <svg className="w-6 h-6 text-[#3D2E2A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <h2
                className="text-2xl md:text-3xl text-[#3D2E2A]"
                style={{ fontFamily: 'var(--font-playfair)' }}
              >
                {format(currentMonth, 'MMMM yyyy')}
              </h2>
              <button
                onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
                className="p-2 hover:bg-[#FDF6EC] rounded-full transition-colors"
              >
                <svg className="w-6 h-6 text-[#3D2E2A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>

            {/* Day Headers */}
            <div className="grid grid-cols-7 gap-2 mb-4">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                <div
                  key={day}
                  className="text-center text-sm text-[#8B5A3C] font-medium py-2"
                  style={{ fontFamily: 'var(--font-quicksand)' }}
                >
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar Grid */}
            <div className="grid grid-cols-7 gap-2">
              {paddedDays.map((day, index) => {
                if (!day) {
                  return <div key={`empty-${index}`} className="aspect-square" />;
                }

                const dayEvents = eventsOnDate(day);
                const isSelected = selectedDate && isSameDay(day, selectedDate);
                const hasEvents = dayEvents.length > 0;

                return (
                  <button
                    key={day.toISOString()}
                    onClick={() => setSelectedDate(day)}
                    className={`aspect-square rounded-2xl flex flex-col items-center justify-center relative transition-all
                      ${isToday(day) ? 'ring-2 ring-[#C45C26]' : ''}
                      ${isSelected ? 'bg-[#C45C26] text-white' : 'hover:bg-[#FDF6EC]'}
                      ${!isSameMonth(day, currentMonth) ? 'opacity-30' : ''}
                    `}
                  >
                    <span
                      className={`text-lg ${isSelected ? 'text-white' : 'text-[#3D2E2A]'}`}
                      style={{ fontFamily: 'var(--font-quicksand)', fontWeight: 500 }}
                    >
                      {format(day, 'd')}
                    </span>
                    {hasEvents && (
                      <div className="flex gap-0.5 mt-1">
                        {dayEvents.slice(0, 3).map((event, i) => (
                          <span
                            key={i}
                            className={`w-1.5 h-1.5 rounded-full ${isSelected ? 'bg-white' : typeColors[event.type]}`}
                          />
                        ))}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Legend */}
            <div className="flex items-center justify-center gap-6 mt-8 pt-6 border-t border-[#D4A574]/20">
              {Object.entries(typeColors).map(([type, color]) => (
                <div key={type} className="flex items-center gap-2">
                  <span className={`w-3 h-3 rounded-full ${color}`} />
                  <span
                    className="text-sm text-[#8B5A3C]"
                    style={{ fontFamily: 'var(--font-quicksand)' }}
                  >
                    {type}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Selected Day Events / Upcoming Events */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-4"
        >
          <h3
            className="text-xl text-[#3D2E2A] mb-4"
            style={{ fontFamily: 'var(--font-playfair)' }}
          >
            {selectedDate
              ? format(selectedDate, 'EEEE, MMMM d')
              : 'Select a date'
            }
          </h3>

          {selectedDate && selectedEvents.length === 0 && (
            <p
              className="text-[#8B5A3C] italic"
              style={{ fontFamily: 'var(--font-quicksand)' }}
            >
              No events on this day
            </p>
          )}

          {(selectedEvents.length > 0 ? selectedEvents : upcomingEvents.slice(0, 3)).map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
              className="bg-white rounded-2xl p-5 shadow-lg shadow-[#3D2E2A]/5 hover:shadow-xl transition-shadow cursor-pointer group"
            >
              <div className="flex items-start justify-between mb-2">
                <span
                  className={`px-2 py-1 rounded-full text-xs text-white ${typeColors[event.type]}`}
                  style={{ fontFamily: 'var(--font-quicksand)' }}
                >
                  {event.type}
                </span>
                <span
                  className="text-sm text-[#8B5A3C]"
                  style={{ fontFamily: 'var(--font-quicksand)' }}
                >
                  {event.time}
                </span>
              </div>
              <h4
                className="text-lg text-[#3D2E2A] group-hover:text-[#C45C26] transition-colors mb-1"
                style={{ fontFamily: 'var(--font-playfair)' }}
              >
                {event.title}
              </h4>
              <p
                className="text-sm text-[#8B5A3C] mb-2"
                style={{ fontFamily: 'var(--font-quicksand)' }}
              >
                {event.location}
              </p>
              <p
                className="text-sm text-[#3D2E2A]/70 line-clamp-2"
                style={{ fontFamily: 'var(--font-quicksand)' }}
              >
                {event.description}
              </p>
              {!selectedDate && (
                <p
                  className="text-xs text-[#C45C26] mt-2"
                  style={{ fontFamily: 'var(--font-quicksand)' }}
                >
                  {format(event.date, 'MMM d, yyyy')}
                </p>
              )}
            </motion.div>
          ))}

          {!selectedDate && (
            <p
              className="text-center text-sm text-[#8B5A3C] mt-4"
              style={{ fontFamily: 'var(--font-quicksand)' }}
            >
              Click a date to see events
            </p>
          )}
        </motion.div>
      </div>
    </div>
  );
}
