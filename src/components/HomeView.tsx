import { useState, useEffect, createElement } from 'react';
import { Button } from '~/components/ui/button';
import { Card, CardContent } from '~/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '~/components/ui/carousel';
import { MessageCircle, ChevronRight } from 'lucide-react';

// Real-time Chat Illustrations
const RealtimeMessagesIllustration = () => (
  <svg viewBox="0 0 400 280" className="w-full h-auto drop-shadow-2xl" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Mobile phone frame */}
    <g transform="translate(120, 30)">
      <rect x="0" y="0" width="160" height="220" rx="16" className="fill-white dark:fill-gray-900" filter="url(#shadow1)" />
      <rect x="0" y="0" width="160" height="32" rx="16" className="fill-gray-100 dark:fill-gray-800" />
      <rect x="0" y="24" width="160" height="8" className="fill-gray-100 dark:fill-gray-800" />
      
      {/* Status bar */}
      <circle cx="50" cy="12" r="3" className="fill-green-500" />
      <rect x="58" y="9" width="45" height="6" rx="3" className="fill-gray-700 dark:fill-gray-300" />
      <rect x="120" y="9" width="20" height="6" rx="3" className="fill-gray-400" />
      
      {/* Chat header */}
      <circle cx="20" cy="48" r="10" className="fill-blue-600" />
      <circle cx="20" cy="45" r="4" className="fill-white" />
      <path d="M 13 54 Q 13 50 20 50 Q 27 50 27 54" className="fill-white" />
      
      <rect x="38" y="42" width="60" height="6" rx="3" className="fill-gray-700 dark:fill-gray-300" />
      <rect x="38" y="51" width="35" height="4" rx="2" className="fill-green-500" />
      
      {/* Incoming message (left) */}
      <g transform="translate(0, 72)">
        <rect x="10" y="0" width="100" height="32" rx="8" className="fill-blue-600" filter="url(#shadow2)" />
        <rect x="18" y="8" width="70" height="5" rx="2.5" className="fill-white/90" />
        <rect x="18" y="16" width="55" height="4" rx="2" className="fill-white/70" />
        <text x="14" y="30" className="fill-white/60 text-[8px]">10:24 AM</text>
      </g>
      
      {/* Outgoing message (right) */}
      <g transform="translate(0, 112)">
        <rect x="50" y="0" width="100" height="32" rx="8" className="fill-gray-100 dark:fill-gray-800" filter="url(#shadow2)" />
        <rect x="58" y="8" width="75" height="5" rx="2.5" className="fill-gray-700 dark:fill-gray-300" />
        <rect x="58" y="16" width="60" height="4" rx="2" className="fill-gray-500" />
        <text x="125" y="30" className="fill-gray-400 text-[8px]">10:25 AM</text>
        {/* Double check mark */}
        <path d="M 138 26 L 140 28 L 143 25" className="stroke-blue-600" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 141 26 L 143 28 L 146 25" className="stroke-blue-600" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      
      {/* Incoming message with image */}
      <g transform="translate(0, 152)">
        <rect x="10" y="0" width="90" height="45" rx="8" className="fill-blue-600" filter="url(#shadow2)" />
        <rect x="18" y="8" width="74" height="30" rx="4" className="fill-blue-400" />
        <circle cx="35" cy="18" r="4" className="fill-white/60" />
        <polygon points="18,30 30,22 42,28 55,20 92,35 92,38 18,38" className="fill-white/40" />
        <text x="14" y="52" className="fill-white/60 text-[8px]">10:26 AM</text>
      </g>
      
      {/* Typing indicator */}
      <g transform="translate(10, 205)">
        <rect x="0" y="0" width="50" height="20" rx="6" className="fill-gray-200 dark:fill-gray-700" filter="url(#shadow2)" />
        <circle cx="15" cy="10" r="2.5" className="fill-gray-500" opacity="0.6">
          <animate attributeName="opacity" values="0.6;1;0.6" dur="1s" repeatCount="indefinite" />
        </circle>
        <circle cx="25" cy="10" r="2.5" className="fill-gray-500" opacity="0.6">
          <animate attributeName="opacity" values="0.6;1;0.6" dur="1s" begin="0.2s" repeatCount="indefinite" />
        </circle>
        <circle cx="35" cy="10" r="2.5" className="fill-gray-500" opacity="0.6">
          <animate attributeName="opacity" values="0.6;1;0.6" dur="1s" begin="0.4s" repeatCount="indefinite" />
        </circle>
      </g>
    </g>
    
    {/* Notification badge */}
    <g transform="translate(50, 80)">
      <circle cx="0" cy="0" r="28" className="fill-blue-50 dark:fill-blue-950/30" />
      <circle cx="0" cy="0" r="16" className="fill-blue-600" />
      <text x="0" y="5" className="fill-white text-xs" textAnchor="middle" fontWeight="700">3</text>
    </g>
    
    {/* Signal waves */}
    <g transform="translate(330, 100)">
      <circle cx="0" cy="0" r="28" className="fill-green-50 dark:fill-green-950/30" />
      <path d="M -8 0 Q -8 -12 4 -12 Q 16 -12 16 0 Q 16 12 4 12 Q -8 12 -8 0" className="stroke-green-600" strokeWidth="2.5" fill="none" opacity="0.3">
        <animate attributeName="opacity" values="0.3;0.8;0.3" dur="2s" repeatCount="indefinite" />
      </path>
      <path d="M -4 0 Q -4 -8 4 -8 Q 12 -8 12 0 Q 12 8 4 8 Q -4 8 -4 0" className="stroke-green-600" strokeWidth="2.5" fill="none" opacity="0.6">
        <animate attributeName="opacity" values="0.6;1;0.6" dur="2s" repeatCount="indefinite" />
      </path>
      <circle cx="4" cy="0" r="3" className="fill-green-600" />
    </g>
    
    <defs>
      <filter id="shadow1" x="-50%" y="-50%" width="200%" height="200%">
        <feDropShadow dx="0" dy="4" stdDeviation="10" floodOpacity="0.15"/>
      </filter>
      <filter id="shadow2" x="-50%" y="-50%" width="200%" height="200%">
        <feDropShadow dx="0" dy="2" stdDeviation="4" floodOpacity="0.1"/>
      </filter>
    </defs>
  </svg>
);

