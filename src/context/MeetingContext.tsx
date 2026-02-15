import React, { createContext, useContext, useState, useEffect } from 'react';
import { addDays, setHours, setMinutes, startOfToday } from 'date-fns';

export type MeetingStatus = 'pending' | 'confirmed' | 'declined';

export interface Meeting {
  id: string;
  title: string;
  start: Date;
  end: Date;
  organizerId: string;
  attendeeId: string;
  status: MeetingStatus;
  description?: string;
  location?: string; // e.g., 'Google Meet', 'Physical'
}

export interface AvailabilitySlot {
  id: string;
  userId: string;
  start: Date;
  end: Date;
  isBooked: boolean;
}

interface MeetingContextType {
  meetings: Meeting[];
  availability: AvailabilitySlot[];
  addAvailability: (start: Date, end: Date) => void;
  removeAvailability: (id: string) => void;
  requestMeeting: (meeting: Omit<Meeting, 'id' | 'status'>) => void;
  updateMeetingStatus: (id: string, status: MeetingStatus) => void;
  updateAvailability: (id: string, start: Date, end: Date) => void;
  getUpcomingMeetings: (userId: string) => Meeting[];
}

const MeetingContext = createContext<MeetingContextType | undefined>(undefined);

export const useMeeting = () => {
  const context = useContext(MeetingContext);
  if (!context) {
    throw new Error('useMeeting must be used within a MeetingProvider');
  }
  return context;
};

// Mock Data
// Mock Data
// const MOCK_USER_ID = 'user-1'; // Removed in favor of real IDs like 'e1' and 'i1'

