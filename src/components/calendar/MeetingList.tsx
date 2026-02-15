import React, { useState } from 'react';
import { useMeeting, Meeting } from '../../context/MeetingContext';
import { useAuth } from '../../context/AuthContext';
import { format } from 'date-fns';
import { Calendar, Clock, MapPin, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import { Badge } from '../ui/Badge';
import { Card, CardHeader, CardBody } from '../ui/Card';

export const MeetingList: React.FC = () => {
  const { meetings } = useMeeting();
  const { user } = useAuth();
  const [filter, setFilter] = useState<'all' | 'upcoming' | 'pending' | 'past'>('all');

  if (!user) return null;

  const now = new Date();

  const filteredMeetings = meetings
    .filter((m) => m.organizerId === user.id || m.attendeeId === user.id)
    .filter((m) => {
      if (filter === 'all') return true;
      if (filter === 'upcoming') return m.start > now && m.status === 'confirmed';
      if (filter === 'pending') return m.status === 'pending';
      if (filter === 'past') return m.start < now;
      return true;
    })
    .sort((a, b) => b.start.getTime() - a.start.getTime()); // Newest first

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'confirmed':
        return <Badge variant="success">Confirmed</Badge>;
      case 'pending':
        return <Badge variant="warning">Pending</Badge>;
      case 'declined':
        return <Badge variant="error">Declined</Badge>;
      default:
        return <Badge variant="gray">{status}</Badge>;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed':
        return <CheckCircle size={16} className="text-emerald-500" />;
      case 'pending':
        return <AlertCircle size={16} className="text-amber-500" />;
      case 'declined':
        return <XCircle size={16} className="text-red-500" />;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-heading font-semibold">Your Meetings</h2>
        <div className="flex flex-wrap gap-2">
          {(['all', 'upcoming', 'pending', 'past'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1 text-sm rounded-full transition-colors ${
                filter === f
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4">
        {filteredMeetings.length > 0 ? (
          filteredMeetings.map((meeting) => (
            <Card key={meeting.id} className="hover:shadow-md transition-shadow">
              <div className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-lg ${
                    meeting.status === 'confirmed' ? 'bg-emerald-50' : 
                    meeting.status === 'pending' ? 'bg-amber-50' : 'bg-red-50'
                  }`}>
                    {getStatusIcon(meeting.status)}
                  </div>
                  
                  <div>
                    <h3 className="font-semibold text-gray-900">{meeting.title}</h3>
                    <div className="flex flex-wrap gap-3 mt-1 text-sm text-gray-500">
                      <div className="flex items-center">
                        <Calendar size={14} className="mr-1" />
                        {format(meeting.start, 'MMM d, yyyy')}
                      </div>
                      <div className="flex items-center">
                        <Clock size={14} className="mr-1" />
                        {format(meeting.start, 'h:mm a')} - {format(meeting.end, 'h:mm a')}
                      </div>
                      {meeting.location && (
                        <div className="flex items-center">
                          <MapPin size={14} className="mr-1" />
                          {meeting.location}
                        </div>
                      )}
                    </div>
                    {meeting.description && (
                      <p className="text-sm text-gray-600 mt-2">
                        {meeting.description}
                      </p>
                    )}
                  </div>
                </div>
                
                <div className="flex flex-col items-end gap-2">
                  {getStatusBadge(meeting.status)}
                  <div className="text-xs text-gray-400">
                    ID: {meeting.id.slice(0, 8)}
                  </div>
                </div>
              </div>
            </Card>
          ))
        ) : (
          <div className="text-center py-12 bg-gray-50 rounded-lg border border-dashed border-gray-200">
            <Calendar size={48} className="mx-auto text-gray-300 mb-4" />
            <h3 className="text-lg font-medium text-gray-900">No meetings found</h3>
            <p className="text-gray-500">
              {filter === 'all' 
                ? "You haven't scheduled any meetings yet." 
                : `No ${filter} meetings found.`}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
