import React, { useState, useEffect } from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { useMeeting } from '../../context/MeetingContext';
import { format } from 'date-fns';

interface AvailabilityFormProps {
  isOpen: boolean;
  onClose: () => void;
  selectedSlot: { start: Date; end: Date; id?: string } | null;
}

export const AvailabilityForm: React.FC<AvailabilityFormProps> = ({
  isOpen,
  onClose,
  selectedSlot,
}) => {
  const { addAvailability, updateAvailability, removeAvailability } = useMeeting();
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (selectedSlot) {
      setStartTime(format(selectedSlot.start, "yyyy-MM-dd'T'HH:mm"));
      setEndTime(format(selectedSlot.end, "yyyy-MM-dd'T'HH:mm"));
      setIsDeleting(false);
    }
  }, [selectedSlot]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!startTime || !endTime) return;

    const start = new Date(startTime);
    const end = new Date(endTime);

    if (selectedSlot?.id) {
      updateAvailability(selectedSlot.id, start, end);
    } else {
      addAvailability(start, end);
    }
    onClose();
  };

  const confirmDelete = () => {
    if (selectedSlot?.id) {
      removeAvailability(selectedSlot.id);
      onClose();
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={selectedSlot?.id ? 'Edit Availability' : 'Add Availability'}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Start Time
          </label>
          <input
            type="datetime-local"
            value={startTime}
            onChange={(e) => setStartTime(e.target.value)}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
            required
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            End Time
          </label>
          <input
            type="datetime-local"
            value={endTime}
            onChange={(e) => setEndTime(e.target.value)}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
            required
          />
        </div>

        <div className="flex justify-end gap-3 mt-6">
          {selectedSlot?.id && (
            isDeleting ? (
              <div className="flex items-center gap-2 mr-auto">
                <span className="text-sm text-red-600 font-medium">Confirm delete?</span>
                <Button
                  type="button"
                  size="sm"
                  variant="primary"
                  className="bg-red-600 hover:bg-red-700 text-white"
                  onClick={confirmDelete}
                >
                  Yes
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  onClick={() => setIsDeleting(false)}
                >
                  No
                </Button>
              </div>
            ) : (
              <Button
                type="button"
                variant="outline"
                className="text-red-600 border-red-200 hover:bg-red-50 mr-auto"
                onClick={() => setIsDeleting(true)}
              >
                Delete
              </Button>
            )
          )}
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit">
            {selectedSlot?.id ? 'Update' : 'Add'} Date
          </Button>
        </div>
      </form>
    </Modal>
  );
};