const GroupChatIllustration = () => (
  <svg viewBox="0 0 400 280" className="w-full h-auto drop-shadow-2xl" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Chat window */}
    <g transform="translate(70, 40)">
      <rect x="0" y="0" width="260" height="200" rx="12" className="fill-white dark:fill-gray-900" filter="url(#shadow3)" />
      
      {/* Header with group info */}
      <rect x="0" y="0" width="260" height="45" rx="12" className="fill-gray-100 dark:fill-gray-800" />
      <rect x="0" y="37" width="260" height="8" className="fill-gray-100 dark:fill-gray-800" />
      
      <text x="15" y="20" className="fill-gray-800 dark:fill-gray-200 text-sm" fontWeight="600">Team Discussion</text>
      <text x="15" y="33" className="fill-gray-500 text-[10px]">5 members • 3 online</text>
      
      {/* Group avatars */}
      <g transform="translate(180, 15)">
        <circle cx="0" cy="0" r="12" className="fill-blue-600" />
        <circle cx="0" cy="-3" r="5" className="fill-white" />
        <path d="M -6 6 Q -6 2 0 2 Q 6 2 6 6" className="fill-white" />
        
        <circle cx="22" cy="0" r="12" className="fill-green-600" />
        <circle cx="22" cy="-3" r="5" className="fill-white" />
        <path d="M 16 6 Q 16 2 22 2 Q 28 2 28 6" className="fill-white" />
        
        <circle cx="44" cy="0" r="12" className="fill-purple-600" />
        <circle cx="44" cy="-3" r="5" className="fill-white" />
        <path d="M 38 6 Q 38 2 44 2 Q 50 2 50 6" className="fill-white" />
        
        <circle cx="60" cy="0" r="12" className="fill-gray-400" />
        <text x="60" y="4" className="fill-white text-[10px]" textAnchor="middle" fontWeight="600">+2</text>
      </g>
      
      {/* Messages */}
      <g transform="translate(0, 55)">
        {/* User 1 message */}
        <circle cx="20" cy="10" r="8" className="fill-blue-600" />
        <circle cx="20" cy="8" r="3" className="fill-white" />
        <path d="M 15 13 Q 15 11 20 11 Q 25 11 25 13" className="fill-white" />
        
        <rect x="35" y="0" width="140" height="28" rx="6" className="fill-gray-100 dark:fill-gray-800" filter="url(#shadow4)" />
        <text x="42" y="12" className="fill-blue-600 text-[9px]" fontWeight="600">Sarah Chen</text>
        <rect x="42" y="16" width="100" height="4" rx="2" className="fill-gray-600 dark:fill-gray-400" />
        <rect x="42" y="22" width="80" height="3" rx="1.5" className="fill-gray-500" />
        
        {/* User 2 message */}
        <g transform="translate(0, 38)">
          <circle cx="20" cy="10" r="8" className="fill-green-600" />
          <circle cx="20" cy="8" r="3" className="fill-white" />
          <path d="M 15 13 Q 15 11 20 11 Q 25 11 25 13" className="fill-white" />
          
          <rect x="35" y="0" width="160" height="38" rx="6" className="fill-gray-100 dark:fill-gray-800" filter="url(#shadow4)" />
          <text x="42" y="12" className="fill-green-600 text-[9px]" fontWeight="600">Mike Johnson</text>
          <rect x="42" y="16" width="120" height="4" rx="2" className="fill-gray-600 dark:fill-gray-400" />
          <rect x="42" y="22" width="100" height="3" rx="1.5" className="fill-gray-500" />
          
          {/* Reaction bubbles */}
          <g transform="translate(42, 28)">
            <rect x="0" y="0" width="20" height="12" rx="6" className="fill-blue-100 dark:fill-blue-900/30 stroke-blue-300 dark:stroke-blue-700" strokeWidth="1" />
            <text x="10" y="9" className="text-[8px]" textAnchor="middle">👍 2</text>
            
            <rect x="25" y="0" width="20" height="12" rx="6" className="fill-red-100 dark:fill-red-900/30 stroke-red-300 dark:stroke-red-700" strokeWidth="1" />
            <text x="35" y="9" className="text-[8px]" textAnchor="middle">❤️ 1</text>
          </g>
        </g>
        
        {/* User 3 message */}
        <g transform="translate(0, 88)">
          <circle cx="20" cy="10" r="8" className="fill-purple-600" />
          <circle cx="20" cy="8" r="3" className="fill-white" />
          <path d="M 15 13 Q 15 11 20 11 Q 25 11 25 13" className="fill-white" />
          
          <rect x="35" y="0" width="130" height="28" rx="6" className="fill-gray-100 dark:fill-gray-800" filter="url(#shadow4)" />
          <text x="42" y="12" className="fill-purple-600 text-[9px]" fontWeight="600">Alex Rivera</text>
          <rect x="42" y="16" width="90" height="4" rx="2" className="fill-gray-600 dark:fill-gray-400" />
          <rect x="42" y="22" width="70" height="3" rx="1.5" className="fill-gray-500" />
          
          {/* Online indicator */}
          <circle cx="26" cy="16" r="3" className="fill-green-500 stroke-white dark:stroke-gray-900" strokeWidth="1.5" />
        </g>
      </g>
    </g>
    
    {/* Real-time sync icon */}
    <g transform="translate(350, 220)">
      <circle cx="0" cy="0" r="25" className="fill-blue-50 dark:fill-blue-950/30" />
      <path d="M -8 -4 L -8 -10 L -2 -10 M 8 4 L 8 10 L 2 10" className="stroke-blue-600" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M -8 -8 Q -8 -12 0 -12 Q 8 -12 8 -4" className="stroke-blue-600" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M 8 8 Q 8 12 0 12 Q -8 12 -8 4" className="stroke-blue-600" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <animateTransform
        attributeName="transform"
        type="rotate"
        from="0 0 0"
        to="360 0 0"
        dur="3s"
        repeatCount="indefinite"
      />
    </g>
    
    <defs>
      <filter id="shadow3" x="-50%" y="-50%" width="200%" height="200%">
        <feDropShadow dx="0" dy="4" stdDeviation="10" floodOpacity="0.15"/>
      </filter>
      <filter id="shadow4" x="-50%" y="-50%" width="200%" height="200%">
        <feDropShadow dx="0" dy="1" stdDeviation="3" floodOpacity="0.08"/>
      </filter>
    </defs>
  </svg>
);

