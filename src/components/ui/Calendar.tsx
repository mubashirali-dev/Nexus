import React, { useMemo } from 'react';
import { Calendar as BigCalendar, dateFnsLocalizer, View, Views } from 'react-big-calendar';
import { format, parse, startOfWeek, getDay } from 'date-fns';
import { enUS } from 'date-fns/locale';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import { useMeeting, Meeting, AvailabilitySlot } from '../../context/MeetingContext';

const locales = {
  'en-US': enUS,
};

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek,
  getDay,
  locales,
});

interface CalendarProps {
  onSelectSlot?: (slotInfo: { start: Date; end: Date }) => void;
  onSelectEvent?: (event: Meeting | AvailabilitySlot) => void;
  view?: View;
  date?: Date;
  onView?: (view: View) => void;
  onNavigate?: (date: Date) => void;
}

const Calendar: React.FC<CalendarProps> = ({
  onSelectSlot,
  onSelectEvent,
  view = Views.WEEK,
  date,
  onView,
  onNavigate,
}) => {
  const { meetings, availability } = useMeeting();

  const events = useMemo(() => {
    // Map meetings to calendar events
    const meetingEvents = meetings.map((m) => ({
      ...m,
      type: 'meeting',
      title: m.title || 'Meeting',
    }));

    // Map availability slots to calendar events (background events or distinct color)
    const availabilityEvents = availability.map((a) => ({
      ...a,
      id: a.id,
      title: 'Available',
      start: a.start,
      end: a.end,
      type: 'availability',
      isBooked: a.isBooked,
    }));

    return [...meetingEvents, ...availabilityEvents];
  }, [meetings, availability]);

  const eventStyleGetter = (event: any) => {
    let backgroundColor = '#3B82F6'; // Primary Blue
    if (event.type === 'availability') {
      backgroundColor = event.isBooked ? '#9CA3AF' : '#10B981'; // Gray if booked, Emerald if free
    } else if (event.status === 'pending') {
      backgroundColor = '#F59E0B'; // Amber
    }

    return {
      style: {
        backgroundColor,
        borderRadius: '4px',
        opacity: 0.8,
        color: 'white',
        border: '0px',
        display: 'block',
      },
    };
  };

  return (
    <div className="h-[600px] bg-white p-4 rounded-lg shadow-sm border border-border flex flex-col">
      <div className="flex-1 min-h-0">
        <BigCalendar
          localizer={localizer}
          events={events}
          startAccessor="start"
          endAccessor="end"
          style={{ height: '100%' }}
          selectable={!!onSelectSlot}
          onSelectSlot={onSelectSlot}
          onSelectEvent={onSelectEvent}
          defaultView={Views.WEEK}
          view={view}
          date={date}
          onView={onView}
          onNavigate={onNavigate}
          eventPropGetter={eventStyleGetter}
          views={['month', 'week', 'day']}
        />
      </div>
      
      <div className="flex flex-wrap items-center gap-6 mt-4 pt-4 border-t border-gray-100 text-sm shrink-0">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-blue-500 ring-2 ring-blue-100"></span>
          <span className="text-gray-700 font-medium">Confirmed Meeting</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-emerald-500 ring-2 ring-emerald-100"></span>
          <span className="text-gray-700 font-medium">Available Slot</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-amber-500 ring-2 ring-amber-100"></span>
          <span className="text-gray-700 font-medium">Pending Request</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-gray-400 ring-2 ring-gray-100"></span>
          <span className="text-gray-700 font-medium">Booked Slot</span>
        </div>
      </div>
    </div>
  );
};

export default Calendar;
