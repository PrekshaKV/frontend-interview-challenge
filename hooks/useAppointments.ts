/**
 * useAppointments Hook
 *
 * Custom React hook for fetching and managing appointment data.
 * Supports both single-day and date-range (week) views.
 */

import { useState, useEffect, useMemo } from 'react';
import type { Appointment, Doctor, PopulatedAppointment } from '@/types';
import { appointmentService } from '@/services/appointmentService';

/**
 * Hook parameters
 */
interface UseAppointmentsParams {
  doctorId: string;
  date: Date;
  startDate?: Date;
  endDate?: Date;
}

/**
 * Hook return value
 */
interface UseAppointmentsReturn {
  appointments: PopulatedAppointment[];
  doctor: Doctor | undefined;
  loading: boolean;
  error: Error | null;
}

/**
 * useAppointments Hook Implementation
 */
export function useAppointments(params: UseAppointmentsParams): UseAppointmentsReturn {
  const { doctorId, date, startDate, endDate } = params;

  const [appointments, setAppointments] = useState<PopulatedAppointment[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);

  /**
   * Get the doctor info from the service
   * useMemo ensures it only recalculates when doctorId changes
   */
  const doctor = useMemo(() => {
    if (!doctorId) return undefined;
    return appointmentService.getDoctorById(doctorId);
  }, [doctorId]);

  /**
   * Fetch appointments whenever parameters change
   */
  useEffect(() => {
    async function fetchAppointments() {
      try {
        setLoading(true);
        setError(null);

        let results: Appointment[] = [];

        // ✅ Fetch appointments depending on view type
        if (doctorId && startDate && endDate) {
          results = appointmentService.getAppointmentsByDoctorAndDateRange(
            doctorId,
            startDate,
            endDate
          );
        } else if (doctorId && date) {
          results = appointmentService.getAppointmentsByDoctorAndDate(doctorId, date);
        } else {
          results = [];
        }

        // ✅ Sort appointments by time
        results = appointmentService.sortAppointmentsByTime(results);

        // ✅ Populate with patient & doctor info
        const populated: PopulatedAppointment[] = results
          .map(a => appointmentService.getPopulatedAppointment(a))
          .filter((a): a is PopulatedAppointment => a !== null);

        setAppointments(populated);
      } catch (err) {
        console.error('Error fetching appointments:', err);
        setError(err instanceof Error ? err : new Error('Unknown error'));
      } finally {
        setLoading(false);
      }
    }

    fetchAppointments();
  }, [doctorId, date, startDate, endDate]);

  return {
    appointments,
    doctor,
    loading,
    error,
  };
}

/**
 * BONUS HOOKS (optional convenience wrappers)
 */

// ✅ Day view hook
export function useDayViewAppointments(doctorId: string, date: Date) {
  return useAppointments({ doctorId, date });
}

// ✅ Week view hook
export function useWeekViewAppointments(
  doctorId: string,
  startDate: Date,
  endDate: Date
) {
  return useAppointments({ doctorId, date: startDate, startDate, endDate });
}

// ✅ Hook to get all doctors
export function useDoctors(): Doctor[] {
  return useMemo(() => appointmentService.getAllDoctors(), []);
}