const FileSharingIllustration = () => (
  <svg viewBox="0 0 400 280" className="w-full h-auto drop-shadow-2xl" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Chat conversation with file transfer */}
    <g transform="translate(80, 50)">
      <rect x="0" y="0" width="240" height="180" rx="12" className="fill-white dark:fill-gray-900" filter="url(#shadow5)" />
      
      {/* Message with file */}
      <g transform="translate(15, 15)">
        <rect x="0" y="0" width="160" height="70" rx="8" className="fill-blue-600" filter="url(#shadow6)" />
        
        {/* File preview */}
        <rect x="10" y="10" width="50" height="50" rx="6" className="fill-blue-400" />
        <rect x="18" y="18" width="34" height="4" rx="2" className="fill-white" />
        <rect x="18" y="25" width="28" height="3" rx="1.5" className="fill-white/80" />
        <rect x="18" y="31" width="32" height="3" rx="1.5" className="fill-white/80" />
        <path d="M 30 40 L 30 48 M 26 44 L 30 48 L 34 44" className="stroke-white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        
        <text x="68" y="18" className="fill-white text-[10px]" fontWeight="600">Project_File.pdf</text>
        <text x="68" y="30" className="fill-white/70 text-[8px]">2.4 MB</text>
        
        {/* Download button */}
        <rect x="68" y="38" width="80" height="18" rx="9" className="fill-white/20" />
        <text x="108" y="49" className="fill-white text-[9px]" textAnchor="middle" fontWeight="600">Download</text>
      </g>
      
      {/* Image being sent */}
      <g transform="translate(65, 95)">
        <rect x="0" y="0" width="100" height="70" rx="8" className="fill-gray-100 dark:fill-gray-800" filter="url(#shadow6)" />
        
        {/* Image preview */}
        <rect x="8" y="8" width="84" height="54" rx="4" className="fill-gradient" />
        <rect x="8" y="8" width="84" height="54" rx="4" className="fill-blue-200 dark:fill-blue-800/40" />
        <circle cx="25" cy="22" r="6" className="fill-yellow-400" />
        <polygon points="8,45 25,32 42,42 60,28 92,50 92,62 8,62" className="fill-blue-400 dark:fill-blue-600" />
        
        {/* Upload progress */}
        <rect x="8" y="58" width="84" height="4" rx="2" className="fill-gray-200 dark:fill-gray-700" />
        <rect x="8" y="58" width="52" height="4" rx="2" className="fill-blue-600">
          <animate attributeName="width" from="20" to="84" dur="3s" repeatCount="indefinite" />
        </rect>
      </g>
    </g>
    
    {/* File upload icon */}
    <g transform="translate(50, 180)">
      <circle cx="0" cy="0" r="28" className="fill-blue-50 dark:fill-blue-950/30" />
      <rect x="-10" y="-8" width="20" height="16" rx="2" className="fill-blue-600" />
      <rect x="-6" y="-4" width="12" height="2" rx="1" className="fill-white" />
      <rect x="-6" y="0" width="8" height="1.5" rx="0.75" className="fill-white/70" />
      <path d="M 0 -12 L 0 -18 M -4 -14 L 0 -18 L 4 -14" className="stroke-blue-600" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </g>
    
    {/* Cloud sync */}
    <g transform="translate(340, 70)">
      <circle cx="0" cy="0" r="30" className="fill-gray-50 dark:fill-gray-900/30" />
      <path d="M -12 2 Q -12 -4 -6 -8 Q -2 -10 2 -8 Q 4 -12 10 -10 Q 14 -8 14 -2 Q 14 2 10 4 L -8 4 Q -12 4 -12 2" className="fill-gray-400 dark:fill-gray-600" />
      <path d="M 0 -2 L 0 6 M -3 3 L 0 6 L 3 3" className="stroke-white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <animate attributeName="opacity" values="1;0.3;1" dur="2s" repeatCount="indefinite" />
      </path>
    </g>
    
    <defs>
      <filter id="shadow5" x="-50%" y="-50%" width="200%" height="200%">
        <feDropShadow dx="0" dy="4" stdDeviation="10" floodOpacity="0.15"/>
      </filter>
      <filter id="shadow6" x="-50%" y="-50%" width="200%" height="200%">
        <feDropShadow dx="0" dy="2" stdDeviation="4" floodOpacity="0.1"/>
      </filter>
    </defs>
  </svg>
);

