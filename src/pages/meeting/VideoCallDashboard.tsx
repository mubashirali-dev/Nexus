import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Video, Phone, PhoneMissed, PhoneIncoming, PhoneOutgoing, 
  Search, Clock, Users, ArrowUpRight 
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { format } from 'date-fns';

// Mock Data
const RECENT_CALLS = [
  { id: 1, name: 'Michael Rodriguez', role: 'Investor', time: new Date(Date.now() - 1000 * 60 * 30), type: 'missed', duration: '0:00' },
  { id: 2, name: 'Jennifer Lee', role: 'Investor', time: new Date(Date.now() - 1000 * 60 * 60 * 24), type: 'incoming', duration: '24:15' },
  { id: 3, name: 'David Kim', role: 'Entrepreneur', time: new Date(Date.now() - 1000 * 60 * 60 * 48), type: 'outgoing', duration: '12:30' },
];

const CONTACTS = [
  { id: 'i1', name: 'Michael Rodriguez', role: 'Investor', status: 'online', avatar: 'MR' },
  { id: 'i2', name: 'Jennifer Lee', role: 'Investor', status: 'offline', avatar: 'JL' },
  { id: 'e2', name: 'David Kim', role: 'Entrepreneur', status: 'online', avatar: 'DK' },
  { id: 'i3', name: 'Robert Chen', role: 'Investor', status: 'away', avatar: 'RC' },
  { id: 'e3', name: 'Emily Chen', role: 'Entrepreneur', status: 'offline', avatar: 'EC' },
  { id: 'e4', name: 'James Wilson', role: 'Entrepreneur', status: 'online', avatar: 'JW' },
];

import { Walkthrough } from '../../components/ui/Walkthrough';

export const VideoCallDashboard: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');

  const steps = [
    {
      target: 'body',
      content: 'Welcome to Video Calls! Connect securely with potential investors or partners.',
      placement: 'center' as const,
    },
    {
      target: '#start-meeting-btn',
      content: 'Start an instant video meeting right away.',
    },
    {
      target: '#contact-search',
      content: 'Search for specific contacts to call.',
    },
    {
      target: '#recent-calls',
      content: 'View your call history and quickly call back.',
    },
    {
      target: '#contacts-list',
      content: 'Browse your contacts and see their online status.',
    }
  ];

  const filteredContacts = CONTACTS.filter(contact => 
    contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    contact.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const startCall = (contactId: string) => {
    navigate(`/meeting/${contactId}-${Date.now()}`);
  };

  return (
    <div className="space-y-6">
      <Walkthrough steps={steps} pageKey="video_dashboard" />
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Video Calls</h1>
          <p className="text-gray-600">Connect with investors and entrepreneurs.</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          <div id="contact-search" className="relative w-full sm:w-auto">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search contacts..."
              className="w-full sm:w-64 pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button 
            id="start-meeting-btn"
            onClick={() => startCall('instant-meeting')}
            className="flex items-center justify-center gap-2 bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors w-full sm:w-auto"
          >
            <Video size={18} />
            <span>New Meeting</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Calls Section */}
        <div id="recent-calls" className="lg:col-span-2 space-y-4">
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
              <h2 className="font-semibold text-gray-900 flex items-center gap-2">
                <Clock size={18} className="text-gray-500" />
                Recent Calls
              </h2>
              <button className="text-sm text-primary-600 hover:text-primary-700 font-medium">View All</button>
            </div>
            <div className="divide-y divide-gray-100">
              {RECENT_CALLS.map((call) => (
                <div key={call.id} className="p-4 hover:bg-gray-50 flex items-center justify-between transition-colors">
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      call.type === 'missed' ? 'bg-red-50 text-red-500' : 
                      call.type === 'incoming' ? 'bg-blue-50 text-blue-500' : 'bg-green-50 text-green-500'
                    }`}>
                      {call.type === 'missed' ? <PhoneMissed size={20} /> : 
                       call.type === 'incoming' ? <PhoneIncoming size={20} /> : <PhoneOutgoing size={20} />}
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900">{call.name}</h3>
                      <div className="flex items-center gap-2 text-xs text-gray-500">
                        <span>{call.role}</span>
                        <span>•</span>
                        <span>{format(call.time, 'MMM d, h:mm a')}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm text-gray-500 hidden sm:block">{call.duration}</span>
                    <button 
                      onClick={() => startCall(`callback-${call.id}`)}
                      className="p-2 text-gray-400 hover:text-primary-600 hover:bg-primary-50 rounded-full transition-colors"
                    >
                      <Video size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Contacts Section */}
        <div id="contacts-list" className="space-y-4">
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
             <div className="px-6 py-4 border-b border-gray-100">
              <h2 className="font-semibold text-gray-900 flex items-center gap-2">
                <Users size={18} className="text-gray-500" />
                Contacts
              </h2>
            </div>
            <div className="p-2 max-h-[400px] overflow-y-auto">
              {filteredContacts.map((contact) => (
                <div key={contact.id} className="p-3 hover:bg-gray-50 rounded-lg flex items-center justify-between group transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <div className="w-10 h-10 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center font-bold text-sm">
                        {contact.avatar}
                      </div>
                      <div className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white ${
                        contact.status === 'online' ? 'bg-green-500' :
                        contact.status === 'away' ? 'bg-yellow-500' : 'bg-gray-400'
                      }`}></div>
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900 text-sm">{contact.name}</h3>
                      <p className="text-xs text-gray-500">{contact.role}</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => startCall(contact.id)}
                    className="opacity-0 group-hover:opacity-100 p-2 bg-primary-50 text-primary-600 rounded-full hover:bg-primary-100 transition-all"
                  >
                    <Phone size={16} />
                  </button>
                </div>
              ))}
              {filteredContacts.length === 0 && (
                <div className="p-8 text-center text-gray-500 text-sm">
                  No contacts found
                </div>
              )}
            </div>
            <div className="p-3 border-t border-gray-100 bg-gray-50 text-center">
              <button className="text-xs font-medium text-primary-600 hover:text-primary-700 flex items-center justify-center gap-1 mx-auto">
                View All Contacts
                <ArrowUpRight size={12} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