export const MeetingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [meetings, setMeetings] = useState<Meeting[]>([]);
  const [availability, setAvailability] = useState<AvailabilitySlot[]>([]);

  // Load some initial mock data
  useEffect(() => {
    const today = startOfToday();
    
    const initialAvailability: AvailabilitySlot[] = [
      {
        id: 'slot-1',
        userId: 'e1', // Sarah Johnson
        start: setHours(setMinutes(addDays(today, 1), 0), 10), // Tomorrow 10:00 AM
        end: setHours(setMinutes(addDays(today, 1), 0), 12),   // Tomorrow 12:00 PM
        isBooked: false,
      },
      {
        id: 'slot-2',
        userId: 'e1',
        start: setHours(setMinutes(addDays(today, 2), 0), 14), // Day after tomorrow 2:00 PM
        end: setHours(setMinutes(addDays(today, 2), 0), 16),   // Day after tomorrow 4:00 PM
        isBooked: false,
      },
      {
        id: 'slot-3',
        userId: 'i1', // Michael Rodriguez
        start: setHours(setMinutes(addDays(today, 1), 0), 14), 
        end: setHours(setMinutes(addDays(today, 1), 0), 16),
        isBooked: false,
      },
    ];

    const initialMeetings: Meeting[] = [
      {
        id: 'meet-1',
        title: 'Project Kickoff',
        start: setHours(setMinutes(today, 0), 20), // Today 8:00 PM
        end: setHours(setMinutes(today, 0), 21),   // Today 9:00 PM
        organizerId: 'i1', // Michael
        attendeeId: 'e1', // Sarah
        status: 'confirmed',
        description: 'Discussing initial investment terms and milestones.',
        location: 'Zoom',
      },
      {
        id: 'meet-2',
        title: 'Pitch Review: EcoTech',
        start: setHours(setMinutes(addDays(today, 3), 0), 11), // 3 days from now 11:00 AM
        end: setHours(setMinutes(addDays(today, 3), 0), 12),   // 3 days from now 12:00 PM
        organizerId: 'i2', // Jennifer Lee
        attendeeId: 'e1', // Sarah
        status: 'confirmed',
        description: 'Reviewing the latest pitch deck and financial projections.',
        location: 'Google Meet',
      },
      {
        id: 'meet-3',
        title: 'Quarterly Strategy Review',
        start: setHours(setMinutes(addDays(today, 5), 0), 9), 
        end: setHours(setMinutes(addDays(today, 5), 0), 11),
        organizerId: 'e1', // Sarah
        attendeeId: 'i1', // Michael
        status: 'confirmed',
        description: 'Reviewing Q1 performance and setting goals for Q2.',
        location: 'TechWave Office',
      },
      {
        id: 'meet-4',
        title: 'Networking Sync',
        start: setHours(setMinutes(addDays(today, -2), 0), 14), // 2 days ago
        end: setHours(setMinutes(addDays(today, -2), 30), 14),
        organizerId: 'e2', // David
        attendeeId: 'e1', // Sarah
        status: 'confirmed', // Past meeting
        description: 'Quick sync to discuss industry trends.',
        location: 'Phone Call',
      },
      {
        id: 'meet-5',
        title: 'Introductory Call',
        start: setHours(setMinutes(addDays(today, 7), 0), 10),
        end: setHours(setMinutes(addDays(today, 7), 30), 10),
        organizerId: 'e1',
        attendeeId: 'i3', // Robert
        status: 'declined',
        description: 'Introduction to HealthPulse platform.',
        location: 'Google Meet',
      },
      {
        id: 'meet-6',
        title: 'Follow-up Discussion',
        start: setHours(setMinutes(addDays(today, 2), 0), 13), // 2 days from now, 1 PM
        end: setHours(setMinutes(addDays(today, 2), 0), 14),   // 2 days from now, 2 PM
        organizerId: 'e2', // David
        attendeeId: 'e1', // Sarah
        status: 'confirmed',
        description: 'Discussing potential collaboration synergies.',
        location: 'Virtual',
      },
      {
        id: 'meet-7',
        title: 'Initial Consultation',
        start: setHours(setMinutes(addDays(today, -5), 0), 10), // 5 days ago
        end: setHours(setMinutes(addDays(today, -5), 0), 11),   // 5 days ago
        organizerId: 'i1', // Michael
        attendeeId: 'e1', // Sarah
        status: 'confirmed', // Past meeting
        description: 'First connect about the startup space.',
      },
      {
        id: 'meet-8',
        title: 'Partnership Opportunity',
        start: setHours(setMinutes(addDays(today, 4), 0), 10), // 4 days from now, 10 AM
        end: setHours(setMinutes(addDays(today, 4), 0), 11),   // 4 days from now, 11 AM
        organizerId: 'e1', // Sarah
        attendeeId: 'i1', // Michael
        status: 'pending',
        description: 'Exploring strategic partnership for health data integration.',
        location: 'Zoom',
      },
      {
        id: 'meet-9',
        title: 'Investment Discussion',
        start: setHours(setMinutes(addDays(today, 6), 0), 15), // 6 days from now, 3 PM
        end: setHours(setMinutes(addDays(today, 6), 0), 16),   // 6 days from now, 4 PM
        organizerId: 'i3', // Robert
        attendeeId: 'e1', // Sarah (You)
        status: 'pending',
        description: 'Discussing potential investment in your Series A round.',
        location: 'Google Meet',
      },
    ];

    setAvailability(initialAvailability);
    setMeetings(initialMeetings);
  }, []);

  const addAvailability = (start: Date, end: Date) => {
    const newSlot: AvailabilitySlot = {
      id: Math.random().toString(36).substr(2, 9),
      userId: 'e1', // Default to Sarah for now
      start,
      end,
      isBooked: false,
    };
    setAvailability((prev) => [...prev, newSlot]);
  };

  const removeAvailability = (id: string) => {
    setAvailability((prev) => prev.filter((slot) => slot.id !== id));
  };

  const updateAvailability = (id: string, start: Date, end: Date) => {
    setAvailability((prev) =>
      prev.map((slot) => (slot.id === id ? { ...slot, start, end } : slot))
    );
  };

  const requestMeeting = (meetingData: Omit<Meeting, 'id' | 'status'>) => {
    const newMeeting: Meeting = {
      ...meetingData,
      id: Math.random().toString(36).substr(2, 9),
      status: 'pending',
    };
    setMeetings((prev) => [...prev, newMeeting]);
    
    // In a real app, we would also verify if this overlaps with an availability slot and mark it booked
  };

  const updateMeetingStatus = (id: string, status: MeetingStatus) => {
    setMeetings((prev) =>
      prev.map((meet) => (meet.id === id ? { ...meet, status } : meet))
    );
  };

  const getUpcomingMeetings = (userId: string) => {
    const now = new Date();
    return meetings
      .filter(
        (m) =>
          (m.organizerId === userId || m.attendeeId === userId) &&
          m.status === 'confirmed' &&
          m.start > now
      )
      .sort((a, b) => a.start.getTime() - b.start.getTime());
  };

  return (
    <MeetingContext.Provider
      value={{
        meetings,
        availability,
        addAvailability,
        removeAvailability,
        updateAvailability,
        requestMeeting,
        updateMeetingStatus,
        getUpcomingMeetings,
      }}
    >
      {children}
    </MeetingContext.Provider>
  );
};
