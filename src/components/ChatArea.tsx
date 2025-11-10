import React, { useState, useRef, useEffect } from 'react';
import { Button } from './ui/button';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { ChatMessage } from './ChatMessage';
import { ChatInput } from './ChatInput';
import { UserProfileModal } from './UserProfileModal';
import { GroupInfoModal } from './GroupInfoModal';
import {
  Search,
  Phone,
  Video,
  Info,
  PanelLeftClose,
  PanelRightClose,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface Message {
  id: string;
  message: string;
  timestamp: string;
  isSent: boolean;
  userName?: string;
  avatar?: string;
  status: 'read' | 'delivered' | 'sent' | 'sending';
  image?: string;
  audio?: { url: string; duration: string };
  video?: { url: string; duration: string };
}

interface ChatInfo {
  name: string;
  members?: number;
  avatar: string;
  status: 'online' | 'offline' | 'away';
  isGroup: boolean;
  userData?: User;
  description?: string;
  createdDate?: string;
  groupMembers?: Array<{
    id: string;
    name: string;
    avatar: string;
    status: 'online' | 'offline' | 'away';
    role: 'owner' | 'admin' | 'member';
  }>;
}

interface User {
  id: string;
  name: string;
  username?: string;
  avatar: string;
  status: 'online' | 'offline' | 'away';
  email?: string;
  phone?: string;
  location?: string;
  jobTitle?: string;
  department?: string;
  joinDate?: string;
  bio?: string;
  timezone?: string;
}

interface ChatAreaProps {
  chatId: string;
  onInfoToggle: () => void;
  showInfo: boolean;
  onSidebarToggle?: () => void;
  showSidebar?: boolean;
}

export function ChatArea({ chatId, onInfoToggle, showInfo, onSidebarToggle, showSidebar }: ChatAreaProps) {
  const { t } = useTranslation();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      message: 'omg, this is amazing',
      timestamp: '14:46',
      isSent: false,
      userName: 'Florencio Dorrance',
      avatar: '',
      status: 'read' as const,
    },
    {
      id: '2',
      message: 'perfect! ✅',
      timestamp: '14:46',
      isSent: false,
      userName: 'Florencio Dorrance',
      status: 'read' as const,
    },
    {
      id: '3',
      message: '',
      timestamp: '14:47',
      isSent: false,
      userName: 'Florencio Dorrance',
      status: 'read' as const,
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400',
    },
    {
      id: '4',
      message: 'How are you?',
      timestamp: '14:48',
      isSent: true,
      status: 'read' as const,
    },
    {
      id: '5',
      message: '',
      timestamp: '14:49',
      isSent: false,
      userName: 'Florencio Dorrance',
      status: 'read' as const,
      audio: {
        url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
        duration: '2:45',
      },
    },
    {
      id: '6',
      message: 'just ideas for next time',
      timestamp: '14:50',
      isSent: false,
      userName: 'Florencio Dorrance',
      status: 'read' as const,
    },
    {
      id: '7',
      message: 'I\'ll be there in 2 mins ⏰',
      timestamp: '14:51',
      isSent: false,
      userName: 'Florencio Dorrance',
      status: 'read' as const,
    },
    {
      id: '8',
      message: 'woohoooo',
      timestamp: '14:52',
      isSent: true,
      status: 'read' as const,
    },
    {
      id: '9',
      message: 'Haha oh man',
      timestamp: '14:53',
      isSent: true,
      status: 'read' as const,
    },
    {
      id: '10',
      message: 'Haha that\'s terrifying 😂',
      timestamp: '14:55',
      isSent: true,
      status: 'read' as const,
    },
    {
      id: '11',
      message: 'aww',
      timestamp: '14:56',
      isSent: false,
      userName: 'Florencio Dorrance',
      status: 'read' as const,
    },
    {
      id: '12',
      message: 'omg, this is amazing',
      timestamp: '14:58',
      isSent: false,
      userName: 'Florencio Dorrance',
      status: 'read' as const,
    },
    {
      id: '13',
      message: 'woohoooo 🔥',
      timestamp: '15:00',
      isSent: false,
      userName: 'Florencio Dorrance',
      status: 'read' as const,
    },
    {
      id: '14',
      message: '<h3>Meeting Notes</h3><ul><li>Review design mockups</li><li>Discuss API integration</li><li>Plan next sprint</li></ul>',
      timestamp: '15:02',
      isSent: false,
      userName: 'Florencio Dorrance',
      status: 'read' as const,
    },
    {
      id: '15',
      message: '<p>Thanks! Here are the <strong>key points</strong>:</p><ol><li>Launch date: <em>Next Monday</em></li><li>Budget: <code>$50,000</code></li><li>Team size: 5 members</li></ol>',
      timestamp: '15:04',
      isSent: true,
      status: 'read' as const,
    },
    {
      id: '16',
      message: '<blockquote>The best way to predict the future is to invent it.</blockquote><p>- Alan Kay</p>',
      timestamp: '15:06',
      isSent: false,
      userName: 'Florencio Dorrance',
      status: 'read' as const,
    },
  ]);

  const [isTyping, _setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [showUserProfile, setShowUserProfile] = useState(false);
  const [showGroupInfo, setShowGroupInfo] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [_showSearch, _setShowSearch] = useState(false);
  const [_searchQuery, _setSearchQuery] = useState('');
  const [_searchResults, _setSearchResults] = useState<number[]>([]);
  const [_currentSearchIndex, _setCurrentSearchIndex] = useState(0);

  // Mock user data
  const mockUsers = {
    'Florencio Dorrance': {
      id: '1',
      name: 'Florencio Dorrance',
      avatar: '',
      status: 'online' as const,
      email: 'florencio.dorrance@company.com',
      phone: '+1 (555) 123-4567',
      location: 'San Francisco, CA',
      jobTitle: 'Senior Product Designer',
      department: 'Design',
      joinDate: 'January 2023',
      bio: 'Passionate about creating beautiful and intuitive user experiences. Love working with cross-functional teams to bring ideas to life.',
      timezone: 'PST (UTC-8)',
    },
    'Sarah Chen': {
      id: '2',
      name: 'Sarah Chen',
      avatar: '',
      status: 'online' as const,
      email: 'sarah.chen@company.com',
      phone: '+1 (555) 234-5678',
      location: 'New York, NY',
      jobTitle: 'Lead UX Designer',
      department: 'Design',
      joinDate: 'March 2022',
      bio: 'Specializing in user research and interaction design. Always excited to solve complex problems.',
      timezone: 'EST (UTC-5)',
    },
    'John Doe': {
      id: '3',
      name: 'John Doe',
      avatar: '',
      status: 'online' as const,
      email: 'john.doe@company.com',
      phone: '+1 (555) 345-6789',
      location: 'Austin, TX',
      jobTitle: 'UI Designer',
      department: 'Design',
      joinDate: 'June 2023',
      bio: 'Focused on creating pixel-perfect interfaces and design systems.',
      timezone: 'CST (UTC-6)',
    },
  };

  const chatInfo = {
    '1': { 
      name: 'Design Team', 
      members: 12, 
      avatar: '', 
      status: 'online' as const,
      isGroup: true,
      description: 'A collaborative space for our design team to share ideas, feedback, and coordinate on projects.',
      createdDate: 'Jan 2023',
      groupMembers: [
        { id: '1', name: 'Sarah Chen', avatar: '', status: 'online' as const, role: 'owner' as const },
        { id: '2', name: 'John Doe', avatar: '', status: 'online' as const, role: 'admin' as const },
        { id: '3', name: 'Alice Johnson', avatar: '', status: 'away' as const, role: 'member' as const },
        { id: '4', name: 'Bob Smith', avatar: '', status: 'offline' as const, role: 'member' as const },
        { id: '5', name: 'Emma Wilson', avatar: '', status: 'online' as const, role: 'member' as const },
        { id: '6', name: 'Florencio Dorrance', avatar: '', status: 'online' as const, role: 'admin' as const },
        { id: '7', name: 'Michael Zhang', avatar: '', status: 'online' as const, role: 'member' as const },
        { id: '8', name: 'Lisa Anderson', avatar: '', status: 'away' as const, role: 'member' as const },
        { id: '9', name: 'David Kim', avatar: '', status: 'offline' as const, role: 'member' as const },
        { id: '10', name: 'Sophie Martinez', avatar: '', status: 'online' as const, role: 'member' as const },
        { id: '11', name: 'James Wilson', avatar: '', status: 'online' as const, role: 'member' as const },
        { id: '12', name: 'Emily Brown', avatar: '', status: 'away' as const, role: 'member' as const },
      ]
    },
    '2': { 
      name: 'Nguyễn Văn An', 
      members: 0, 
      avatar: '', 
      status: 'online' as const, 
      isGroup: false, 
      groupMembers: [],
      userData: {
        id: '100',
        name: 'Nguyễn Văn An',
        avatar: '',
        status: 'online' as const,
        email: 'nguyen.an@company.com',
        phone: '+84 123 456 789',
        location: 'Ho Chi Minh City, Vietnam',
        jobTitle: 'Frontend Developer',
        department: 'Engineering',
        joinDate: 'August 2022',
        bio: 'Passionate developer focused on creating amazing web experiences with React and TypeScript.',
        timezone: 'ICT (UTC+7)',
      }
    },
    '3': { 
      name: 'Marketing Squad', 
      members: 8, 
      avatar: '', 
      status: 'online' as const,
      isGroup: true,
      description: 'Marketing team coordination and campaign planning hub.',
      createdDate: 'March 2023',
      groupMembers: [
        { id: '1', name: 'Mike Ross', avatar: '', status: 'online' as const, role: 'owner' as const },
        { id: '2', name: 'Rachel Zane', avatar: '', status: 'online' as const, role: 'admin' as const },
        { id: '3', name: 'Harvey Specter', avatar: '', status: 'away' as const, role: 'member' as const },
        { id: '4', name: 'Jessica Pearson', avatar: '', status: 'online' as const, role: 'admin' as const },
        { id: '5', name: 'Louis Litt', avatar: '', status: 'offline' as const, role: 'member' as const },
        { id: '6', name: 'Donna Paulsen', avatar: '', status: 'online' as const, role: 'member' as const },
        { id: '7', name: 'Katrina Bennett', avatar: '', status: 'away' as const, role: 'member' as const },
        { id: '8', name: 'Samantha Wheeler', avatar: '', status: 'online' as const, role: 'member' as const },
      ]
    },
  };

  const currentChat: ChatInfo = chatInfo[chatId as keyof typeof chatInfo] || {
    name: 'Design Team',
    members: 12,
    avatar: '',
    status: 'online',
    isGroup: true,
    groupMembers: [],
  };

  const handleAvatarClick = () => {
    if (currentChat.isGroup) {
      setShowGroupInfo(true);
    } else {
      // For 1-on-1 chat, show user profile
      setSelectedUser(currentChat.userData || {
        id: currentChat.name,
        name: currentChat.name,
        avatar: '',
        status: currentChat.status,
      });
      setShowUserProfile(true);
    }
  };

  const handleMessageAvatarClick = (userName: string) => {
    // Try to find user in mock data
    const userData = mockUsers[userName as keyof typeof mockUsers] || {
      id: userName,
      name: userName,
      status: 'online' as const,
    };
    setSelectedUser(userData);
    setShowUserProfile(true);
  };

  const handleGroupMemberClick = (member: User) => {
    setSelectedUser(member);
    setShowUserProfile(true);
  };

  // TODO: Implement ban/remove user logic
  // const handleBanUser = (userId: string, duration: string) => { ... }
  // const handleRemoveUser = (userId: string) => { ... }

  // Message context menu handlers
  const handleReply = () => {
    console.log('Reply to message');
    // TODO: Implement reply functionality
  };

  const handleShare = () => {
    console.log('Share message');
    // TODO: Implement share functionality
  };

  const handleCopyMessage = () => {
    console.log('Copy message');
    // TODO: Implement copy message functionality
  };

  const handlePinMessage = () => {
    console.log('Pin message');
    // TODO: Implement pin message functionality
  };

  const handleStarMessage = () => {
    console.log('Star message');
    // TODO: Implement star message functionality
  };

  const handleSelectMultiple = () => {
    console.log('Select multiple messages');
    // TODO: Implement select multiple functionality
  };

  const handleViewDetails = () => {
    console.log('View message details');
    // TODO: Implement view details functionality
  };

  const handleDeleteMessage = () => {
    console.log('Delete message');
    // TODO: Implement delete message functionality
  };

  // TODO: Implement search functionality
  // const handleSearch = (query: string) => { ... }
  // const goToNextResult = () => { ... }
  // const goToPrevResult = () => { ... }
  // const closeSearch = () => { ... }

  // Group messages by time window (3 minutes)
  const groupMessagesByTime = (messages: Message[]) => {
    const grouped: Message[][] = [];
    let currentGroup: Message[] = [];
    let lastTimestamp: Date | null = null;

    messages.forEach((msg, _index) => {
      const [hours, minutes] = msg.timestamp.split(':').map(Number);
      const msgTime = new Date();
      msgTime.setHours(hours || 0, minutes || 0, 0, 0);

      if (lastTimestamp) {
        const diffMinutes = (msgTime.getTime() - lastTimestamp.getTime()) / (1000 * 60);
        
        // New group if: different sender, or more than 3 minutes apart
        if (
          diffMinutes > 3 ||
          (currentGroup.length > 0 && currentGroup[0]?.isSent !== msg.isSent)
        ) {
          grouped.push([...currentGroup]);
          currentGroup = [msg];
        } else {
          currentGroup.push(msg);
        }
      } else {
        currentGroup.push(msg);
      }

      lastTimestamp = msgTime;
    });

    if (currentGroup.length > 0) {
      grouped.push(currentGroup);
    }

    return grouped;
  };

  const messageGroups = React.useMemo(() => groupMessagesByTime(messages), [messages]);

  const handleSendMessage = (message: string, mediaFile?: { file: File; type: 'image' | 'audio' | 'video' }) => {
    if (!message.trim() && !mediaFile) return;

    const newMessage: Message = {
      id: `msg-${Date.now()}`,
      message,
      timestamp: new Date().toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
      }),
      isSent: true,
      avatar: '',
      status: 'sending',
    };

    // Handle media file
    if (mediaFile) {
      const mediaUrl = URL.createObjectURL(mediaFile.file);
      
      if (mediaFile.type === 'image') {
        newMessage.image = mediaUrl;
      } else if (mediaFile.type === 'audio') {
        newMessage.audio = {
          url: mediaUrl,
          duration: '0:00',
        };
      } else if (mediaFile.type === 'video') {
        newMessage.video = {
          url: mediaUrl,
          duration: '0:00',
        };
      }
    }

    setMessages((prev) => [...prev, newMessage]);

    // Simulate message sent
    setTimeout(() => {
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === newMessage.id ? { ...msg, status: 'sent' as const } : msg
        )
      );
    }, 500);
  };

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messages, isTyping]);

  return (
    <div className="h-full flex flex-col bg-white dark:bg-gray-900">
      {/* Chat Header */}
      <div className="p-3 md:p-4 border-b dark:border-gray-700 flex items-center justify-between bg-white dark:bg-gray-900 sticky top-0 z-10">
        <div className="flex items-center gap-2 md:gap-3 flex-1 min-w-0">
          <Avatar className="w-10 h-10 shrink-0 cursor-pointer hover:opacity-80 transition-opacity" onClick={handleAvatarClick}>
            <AvatarImage src={currentChat.avatar} />
            <AvatarFallback>{currentChat.name[0]}</AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1">
            <h3 className="truncate dark:text-white">{currentChat.name}</h3>
            <p className="text-xs text-gray-600 dark:text-gray-400">
              {isTyping ? (
                <span className="text-blue-600 italic">{t('app:chat.typing')}</span>
              ) : currentChat.members && currentChat.members > 0 ? (
                `${currentChat.members} members, 8 online`
              ) : (
                t('app:chat.activeNow')
              )}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1">
          {/* Toggle Sidebar Button - Desktop */}
          {onSidebarToggle && (
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full hidden md:flex shrink-0"
              onClick={onSidebarToggle}
            >
              <PanelLeftClose className={`w-5 h-5 transition-transform ${!showSidebar ? 'rotate-180' : ''}`} />
            </Button>
          )}
          
          <Button variant="ghost" size="icon" className="rounded-full hidden md:flex">
            <Search className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="icon" className="rounded-full">
            <Phone className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="icon" className="rounded-full hidden md:flex">
            <Video className="w-5 h-5" />
          </Button>

          {/* Toggle Directory Button - Desktop */}
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full hidden lg:flex"
            onClick={onInfoToggle}
          >
            <PanelRightClose className={`w-5 h-5 transition-transform ${!showInfo ? 'rotate-180' : ''}`} />
          </Button>

          {/* Info Button - Mobile */}
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full lg:hidden"
            onClick={onInfoToggle}
          >
            <Info className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto bg-gray-50 dark:bg-gray-900" ref={scrollRef}>
        <div className="p-3 md:p-4 pb-4 md:pb-6">
          {/* Date Separator */}
          <div className="flex items-center justify-center my-4 md:my-6">
            <Badge variant="secondary" className="bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 px-3 py-1 text-xs">
              {t('app:chat.today')}
            </Badge>
          </div>

          <div className="space-y-3">
            {messageGroups.map((group, index) => (
              <ChatMessage 
                key={index} 
                message={group[0]?.message || ''}
                timestamp={group[0]?.timestamp || ''}
                isSent={group[0]?.isSent}
                avatar={group[0]?.avatar}
                userName={group[0]?.userName}
                status={group[0]?.status}
                messages={group} 
                onAvatarClick={handleMessageAvatarClick}
                onReply={handleReply}
                onShare={handleShare}
                onCopy={handleCopyMessage}
                onPin={handlePinMessage}
                onStar={handleStarMessage}
                onSelectMultiple={handleSelectMultiple}
                onViewDetails={handleViewDetails}
                onDelete={handleDeleteMessage}
              />
            ))}
          </div>

          {isTyping && (
            <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 text-sm mt-4">
              <div className="flex gap-1">
                <span className="w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full animate-bounce" />
                <span
                  className="w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full animate-bounce"
                  style={{ animationDelay: '0.1s' }}
                />
                <span
                  className="w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full animate-bounce"
                  style={{ animationDelay: '0.2s' }}
                />
              </div>
              <span>Sarah {t('app:chat.typing')}</span>
            </div>
          )}
        </div>
      </div>

      {/* Message Input */}
      <ChatInput 
        onSend={handleSendMessage} 
        placeholder={`Message ${currentChat.name}`}
        variant="light"
        recipientName={currentChat.name}
        isGroup={currentChat.isGroup}
        groupMembers={currentChat.groupMembers}
      />

      {/* User Profile Modal */}
      {selectedUser && (
        <UserProfileModal
          isOpen={showUserProfile}
          onClose={() => setShowUserProfile(false)}
          user={{
            ...selectedUser,
            username: selectedUser.username || selectedUser.name,
            joinDate: new Date(),
            status: selectedUser.status as 'online' | 'offline' | 'away' | 'busy',
          }}
        />
      )}

      {/* Group Info Modal */}
      <GroupInfoModal
        open={showGroupInfo}
        onOpenChange={setShowGroupInfo}
        group={{
          id: currentChat.isGroup ? chatId : '',
          name: currentChat.name,
          avatar: currentChat.avatar,
          description: currentChat.description,
          memberCount: currentChat.members || 0,
          members: currentChat.groupMembers || [],
          createdDate: currentChat.createdDate,
        }}
        onMemberClick={(member) => handleGroupMemberClick(member as User)}
      />
    </div>
  );
}