'use client';

import React from 'react';
import type { PopulatedAppointment, Doctor } from '@/types';
import { format, differenceInMinutes } from 'date-fns';

interface DayViewProps {
  appointments: PopulatedAppointment[];
  doctor?: Doctor;
  date: Date;
}

export const DayView: React.FC<DayViewProps> = ({ appointments, doctor, date }) => {
  const times = Array.from({ length: 20 }, (_, i) => 8 * 60 + i * 30); // 8:00–18:00

  const formatTime = (minutes: number) => {
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    const time = new Date();
    time.setHours(h, m, 0, 0);
    return format(time, 'h:mm a'); // 12-hour with AM/PM
  };

  const dateAppointments = appointments.filter(
    (a) => new Date(a.startTime).toDateString() === date.toDateString()
  );

  const getAppointmentsForSlot = (slot: number) => {
    return dateAppointments.filter((appt) => {
      const start = new Date(appt.startTime);
      const startMins = start.getHours() * 60 + start.getMinutes();
      return startMins === slot;
    });
  };

  const doctorDisplayName = doctor
    ? doctor.name.trim().startsWith('Dr.')
      ? `${doctor.name.trim()} – ${doctor.specialty}`
      : `Dr. ${doctor.name.trim()} – ${doctor.specialty}`
    : 'Select a Doctor';

  return (
    <div className="border border-pink-200 rounded-2xl shadow-xl p-6 bg-gradient-to-br from-pink-50 via-white to-green-50">
      {/* Header */}
      <div className="mb-6">
        <h3 className="text-xl font-bold text-pink-700">{doctorDisplayName}</h3>
        <p className="text-sm text-green-700">{format(date, 'EEEE, MMMM d, yyyy')}</p>
      </div>

      {/* Time Grid */}
      <div className="divide-y divide-gray-200">
        {times.map((t) => {
          const slotTime = formatTime(t);
          const slotAppointments = getAppointmentsForSlot(t);

          return (
            <div key={t} className="flex items-start py-3 hover:bg-pink-50 transition">
              {/* Time Column */}
              <div className="w-24 text-sm text-gray-500 font-medium">{slotTime}</div>

              {/* Appointment Column */}
              <div className="flex-1">
                {slotAppointments.length > 0 ? (
                  slotAppointments.map((a) => {
                    const start = new Date(a.startTime);
                    const end = new Date(a.endTime);
                    const duration = differenceInMinutes(end, start);
                    const durationText =
                      duration <= 30 ? '30 min' : duration < 60 ? `${duration} min` : `${Math.round(duration / 60)} hr`;

                    const colorClass =
                      a.type === 'checkup'
                        ? 'bg-pink-200 border-pink-500 text-pink-800'
                        : a.type === 'consultation'
                        ? 'bg-green-200 border-green-500 text-green-800'
                        :  a.type === 'follow-up'
                        ? 'bg-lime-200 border-lime-500 text-lime-800'
                        : a.type === 'procedure'
                        ? 'bg-rose-200 border-rose-500 text-rose-800'
                        : 'bg-gray-100 border-gray-400 text-gray-700';

                    return (
                      <div
                        key={a.id}
                        className={`border ${colorClass} rounded-lg px-3 py-2 mb-2 shadow-sm`}
                      >
                        <div className="font-semibold text-sm">{a.patient?.name || 'Patient'}</div>
                        <div className="text-xs capitalize">
                          {a.type} • {format(start, 'h:mm a')} – {format(end, 'h:mm a')}
                        </div>
                        <div className="text-[11px] text-gray-600">{durationText}</div>
                      </div>
                    );
                  })
                ) : (
                  <div className="h-6" /> // empty slot spacing
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