const NotificationsIllustration = () => (
  <svg viewBox="0 0 400 280" className="w-full h-auto drop-shadow-2xl" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Notification panel */}
    <g transform="translate(100, 40)">
      <rect x="0" y="0" width="200" height="200" rx="12" className="fill-white dark:fill-gray-900" filter="url(#shadow7)" />
      
      <text x="15" y="25" className="fill-gray-800 dark:fill-gray-200 text-sm" fontWeight="600">Notifications</text>
      
      {/* Notification 1 - New message */}
      <g transform="translate(0, 40)">
        <rect x="10" y="0" width="180" height="45" rx="8" className="fill-blue-50 dark:fill-blue-950/30" filter="url(#shadow8)" />
        
        <circle cx="25" cy="22" r="10" className="fill-blue-600" />
        <path d="M 20 20 L 21 22 L 24 18" className="stroke-white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        
        <text x="42" y="18" className="fill-gray-800 dark:fill-gray-200 text-[10px]" fontWeight="600">New message from Sarah</text>
        <text x="42" y="28" className="fill-gray-500 text-[8px]">Hey! Ready for the meeting?</text>
        <text x="42" y="38" className="fill-gray-400 text-[8px]">2 min ago</text>
        
        <circle cx="185" cy="8" r="6" className="fill-blue-600" />
        <text x="185" y="11" className="fill-white text-[8px]" textAnchor="middle" fontWeight="700">1</text>
      </g>
      
      {/* Notification 2 - Mention */}
      <g transform="translate(0, 95)">
        <rect x="10" y="0" width="180" height="45" rx="8" className="fill-purple-50 dark:fill-purple-950/30" filter="url(#shadow8)" />
        
        <circle cx="25" cy="22" r="10" className="fill-purple-600" />
        <text x="25" y="26" className="fill-white text-[10px]" textAnchor="middle" fontWeight="700">@</text>
        
        <text x="42" y="18" className="fill-gray-800 dark:fill-gray-200 text-[10px]" fontWeight="600">Mike mentioned you</text>
        <text x="42" y="28" className="fill-gray-500 text-[8px]">@you Can you review this?</text>
        <text x="42" y="38" className="fill-gray-400 text-[8px]">5 min ago</text>
      </g>
      
      {/* Notification 3 - File shared */}
      <g transform="translate(0, 150)">
        <rect x="10" y="0" width="180" height="45" rx="8" className="fill-green-50 dark:fill-green-950/30" filter="url(#shadow8)" />
        
        <rect x="18" y="14" width="14" height="16" rx="2" className="fill-green-600" />
        <rect x="20" y="17" width="10" height="2" rx="1" className="fill-white" />
        <rect x="20" y="21" width="7" height="1.5" rx="0.75" className="fill-white/70" />
        
        <text x="42" y="18" className="fill-gray-800 dark:fill-gray-200 text-[10px]" fontWeight="600">Alex shared a file</text>
        <text x="42" y="28" className="fill-gray-500 text-[8px]">Design_Mockup.fig</text>
        <text x="42" y="38" className="fill-gray-400 text-[8px]">12 min ago</text>
      </g>
    </g>
    
    {/* Bell with pulse */}
    <g transform="translate(50, 140)">
      <circle cx="0" cy="0" r="30" className="fill-blue-100 dark:fill-blue-950/50">
        <animate attributeName="r" values="30;35;30" dur="2s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.5;0;0.5" dur="2s" repeatCount="indefinite" />
      </circle>
      <circle cx="0" cy="0" r="25" className="fill-blue-50 dark:fill-blue-950/30" />
      
      <path d="M -8 -4 Q -8 -10 0 -10 Q 8 -10 8 -4 L 8 4 Q 8 8 4 10 Q 2 11 0 11 Q -2 11 -4 10 Q -8 8 -8 4 Z M 0 -10 L 0 -13" className="fill-blue-600" />
      <path d="M -4 11 Q -4 14 0 14 Q 4 14 4 11" className="fill-blue-600" />
      
      <circle cx="10" cy="-8" r="6" className="fill-red-500" />
      <text x="10" y="-5" className="fill-white text-[8px]" textAnchor="middle" fontWeight="700">3</text>
    </g>
    
    {/* Activity indicator */}
    <g transform="translate(350, 140)">
      <circle cx="0" cy="0" r="25" className="fill-green-50 dark:fill-green-950/30" />
      
      <path d="M -10 0 L -4 0 L -2 -8 L 2 8 L 6 -4 L 10 0" className="stroke-green-600" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <animate attributeName="stroke-dasharray" values="0,100;100,0" dur="2s" repeatCount="indefinite" />
      </path>
    </g>
    
    <defs>
      <filter id="shadow7" x="-50%" y="-50%" width="200%" height="200%">
        <feDropShadow dx="0" dy="4" stdDeviation="10" floodOpacity="0.15"/>
      </filter>
      <filter id="shadow8" x="-50%" y="-50%" width="200%" height="200%">
        <feDropShadow dx="0" dy="1" stdDeviation="3" floodOpacity="0.08"/>
      </filter>
    </defs>
  </svg>
);

