import React from 'react';
import type { PopulatedAppointment } from '@/types';

interface AppointmentCardProps {
  appointment: PopulatedAppointment;
}

export const AppointmentCard: React.FC<AppointmentCardProps> = ({ appointment }) => {
  const colorMap: Record<string, string> = {
    checkup: 'bg-blue-100 border-blue-400 text-blue-700',
    consultation: 'bg-green-100 border-green-400 text-green-700',
    followup: 'bg-orange-100 border-orange-400 text-orange-700',
    procedure: 'bg-purple-100 border-purple-400 text-purple-700',
  };

  const colorClass = colorMap[appointment.type] || 'bg-gray-100 border-gray-300 text-gray-700';

  return (
    <div
      className={`border-l-4 ${colorClass} rounded-md p-2 mb-2 text-sm shadow-sm hover:shadow-md transition-shadow`}
    >
      <div className="font-medium">{appointment.patient?.name}</div>
      <div className="text-xs capitalize">{appointment.type}</div>
      <div className="text-xs text-gray-500 mt-1">
        {new Date(appointment.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} -{' '}
        {new Date(appointment.endTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
      </div>
    </div>
  );
};
