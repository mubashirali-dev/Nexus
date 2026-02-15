import React from 'react';
import { format } from 'date-fns';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useMeeting } from '../../context/MeetingContext';

const UpcomingMeetings: React.FC = () => {
  const { user } = useAuth();
  const { getUpcomingMeetings } = useMeeting();
  
  // Use logged in user ID, fallback to 'e1' for demo purposes if not logged in
  const meetings = getUpcomingMeetings(user?.id || 'e1');

  if (meetings.length === 0) {
    return (
      <div className="p-4 border border-border rounded-lg bg-card text-card-foreground">
        <div className="flex items-center justify-between mb-2">
        <h3 className="font-heading font-semibold">Upcoming Meetings</h3>
        <Link 
          to="/dashboard/calendar" 
          className="text-xs font-medium text-primary-600 hover:text-primary-700 hover:underline"
        >
          View All
        </Link>
      </div>
        <p className="text-muted-foreground text-sm">No upcoming meetings scheduled.</p>
      </div>
    );
  }

  return (
    <div className="p-4 border border-border rounded-lg bg-card text-card-foreground">
      <h3 className="font-heading font-semibold mb-4">Upcoming Meetings</h3>
      <div className="space-y-3">
        {meetings.slice(0, 3).map((meeting) => (
          <div
            key={meeting.id}
            className="flex flex-col gap-2 p-3 rounded-md bg-muted/50 border border-border/50"
          >
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-12 text-center bg-background rounded border border-border p-1">
                <div className="text-xs text-muted-foreground font-medium uppercase">
                  {format(meeting.start, 'MMM')}
                </div>
                <div className="text-lg font-bold">
                  {format(meeting.start, 'd')}
                </div>
              </div>
              <div>
                <h4 className="font-medium text-sm">{meeting.title}</h4>
                <p className="text-xs text-muted-foreground">
                  {format(meeting.start, 'h:mm a')} - {format(meeting.end, 'h:mm a')}
                </p>
                {meeting.location && (
                  <p className="text-xs text-muted-foreground mt-1">
                    📍 {meeting.location}
                  </p>
                )}
              </div>
            </div>
            
            <div className="text-right w-full">
              <Link to={`/meeting/${meeting.id}`}>
                <button className="text-xs font-medium bg-primary-600 text-white px-3 py-1.5 rounded-full hover:bg-primary-700 transition-colors">
                  Join Call
                </button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UpcomingMeetings;
