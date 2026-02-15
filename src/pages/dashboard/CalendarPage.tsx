import React from 'react';
import AvailabilityManager from '../../components/calendar/AvailabilityManager';
import { MeetingList } from '../../components/calendar/MeetingList';

export const CalendarPage: React.FC = () => {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Calendar & Availability</h1>
        <p className="text-gray-600">Manage your schedule and meeting slots</p>
      </div>
      
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <AvailabilityManager />
      </div>
      
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <MeetingList />
      </div>
    </div>
  );
};
