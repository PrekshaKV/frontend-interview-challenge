'use client';

import { useState } from 'react';
import { MOCK_DOCTORS } from '@/data/mockData';
import type { CalendarView } from '@/types';
import { ScheduleView } from '@/components/ScheduleView';

export default function SchedulePage() {
  const [selectedDoctorId, setSelectedDoctorId] = useState<string>(MOCK_DOCTORS[0].id);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [view, setView] = useState<CalendarView>('day');

  return (
    <main className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-indigo-50 p-10">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Header */}
        <header className="text-center my-10">
  <h1 className="text-4xl md:text-5xl font-extrabold text-indigo-700 mb-3 tracking-tight drop-shadow-sm">
    Appointment Schedule
  </h1>
  <p className="text-gray-600 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
    View, manage, and track doctor appointments with ease.
  </p>
</header>


        {/* Schedule View */}
        <div className="schedule-container">
          <ScheduleView
            selectedDoctorId={selectedDoctorId}
            selectedDate={selectedDate}
            view={view}
            onDoctorChange={setSelectedDoctorId}
            onDateChange={setSelectedDate}
            onViewChange={setView}
          />
        </div>

        {/* Footer */}
        <footer className="mt-12 w-full text-center py-6 bg-gradient-to-r from-pink-200 via-white to-green-200 rounded-t-2xl shadow-inner">
  <p className="text-gray-700 text-sm md:text-base font-medium tracking-wide">
    © 2025{" "}
    <span className="font-bold text-indigo-600 hover:text-pink-600 transition-colors duration-300">
      HealthConnect
    </span>{" "}
    — All rights reserved.
  </p>
</footer>

      </div>
    </main>
  );
}
