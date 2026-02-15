import React from 'react';
import AvailabilityManager from '../../components/calendar/AvailabilityManager';
import { MeetingList } from '../../components/calendar/MeetingList';

import { Walkthrough } from '../../components/ui/Walkthrough';

export const CalendarPage: React.FC = () => {
  const steps = [
    {
      target: 'body',
      content: 'Welcome to your Calendar! Here you can manage your availability and view upcoming meetings.',
      placement: 'center' as const,
    },
    {
      target: '#availability-manager',
      content: 'Click and drag on the calendar to set your available time slots for investors or entrepreneurs to book.',
    },
    {
      target: '#meeting-list',
      content: 'View your upcoming and past meetings here. You can join video calls directly from the meeting card.',
    }
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <Walkthrough steps={steps} pageKey="calendar" />
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Calendar & Availability</h1>
        <p className="text-gray-600">Manage your schedule and meeting slots</p>
      </div>
      
      <div id="availability-manager" className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <AvailabilityManager />
      </div>
      
      <div id="meeting-list" className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <MeetingList />
      </div>
    </div>
  );
};