interface HomeViewProps {
  onGetStarted?: () => void;
}

export function HomeView({ onGetStarted }: HomeViewProps) {
  const [api, setApi] = useState<any>();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) {
      return;
    }

    setCurrent(api.selectedScrollSnap());

    api.on('select', () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);

  const slides = [
    {
      type: 'logo',
      title: 'Welcome to Messages',
      subtitle: 'Your all-in-one workspace',
      description: 'Connect, communicate, and collaborate seamlessly with your team',
    },
    {
      type: 'feature',
      illustration: RealtimeMessagesIllustration,
      title: 'Real-time Messaging',
      subtitle: 'Instant communication',
      description: 'Send and receive messages instantly with typing indicators and read receipts',
      features: [
        'Live delivery status',
        'Typing indicators',
      ],
    },
    {
      type: 'feature',
      illustration: GroupChatIllustration,
      title: 'Team Collaboration',
      subtitle: 'Group conversations',
      description: 'Chat with your entire team, react to messages, and stay connected',
      features: [
        'Group messaging',
        'Message reactions',
      ],
    },
    {
      type: 'feature',
      illustration: FileSharingIllustration,
      title: 'File Sharing',
      subtitle: 'Share anything instantly',
      description: 'Send files, images, and documents with real-time upload progress',
      features: [
        'Instant file transfer',
        'Cloud sync',
      ],
    },
    {
      type: 'feature',
      illustration: NotificationsIllustration,
      title: 'Smart Notifications',
      subtitle: 'Never miss a message',
      description: 'Get real-time alerts for messages, mentions, and important updates',
      features: [
        'Push notifications',
        'Activity tracking',
      ],
    },
  ];

  return (
    <div className="h-full flex flex-col bg-gray-50 dark:bg-gray-950">
      <div className="flex-1 flex items-center justify-center p-4 lg:p-6">
        <div className="w-full max-w-4xl">
          <Carousel
            setApi={setApi}
            opts={{
              align: 'center',
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {slides.map((slide, index) => (
                <CarouselItem key={index}>
                  <div className="p-1">
                    <Card className="border border-gray-200/50 dark:border-gray-700/50 overflow-hidden bg-white/70 dark:bg-gray-900/70 backdrop-blur-3xl">
                      <CardContent className="p-0">
                        {slide.type === 'logo' ? (
                          <div className="flex flex-col items-center justify-center py-12 lg:py-16 px-6 lg:px-8 text-center">
                            <div className="mb-6 lg:mb-8">
                              <div className="w-16 h-16 lg:w-20 lg:h-20 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg">
                                <MessageCircle className="w-8 h-8 lg:w-10 lg:h-10 text-white" strokeWidth={2} />
                              </div>
                            </div>

                            <div className="space-y-3 lg:space-y-4 max-w-xl">
                              <h1 className="text-3xl lg:text-4xl text-gray-900 dark:text-white">
                                {slide.title}
                              </h1>

                              <p className="text-base lg:text-lg text-gray-600 dark:text-gray-400">
                                {slide.subtitle}
                              </p>

                              <p className="text-sm text-gray-500 dark:text-gray-500 max-w-md mx-auto">
                                {slide.description}
                              </p>

                              <div className="flex items-center justify-center pt-4">
                                <Button 
                                  size="lg" 
                                  className="gap-2 bg-linear-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white transition-all duration-200 px-8" 
                                  onClick={onGetStarted}
                                >
                                  Get Started
                                  <ChevronRight className="w-4 h-4" />
                                </Button>
                              </div>
                            </div>
                          </div>
                        ) : (
                          <div className="grid lg:grid-cols-2">
                            <div className="flex items-center justify-center p-6 lg:p-10 order-2 lg:order-1">
                              <div className="w-full max-w-md">
                                {createElement(slide.illustration!)}
                              </div>
                            </div>

                            <div className="flex flex-col justify-center p-6 lg:p-10 order-1 lg:order-2">
                              <div className="space-y-4 max-w-md">
                                <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-50 dark:bg-blue-950/50 rounded-full border border-blue-100 dark:border-blue-900 w-fit">
                                  <div className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-500" />
                                  <span className="text-xs text-blue-700 dark:text-blue-400">Feature {index}</span>
                                </div>

                                <h2 className="text-2xl lg:text-3xl text-gray-900 dark:text-white">
                                  {slide.title}
                                </h2>

                                <p className="text-base lg:text-lg text-gray-600 dark:text-gray-400">
                                  {slide.subtitle}
                                </p>

                                <p className="text-sm text-gray-500 dark:text-gray-500">
                                  {slide.description}
                                </p>

                                <div className="pt-2 space-y-2">
                                  {slide.features?.map((feature, idx) => (
                                    <div key={idx} className="flex items-center gap-2.5 text-gray-700 dark:text-gray-300">
                                      <div className="w-5 h-5 rounded-full bg-blue-600 flex items-center justify-center shrink-0">
                                        <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                        </svg>
                                      </div>
                                      <span className="text-sm">{feature}</span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>

            <div className="hidden lg:block">
              <CarouselPrevious className="left-4" />
              <CarouselNext className="right-4" />
            </div>
          </Carousel>

          <div className="flex items-center justify-center gap-2 mt-6">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => api?.scrollTo(index)}
                className={`transition-all rounded-full ${
                  index === current
                    ? 'w-8 h-2 bg-blue-600 dark:bg-blue-500'
                    : 'w-2 h-2 bg-gray-300 dark:bg-gray-700 hover:bg-gray-400 dark:hover:bg-gray-600'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
