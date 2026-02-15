import React, { useState, useCallback } from 'react';
import { Views, View } from 'react-big-calendar';
import Calendar from '../ui/Calendar';
import { AvailabilityForm } from './AvailabilityForm';

const AvailabilityManager: React.FC = () => {
  const [selectedSlot, setSelectedSlot] = useState<{ start: Date; end: Date; id?: string } | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [view, setView] = useState<View>(Views.WEEK);
  const [date, setDate] = useState(new Date());

  const handleSelectSlot = useCallback(
    ({ start, end }: { start: Date; end: Date }) => {
      setSelectedSlot({ start, end });
      setIsModalOpen(true);
    },
    []
  );

  const handleSelectEvent = useCallback(
    (event: any) => {
      if (event.type === 'availability' && !event.isBooked) {
        setSelectedSlot({
          start: event.start,
          end: event.end,
          id: event.id,
        });
        setIsModalOpen(true);
      }
    },
    []
  );

  const handleClose = () => {
    setIsModalOpen(false);
    setSelectedSlot(null);
  };

  const handleNavigate = useCallback((newDate: Date) => setDate(newDate), []);
  const handleViewChange = useCallback((newView: View) => setView(newView), []);

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-heading font-bold">Manage Availability</h2>
        <div className="text-sm text-muted-foreground">
          Click and drag to add slots. Click a slot to edit or remove it.
        </div>
      </div>
      <Calendar
        onSelectSlot={handleSelectSlot}
        onSelectEvent={handleSelectEvent}
        view={view}
        date={date}
        onView={handleViewChange}
        onNavigate={handleNavigate}
      />
      <AvailabilityForm
        isOpen={isModalOpen}
        onClose={handleClose}
        selectedSlot={selectedSlot}
      />
    </div>
  );
};

export default AvailabilityManager;
