/**
 * Appointment Service
 *
 * Provides an abstraction layer for accessing appointment data.
 * Implements filtering, population, and helper logic for appointments.
 */

import type { Appointment, Doctor, Patient, PopulatedAppointment } from '@/types';
import {
  MOCK_APPOINTMENTS,
  MOCK_DOCTORS,
  MOCK_PATIENTS,
  getDoctorById,
  getPatientById,
} from '@/data/mockData';

export class AppointmentService {
  /**
   * Get all appointments for a specific doctor
   */
  getAppointmentsByDoctor(doctorId: string): Appointment[] {
    return MOCK_APPOINTMENTS.filter((appt) => appt.doctorId === doctorId);
  }

  /**
   * Get appointments for a specific doctor on a specific date
   *
   * @param doctorId - The doctor's ID
   * @param date - The date to filter by
   */
  getAppointmentsByDoctorAndDate(doctorId: string, date: Date): Appointment[] {
    const targetDate = date.toDateString(); // compare only by day, not time
    return MOCK_APPOINTMENTS.filter(
      (appt) =>
        appt.doctorId === doctorId &&
        new Date(appt.startTime).toDateString() === targetDate
    );
  }

  /**
   * Get appointments for a specific doctor within a date range (for week view)
   */
  getAppointmentsByDoctorAndDateRange(
    doctorId: string,
    startDate: Date,
    endDate: Date
  ): Appointment[] {
    const start = startDate.getTime();
    const end = endDate.getTime();
    return MOCK_APPOINTMENTS.filter((appt) => {
      const time = new Date(appt.startTime).getTime();
      return appt.doctorId === doctorId && time >= start && time <= end;
    });
  }

  /**
   * Get a populated appointment (with patient and doctor objects)
   */
  getPopulatedAppointment(appointment: Appointment): PopulatedAppointment | null {
    const doctor = getDoctorById(appointment.doctorId);
    const patient = getPatientById(appointment.patientId);

    if (!doctor || !patient) return null;

    return {
      ...appointment,
      doctor,
      patient,
    };
  }

  /**
   * Get all doctors
   */
  getAllDoctors(): Doctor[] {
    return MOCK_DOCTORS;
  }

  /**
   * Get doctor by ID
   */
  getDoctorById(id: string): Doctor | undefined {
    return MOCK_DOCTORS.find((doc) => doc.id === id);
  }

  /**
   * BONUS HELPERS
   */

  /** Sort appointments by start time */
  sortAppointmentsByTime(appointments: Appointment[]): Appointment[] {
    return [...appointments].sort(
      (a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime()
    );
  }

  /** Check for overlapping appointments */
  hasOverlappingAppointments(appointments: Appointment[]): boolean {
    const sorted = this.sortAppointmentsByTime(appointments);
    for (let i = 0; i < sorted.length - 1; i++) {
      const currentEnd = new Date(sorted[i].endTime).getTime();
      const nextStart = new Date(sorted[i + 1].startTime).getTime();
      if (currentEnd > nextStart) return true;
    }
    return false;
  }
}

/**
 * Singleton instance (recommended)
 */
export const appointmentService = new AppointmentService();
