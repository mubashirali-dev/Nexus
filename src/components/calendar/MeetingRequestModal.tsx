import React, { useState } from 'react';
import { format } from 'date-fns';
import { useMeeting, Meeting } from '../../context/MeetingContext';

interface MeetingRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedSlot?: { start: Date; end: Date } | null;
  hostId: string; // The user we are booking with
}

const MeetingRequestModal: React.FC<MeetingRequestModalProps> = ({
  isOpen,
  onClose,
  selectedSlot,
  hostId,
}) => {
  const { requestMeeting } = useMeeting();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    let start, end;

    if (selectedSlot) {
      start = selectedSlot.start;
      end = selectedSlot.end;
    } else {
      if (!date || !time) {
        alert('Please select date and time');
        return;
      }
      start = new Date(`${date}T${time}`);
      end = new Date(start.getTime() + 60 * 60 * 1000); // Default 1 hour duration
    }

    requestMeeting({
      title,
      description,
      start,
      end,
      organizerId: 'current-user-id', // In real app, get from AuthContext
      attendeeId: hostId,
      location: 'Virtual', // Default
    });
    
    onClose();
    setTitle('');
    setDescription('');
    setDate('');
    setTime('');
    alert('Meeting requested!');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-white p-6 rounded-lg w-full max-w-md shadow-xl border border-gray-100 animate-in fade-in zoom-in-95 duration-200">
        <h3 className="text-xl font-heading font-bold mb-4 text-gray-900">Request Meeting</h3>
        
        {selectedSlot ? (
          <p className="mb-4 text-sm text-gray-600 bg-gray-50 p-2 rounded">
            {format(selectedSlot.start, 'PPP p')} - {format(selectedSlot.end, 'p')}
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium mb-1 text-gray-700">Date</label>
              <input
                type="date"
                required
                className="w-full p-2 rounded-md border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1 text-gray-700">Time</label>
              <input
                type="time"
                required
                className="w-full p-2 rounded-md border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                value={time}
                onChange={(e) => setTime(e.target.value)}
              />
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-700">Topic</label>
            <input
              type="text"
              required
              className="w-full p-2 rounded-md border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Investment Discussion"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-700">Description</label>
            <textarea
              className="w-full p-2 rounded-md border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all min-h-[100px]"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Brief agenda or questions..."
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-md transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-sm font-medium bg-primary-600 text-white hover:bg-primary-700 rounded-md shadow-sm transition-colors"
            >
              Send Request
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default MeetingRequestModal;
