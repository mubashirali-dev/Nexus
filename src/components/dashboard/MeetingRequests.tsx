import React from 'react';
import { useMeeting, Meeting } from '../../context/MeetingContext';
import { Card, CardHeader, CardBody } from '../ui/Card';
import { Button } from '../ui/Button';
import { Check, X, Clock } from 'lucide-react';
import { format } from 'date-fns';
import { useAuth } from '../../context/AuthContext';

export const MeetingRequests: React.FC = () => {
  const { meetings, updateMeetingStatus } = useMeeting();
  const { user } = useAuth();

  if (!user) return null;

  // Filter for meetings where the current user is the attendee (host) and status is pending
  const pendingRequests = meetings.filter(
    (m) => m.attendeeId === user.id && m.status === 'pending'
  );

  if (pendingRequests.length === 0) {
    return (
      <Card>
        <CardHeader>
          <h3 className="font-semibold text-gray-900">Meeting Requests</h3>
        </CardHeader>
        <CardBody>
          <p className="text-gray-500 text-sm text-center py-4">
            No pending meeting requests.
          </p>
        </CardBody>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-gray-900">Meeting Requests</h3>
          <span className="bg-amber-100 text-amber-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
            {pendingRequests.length} Pending
          </span>
        </div>
      </CardHeader>
      <CardBody>
        <div className="space-y-4">
          {pendingRequests.map((request) => (
            <div
              key={request.id}
              className="border border-gray-100 rounded-lg p-3 bg-gray-50 hover:bg-white hover:shadow-sm transition-all"
            >
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h4 className="font-medium text-gray-900">{request.title}</h4>
                  <p className="text-xs text-gray-500 mt-1">
                    {/* In a real app, resolve user name from ID */}
                    Requested by: Investor
                  </p>
                </div>
                <div className="flex items-center text-xs text-gray-500 bg-white px-2 py-1 rounded border border-gray-100">
                  <Clock size={12} className="mr-1" />
                  {format(request.start, 'MMM d, h:mm a')}
                </div>
              </div>
              
              {request.description && (
                <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                  {request.description}
                </p>
              )}

              <div className="flex gap-2 mt-2">
                <Button
                  size="sm"
                  variant="primary"
                  className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white"
                  leftIcon={<Check size={14} />}
                  onClick={() => updateMeetingStatus(request.id, 'confirmed')}
                >
                  Accept
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="flex-1 text-red-600 border-red-200 hover:bg-red-50"
                  leftIcon={<X size={14} />}
                  onClick={() => updateMeetingStatus(request.id, 'declined')}
                >
                  Decline
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardBody>
    </Card>
  );
};
