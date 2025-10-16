import React from 'react';
import { addDays, format } from 'date-fns';
import { AppointmentCard } from './AppointmentCard';
import type { PopulatedAppointment, Doctor } from '@/types';

interface WeekViewProps {
  appointments: PopulatedAppointment[];
  doctor?: Doctor;
  weekStartDate: Date;
}

export const WeekView: React.FC<WeekViewProps> = ({ appointments, doctor, weekStartDate }) => {
  const days = Array.from({ length: 7 }, (_, i) => addDays(weekStartDate, i));
  const times = Array.from({ length: 20 }, (_, i) => 8 * 60 + i * 60); // every hour

  const formatTime = (m: number) => `${String(Math.floor(m / 60)).padStart(2, '0')}:00`;

  return (
    <div className="border border-gray-200 rounded-lg bg-white shadow-sm overflow-x-auto">
      <h3 className="text-lg font-semibold text-gray-800 p-4 border-b border-gray-200">
        {doctor ? `Dr. ${doctor.name} – ${doctor.specialty}` : 'Select a Doctor'}
      </h3>

      <table className="min-w-full border-collapse text-sm">
        <thead className="bg-gray-100">
          <tr>
            <th className="border border-gray-200 px-2 py-2 text-left w-20">Time</th>
            {days.map((d) => (
              <th key={d.toISOString()} className="border border-gray-200 px-2 py-2 text-center">
                <div>{format(d, 'EEE')}</div>
                <div className="text-xs text-gray-500">{format(d, 'MMM d')}</div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {times.map((t) => (
            <tr key={t}>
              <td className="border border-gray-200 px-2 py-3 text-gray-600">
                {formatTime(t)}
              </td>
              {days.map((d) => {
                const slotAppointments = appointments.filter((a) => {
                  const start = new Date(a.startTime);
                  return (
                    start.getHours() * 60 + start.getMinutes() === t &&
                    start.toDateString() === d.toDateString()
                  );
                });
                return (
                  <td key={d.toISOString()} className="border border-gray-200 align-top p-1">
                    {slotAppointments.map((a) => (
                      <AppointmentCard key={a.id} appointment={a} />
                    ))}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
