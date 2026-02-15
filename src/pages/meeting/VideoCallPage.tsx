import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  Mic, MicOff, Video, VideoOff, PhoneOff, 
  Monitor, Settings, Users, MessageSquare, 
  MoreVertical, Shield, X 
} from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

export const VideoCallPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [isAudioEnabled, setIsAudioEnabled] = useState(true);
  const [isVideoEnabled, setIsVideoEnabled] = useState(true);
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const [showChat, setShowChat] = useState(false);
  
  const localVideoRef = useRef<HTMLVideoElement>(null);
  
  // Mock connecting state
  const [connectionStatus, setConnectionStatus] = useState<'connecting' | 'connected' | 'disconnected'>('connecting');

  useEffect(() => {
    // Simulate connection delay
    const timer = setTimeout(() => {
      setConnectionStatus('connected');
      toast.success('Connected to meeting');
    }, 1500);
    
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    let stream: MediaStream | null = null;

    const startVideo = async () => {
      try {
        if (isVideoEnabled) {
          stream = await navigator.mediaDevices.getUserMedia({ 
            video: true, 
            audio: true 
          });
          
          if (localVideoRef.current) {
            localVideoRef.current.srcObject = stream;
          }
        }
      } catch (err) {
        console.error('Error accessing media devices:', err);
        toast.error('Could not access camera/microphone');
        setIsVideoEnabled(false);
      }
    };

    startVideo();

    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [isVideoEnabled]);

  const toggleAudio = () => {
    setIsAudioEnabled(!isAudioEnabled);
    // In a real app, we would toggle the audio track here
    toast(isAudioEnabled ? 'Microphone muted' : 'Microphone unmuted', {
      icon: isAudioEnabled ? '🔇' : '🎤',
    });
  };

  const toggleVideo = () => {
    setIsVideoEnabled(!isVideoEnabled);
  };

  const toggleScreenShare = async () => {
    if (!isScreenSharing) {
      try {
        // Mock screen share for UI demo or actually try to get display media if supported
        // await navigator.mediaDevices.getDisplayMedia({ video: true });
        setIsScreenSharing(true);
        toast.success('Screen sharing started');
      } catch (err) {
        console.error('Error sharing screen:', err);
        toast.error('Could not share screen');
      }
    } else {
      setIsScreenSharing(false);
      toast.success('Screen sharing stopped');
    }
  };

  const endCall = () => {
    setConnectionStatus('disconnected');
    setTimeout(() => {
      navigate('/dashboard/entrepreneur'); // Customize return path based on user role?
      toast.success('Meeting ended');
    }, 500);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] bg-gray-900 text-white overflow-hidden rounded-xl shadow-2xl">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 bg-gray-900/90 backdrop-blur-sm z-10 border-b border-gray-800">
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center w-8 h-8 rounded bg-primary-600 font-bold text-sm">
            Nx
          </div>
          <div>
            <h1 className="font-semibold text-sm md:text-base">Strategy Overview - Q1</h1>
            <p className="text-xs text-gray-400">ID: {id}</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-400 bg-gray-800 px-3 py-1.5 rounded-full">
          <Shield size={12} className="text-emerald-500 mr-1" />
          Encrypted
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex relative">
        {/* Main Video Area (Remote Peer Placeholder) */}
        <div className="flex-1 flex items-center justify-center bg-black relative">
          {connectionStatus === 'connecting' ? (
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500 mx-auto mb-4"></div>
              <p className="text-gray-400">Connecting to secure room...</p>
            </div>
          ) : (
            <div className="relative w-full h-full flex items-center justify-center">
              {/* Mock Remote Peer */}
              <div className="w-full h-full flex flex-col items-center justify-center bg-gray-800">
                 <div className="w-32 h-32 rounded-full bg-indigo-600 flex items-center justify-center text-4xl font-bold mb-4 shadow-xl">
                   JP
                 </div>
                 <h2 className="text-xl font-semibold">Jennifer Parker</h2>
                 <p className="text-indigo-200 text-sm">Investor • TechVentures</p>
              </div>
              
              {/* Local User Video (PIP) */}
                 <div className="absolute top-20 right-4 w-32 h-24 md:bottom-6 md:right-6 md:top-auto md:w-48 md:h-36 bg-gray-900 rounded-lg overflow-hidden border border-gray-700 shadow-2xl transition-all md:hover:w-64 md:hover:h-48 cursor-pointer z-20">
                 {isVideoEnabled ? (
                   <video 
                     ref={localVideoRef} 
                     autoPlay 
                     muted 
                     playsInline 
                     className="w-full h-full object-cover transform scale-x-[-1]" 
                   />
                 ) : (
                   <div className="w-full h-full flex items-center justify-center bg-gray-800 text-gray-500">
                     <VideoOff size={24} />
                   </div>
                 )}
                 <div className="absolute bottom-1 left-1 md:bottom-2 md:left-2 text-[10px] md:text-xs font-medium text-white/90 bg-black/40 px-1.5 py-0.5 rounded">
                   You
                 </div>
               </div>
             </div>
           )}
         </div>
 
         {/* Chat Sidebar (Responsive) */}
         {showChat && (
           <div className="absolute inset-0 z-30 md:static md:w-80 bg-gray-900 border-l border-gray-800 flex flex-col">
             <div className="p-4 border-b border-gray-800 font-semibold flex justify-between items-center">
                <span>In-call Messages</span>
                <button onClick={() => setShowChat(false)} className="md:hidden text-gray-400">
                    <X size={20} />
                </button>
             </div>
             <div className="flex-1 p-4 overflow-y-auto space-y-4">
               <div className="bg-gray-800 p-3 rounded-lg rounded-tl-none self-start max-w-[85%]">
                 <p className="text-xs text-gray-400 mb-1">Jennifer Parker</p>
                 <p className="text-sm">Hi! I can see you clearly. Ready to start?</p>
               </div>
             </div>
             <div className="p-4 border-t border-gray-800">
               <div className="flex gap-2">
                 <input 
                   type="text" 
                   placeholder="Send a message..." 
                   className="flex-1 bg-gray-800 border-transparent rounded-lg text-sm focus:ring-1 focus:ring-primary-500 text-white"
                 />
                 <button className="p-2 bg-primary-600 rounded-lg hover:bg-primary-700">
                   <MessageSquare size={16} />
                 </button>
               </div>
             </div>
           </div>
         )}
      </div>

      {/* Control Bar */}
      <div className="h-20 bg-gray-900 border-t border-gray-800 flex items-center justify-center gap-2 md:gap-4 px-2 md:px-6 z-20">
        {/* Left Controls */}
        <div className="absolute left-6 hidden md:flex items-center gap-2 text-gray-400">
          <p className="text-xs font-mono">{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
          <div className="h-4 w-px bg-gray-700 mx-2"></div>
          <p className="text-xs">Invited: 2</p>
        </div>

        {/* Center Controls */}
        <div className="flex items-center gap-2 md:gap-3">
          <Button
            onClick={toggleAudio}
            className={`rounded-full w-10 h-10 md:w-12 md:h-12 p-0 flex items-center justify-center transition-all ${isAudioEnabled ? 'bg-gray-800 hover:bg-gray-700 text-white border-0' : 'bg-red-500/20 text-red-500 hover:bg-red-500/30 border-red-500/50'}`}
          >
            {isAudioEnabled ? <Mic size={20} /> : <MicOff size={20} />}
          </Button>
          
          <Button
            onClick={toggleVideo}
            className={`rounded-full w-10 h-10 md:w-12 md:h-12 p-0 flex items-center justify-center transition-all ${isVideoEnabled ? 'bg-gray-800 hover:bg-gray-700 text-white border-0' : 'bg-red-500/20 text-red-500 hover:bg-red-500/30 border-red-500/50'}`}
          >
            {isVideoEnabled ? <Video size={20} /> : <VideoOff size={20} />}
          </Button>

          <Button
            onClick={toggleScreenShare}
            className={`rounded-full w-10 h-10 md:w-12 md:h-12 p-0 flex items-center justify-center transition-all ${isScreenSharing ? 'bg-primary-500/20 text-primary-500 border-primary-500/50' : 'bg-gray-800 hover:bg-gray-700 text-white border-0'}`}
          >
            <Monitor size={20} />
          </Button>
          
          <Button
            className="rounded-full w-10 h-10 md:w-12 md:h-12 p-0 flex items-center justify-center bg-gray-800 hover:bg-gray-700 text-white border-0"
          >
            <MoreVertical size={20} />
          </Button>

          <Button
            onClick={endCall}
            className="rounded-full w-12 h-10 md:w-16 md:h-12 flex items-center justify-center bg-red-600 hover:bg-red-700 text-white border-0 ml-2 md:ml-4 px-0 md:px-6"
          >
            <PhoneOff size={24} />
          </Button>
        </div>

        {/* Right Controls */}
        <div className="absolute right-6 hidden md:flex items-center gap-3">
          <Button 
            onClick={() => setShowChat(!showChat)}
            className={`rounded-full w-10 h-10 p-0 flex items-center justify-center border-0 ${showChat ? 'bg-primary-600 text-white' : 'bg-gray-800 text-gray-400 hover:text-white'}`}
          >
            <MessageSquare size={18} />
          </Button>
          <Button className="rounded-full w-10 h-10 p-0 flex items-center justify-center bg-gray-800 text-gray-400 hover:text-white border-0">
            <Users size={18} />
          </Button>
          <Button className="rounded-full w-10 h-10 p-0 flex items-center justify-center bg-gray-800 text-gray-400 hover:text-white border-0">
            <Settings size={18} />
          </Button>
        </div>
      </div>
    </div>
  );
};
