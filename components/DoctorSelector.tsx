'use client';

import { useState, useEffect } from 'react';
import type { Doctor } from '@/types';
import { MOCK_DOCTORS } from '@/data/mockData';

interface DoctorSelectorProps {
  selectedDoctorId: string;
  onDoctorChange: (doctorId: string) => void;
}

export function DoctorSelector({ selectedDoctorId, onDoctorChange }: DoctorSelectorProps) {
  const [doctors, setDoctors] = useState<Doctor[]>([]);

  useEffect(() => {
    setDoctors(MOCK_DOCTORS);
  }, []);

  const selectedDoctor = doctors.find((d) => d.id === selectedDoctorId);

  return (
    <div className="doctor-selector max-w-sm">
      <label className="block mb-2 text-sm font-medium text-gray-700">Select Doctor</label>
      <select
        value={selectedDoctorId}
        onChange={(e) => onDoctorChange(e.target.value)}
        className="block w-full px-4 py-2 pr-8 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
      >
        <option value="">Choose a doctor...</option>
        {doctors.map((doctor) => (
          <option key={doctor.id} value={doctor.id}>
             {doctor.name} — {doctor.specialty}
          </option>
        ))}
      </select>

      {selectedDoctor && (
        <p className="mt-2 text-xs text-gray-500">
          Viewing schedule for <strong> {selectedDoctor.name}</strong> ({selectedDoctor.specialty})
        </p>
      )}
    </div>
  );
}
