'use client';

import { useMemo } from 'react';
import { addDays, startOfWeek } from 'date-fns';
import type { CalendarView, PopulatedAppointment, Doctor } from '@/types';
import { DoctorSelector } from './DoctorSelector';
import { DayView } from './DayView';
import { WeekView } from './WeekView';
import { appointmentService } from '@/services/appointmentService';
import { MOCK_APPOINTMENTS, MOCK_DOCTORS } from '@/data/mockData';

interface ScheduleViewProps {
  selectedDoctorId: string;
  selectedDate: Date;
  view: CalendarView;
  onDoctorChange: (id: string) => void;
  onDateChange: (date: Date) => void;
  onViewChange: (view: CalendarView) => void;
}

export function ScheduleView({
  selectedDoctorId,
  selectedDate,
  view,
  onDoctorChange,
  onDateChange,
  onViewChange,
}: ScheduleViewProps) {
  // lookup doctor for header
  const doctor: Doctor | undefined = useMemo(
    () => appointmentService.getDoctorById(selectedDoctorId) ?? MOCK_DOCTORS.find(d => d.id === selectedDoctorId),
    [selectedDoctorId]
  );

  // derive week start
  const weekStartDate = useMemo(() => startOfWeek(selectedDate, { weekStartsOn: 1 }), [selectedDate]);

  /**
   * Build populated appointments for the selected doctor.
   * We convert the raw appointments to PopulatedAppointment objects using the service helper.
   * Then filter by doctorId and (optionally) by date range if needed.
   */
  const populatedAppointments: PopulatedAppointment[] = useMemo(() => {
    // get all appointments for the doctor (from mock or service)
    const rawForDoctor = MOCK_APPOINTMENTS.filter(a => a.doctorId === selectedDoctorId);

    // map to populated; filter out any nulls
    const populated = rawForDoctor
      .map(a => appointmentService.getPopulatedAppointment(a))
      .filter((p): p is PopulatedAppointment => p !== null);

    // return sorted by start time (service may already do this)
    return appointmentService.sortAppointmentsByTime
      ? appointmentService.sortAppointmentsByTime(populated as any) as PopulatedAppointment[]
      : populated;
  }, [selectedDoctorId]);

  // For week view we can also compute week-specific list if desired (but DayView/WeekView both accept the same list and will filter by slot/date)
  // If you prefer to pass only week-day appointments to WeekView, uncomment below:
  // const weekAppointments = useMemo(() => {
  //   const start = weekStartDate.getTime();
  //   const end = addDays(weekStartDate, 6).getTime();
  //   return populatedAppointments.filter(a => {
  //     const s = new Date(a.startTime).getTime();
  //     return s >= start && s <= end + 24*60*60*1000;
  //   });
  // }, [populatedAppointments, weekStartDate]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-gray-200 pb-4">
       <div>
  {doctor ? (
    <div>
      <h1 className="text-2xl font-bold text-indigo-700 mb-2">
        Appointments Scheduled
      </h1>
      <h2 className="text-xl font-semibold text-gray-900">
        {doctor.name} — {doctor.specialty}
      </h2>
    </div>
  ) : (
    <h2 className="text-xl font-semibold text-gray-500">Select a Doctor</h2>
  )}
</div>

        <div className="flex flex-wrap items-center gap-3">
          <DoctorSelector selectedDoctorId={selectedDoctorId} onDoctorChange={onDoctorChange} />

          <div className="flex items-center gap-2">
            <label className="text-sm text-gray-600">Date:</label>
            <input
              type="date"
              value={selectedDate.toISOString().split('T')[0]}
              onChange={(e) => onDateChange(new Date(e.target.value))}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex gap-2">
            <button
              className={`px-4 py-2 text-sm rounded ${view === 'day' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700'}`}
              onClick={() => onViewChange('day')}
            >
              Day
            </button>
            <button
              className={`px-4 py-2 text-sm rounded ${view === 'week' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700'}`}
              onClick={() => onViewChange('week')}
            >
              Week
            </button>
          </div>
        </div>
      </div>

      <div className="min-h-[400px]">
        {view === 'day' ? (
          <DayView appointments={populatedAppointments} doctor={doctor} date={selectedDate} />
        ) : (
          <WeekView appointments={populatedAppointments} doctor={doctor} weekStartDate={weekStartDate} />
        )}
      </div>
    </div>
  );
}
