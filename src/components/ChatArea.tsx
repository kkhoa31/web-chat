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
  X,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

type MessageStatus = 'sending' | 'sent' | 'delivered' | 'read';

interface ChatAreaProps {
  chatId: string;
  onInfoToggle: () => void;
  showInfo: boolean;
  onSidebarToggle?: () => void;
  showSidebar?: boolean;
}

export function ChatArea({ chatId, onInfoToggle, showInfo, onSidebarToggle, showSidebar }: ChatAreaProps) {
  const [messages, setMessages] = useState([
    {
      id: '1',
      message: 'omg, this is amazing',
      timestamp: '14:46',
      isSent: false,
      userName: 'Florencio Dorrance',
      avatar: '',
      status: 'read' as MessageStatus,
    },
    {
      id: '2',
      message: 'perfect! ✅',
      timestamp: '14:46',
      isSent: false,
      userName: 'Florencio Dorrance',
      status: 'read' as MessageStatus,
    },
    {
      id: '3',
      message: '',
      timestamp: '14:47',
      isSent: false,
      userName: 'Florencio Dorrance',
      status: 'read' as MessageStatus,
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400',
    },
    {
      id: '4',
      message: 'How are you?',
      timestamp: '14:48',
      isSent: true,
      status: 'read' as MessageStatus,
    },
    {
      id: '5',
      message: '',
      timestamp: '14:49',
      isSent: false,
      userName: 'Florencio Dorrance',
      status: 'read' as MessageStatus,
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
      status: 'read' as MessageStatus,
    },
    {
      id: '7',
      message: 'I\'ll be there in 2 mins ⏰',
      timestamp: '14:51',
      isSent: false,
      userName: 'Florencio Dorrance',
      status: 'read' as MessageStatus,
    },
    {
      id: '8',
      message: 'woohoooo',
      timestamp: '14:52',
      isSent: true,
      status: 'read' as MessageStatus,
    },
    {
      id: '9',
      message: 'Haha oh man',
      timestamp: '14:53',
      isSent: true,
      status: 'read' as MessageStatus,
    },
    {
      id: '10',
      message: 'Haha that\'s terrifying 😂',
      timestamp: '14:55',
      isSent: true,
      status: 'read' as MessageStatus,
    },
    {
      id: '11',
      message: 'aww',
      timestamp: '14:56',
      isSent: false,
      userName: 'Florencio Dorrance',
      status: 'read' as MessageStatus,
    },
    {
      id: '12',
      message: 'omg, this is amazing',
      timestamp: '14:58',
      isSent: false,
      userName: 'Florencio Dorrance',
      status: 'read' as MessageStatus,
    },
    {
      id: '13',
      message: 'woohoooo 🔥',
      timestamp: '15:00',
      isSent: false,
      userName: 'Florencio Dorrance',
      status: 'read' as MessageStatus,
    },
    {
      id: '14',
      message: '<h3>Meeting Notes</h3><ul><li>Review design mockups</li><li>Discuss API integration</li><li>Plan next sprint</li></ul>',
      timestamp: '15:02',
      isSent: false,
      userName: 'Florencio Dorrance',
      status: 'read' as MessageStatus,
    },
    {
      id: '15',
      message: '<p>Thanks! Here are the <strong>key points</strong>:</p><ol><li>Launch date: <em>Next Monday</em></li><li>Budget: <code>$50,000</code></li><li>Team size: 5 members</li></ol>',
      timestamp: '15:04',
      isSent: true,
      status: 'read' as MessageStatus,
    },
    {
      id: '16',
      message: '<blockquote>The best way to predict the future is to invent it.</blockquote><p>- Alan Kay</p>',
      timestamp: '15:06',
      isSent: false,
      userName: 'Florencio Dorrance',
      status: 'read' as MessageStatus,
    },
  ]);

  const [isTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [showUserProfile, setShowUserProfile] = useState(false);
  const [showGroupInfo, setShowGroupInfo] = useState(false);
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<number[]>([]);
  const [currentSearchIndex, setCurrentSearchIndex] = useState(0);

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

  const currentChat = chatInfo[chatId as keyof typeof chatInfo] || {
    name: 'Design Team',
    members: 12,
    status: 'online' as const,
    isGroup: true,
    groupMembers: [],
  };

  const handleAvatarClick = () => {
    if (currentChat.isGroup) {
      setShowGroupInfo(true);
    } else {
      // For 1-on-1 chat, show user profile
      setSelectedUser((currentChat as any).userData || {
        id: currentChat.name,
        name: currentChat.name,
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

  const handleGroupMemberClick = (member: any) => {
    setSelectedUser(member);
    setShowUserProfile(true);
  };

  const handleBanUser = (userId: string, duration: string) => {
    console.log(`Banning user ${userId} for ${duration}`);
    // TODO: Implement ban user logic
  };

  const handleRemoveUser = (userId: string) => {
    console.log(`Removing user ${userId} from group`);
    // TODO: Implement remove user logic
  };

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

  // Search functionality
  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (!query.trim()) {
      setSearchResults([]);
      setCurrentSearchIndex(0);
      return;
    }

    const results: number[] = [];
    messages.forEach((msg, index) => {
      // Strip HTML tags for searching
      const tempDiv = document.createElement('div');
      tempDiv.innerHTML = msg.message;
      const textContent = tempDiv.textContent || tempDiv.innerText || '';

      if (textContent.toLowerCase().includes(query.toLowerCase())) {
        results.push(index);
      }
    });

    setSearchResults(results);
    setCurrentSearchIndex(0);
  };

  const goToNextResult = () => {
    if (searchResults.length === 0) return;
    setCurrentSearchIndex((prev) => (prev + 1) % searchResults.length);
  };

  const goToPrevResult = () => {
    if (searchResults.length === 0) return;
    setCurrentSearchIndex((prev) => (prev - 1 + searchResults.length) % searchResults.length);
  };

  const closeSearch = () => {
    setShowSearch(false);
    setSearchQuery('');
    setSearchResults([]);
    setCurrentSearchIndex(0);
  };

  // Group messages by time window (3 minutes)
  const groupMessagesByTime = (messages: any[]) => {
    const grouped: any[][] = [];
    let currentGroup: any[] = [];
    let lastTimestamp: Date | null = null;

    messages.forEach((msg) => {
      const [hours, minutes] = msg.timestamp.split(':').map(Number);
      const msgTime = new Date();
      msgTime.setHours(hours, minutes, 0, 0);

      if (lastTimestamp) {
        const diffMinutes = (msgTime.getTime() - lastTimestamp.getTime()) / (1000 * 60);

        // New group if: different sender, or more than 3 minutes apart
        if (
          diffMinutes > 3 ||
          (currentGroup.length > 0 && currentGroup[0].isSent !== msg.isSent)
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

    const newMessage: any = {
      id: `msg-${Date.now()}`,
      message,
      timestamp: new Date().toLocaleTimeString('vi-VN', {
        hour: '2-digit',
        minute: '2-digit',
      }),
      isSent: true,
      status: 'sending' as MessageStatus,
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
          msg.id === newMessage.id ? { ...msg, status: 'sent' as MessageStatus } : msg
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

  // Scroll to current search result
  useEffect(() => {
    if (searchResults.length > 0 && searchResults[currentSearchIndex] !== undefined) {
      const messageIndex = searchResults[currentSearchIndex];
      const messageElement = document.getElementById(`message-${messageIndex}`);
      if (messageElement && scrollRef.current) {
        messageElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }, [currentSearchIndex, searchResults]);

  return (
    <div className="h-full flex flex-col bg-white dark:bg-gray-900">
      {/* Chat Header */}
      <div className="p-3 md:p-4 border-b dark:border-gray-700 flex items-center justify-between bg-white dark:bg-gray-900 sticky top-0 z-10">
        {/* Search Bar - Desktop */}
        {showSearch && (
          <div className="absolute top-full left-0 right-0 bg-white dark:bg-gray-900 border-b dark:border-gray-700 p-3 md:p-4 z-20 animate-in slide-in-from-top-2 fade-in-0 duration-200">
            <div className="flex items-center gap-2">
              <div className="flex-1 relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search messages..."
                  value={searchQuery}
                  onChange={(e) => handleSearch(e.target.value)}
                  className="w-full pl-10 pr-10 py-2 bg-gray-100 dark:bg-gray-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-white"
                  autoFocus
                />
                {searchQuery && (
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute right-1 top-1/2 transform -translate-y-1/2 w-6 h-6"
                    onClick={() => {
                      setSearchQuery('');
                      setSearchResults([]);
                      setCurrentSearchIndex(0);
                    }}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                )}
              </div>
              {searchResults.length > 0 && (
                <div className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400">
                  <span>{currentSearchIndex + 1} / {searchResults.length}</span>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="w-6 h-6 transition-all duration-200 hover:scale-110 active:scale-95"
                    onClick={goToPrevResult}
                    disabled={searchResults.length === 0}
                  >
                    <ChevronUp className="w-4 h-4 transition-transform duration-200" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="w-6 h-6 transition-all duration-200 hover:scale-110 active:scale-95"
                    onClick={goToNextResult}
                    disabled={searchResults.length === 0}
                  >
                    <ChevronDown className="w-4 h-4 transition-transform duration-200" />
                  </Button>
                </div>
              )}
              <Button
                variant="ghost"
                size="icon"
                className="w-8 h-8 transition-all duration-200 hover:scale-110 active:scale-95"
                onClick={closeSearch}
              >
                <X className="w-4 h-4 transition-transform duration-200 hover:rotate-90" />
              </Button>
            </div>
          </div>
        )}

        <div className="flex items-center gap-2 md:gap-3 flex-1 min-w-0">
          <Avatar className="w-10 h-10 shrink-0 cursor-pointer transition-all duration-200 hover:opacity-80 hover:scale-105 active:scale-95" onClick={handleAvatarClick}>
            <AvatarImage src={currentChat.avatar} />
            <AvatarFallback>{currentChat.name[0]}</AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1">
            <h3 className="truncate dark:text-white">{currentChat.name}</h3>
            <p className="text-xs text-gray-600 dark:text-gray-400">
              {isTyping ? (
                <span className="text-blue-600 italic">typing...</span>
              ) : currentChat.members > 0 ? (
                `${currentChat.members} members, 8 online`
              ) : (
                'Active now'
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
              className="rounded-full hidden md:flex shrink-0 transition-all duration-200 hover:scale-110 active:scale-95"
              onClick={onSidebarToggle}
            >
              <PanelLeftClose className={`w-5 h-5 transition-transform duration-300 ease-in-out ${!showSidebar ? 'rotate-180' : ''}`} />
            </Button>
          )}

          <Button
            variant="ghost"
            size="icon"
            className="rounded-full hidden md:flex transition-all duration-200 hover:scale-110 active:scale-95"
            onClick={() => setShowSearch(!showSearch)}
          >
            <Search className="w-5 h-5 transition-transform duration-200" />
          </Button>
          <Button variant="ghost" size="icon" className="rounded-full transition-all duration-200 hover:scale-110 active:scale-95">
            <Phone className="w-5 h-5 transition-transform duration-200 hover:rotate-12" />
          </Button>
          <Button variant="ghost" size="icon" className="rounded-full hidden md:flex transition-all duration-200 hover:scale-110 active:scale-95">
            <Video className="w-5 h-5 transition-transform duration-200 hover:rotate-12" />
          </Button>

          {/* Toggle Directory Button - Desktop */}
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full hidden lg:flex transition-all duration-200 hover:scale-110 active:scale-95"
            onClick={onInfoToggle}
          >
            <PanelRightClose className={`w-5 h-5 transition-transform duration-300 ease-in-out ${!showInfo ? 'rotate-180' : ''}`} />
          </Button>

          {/* Info Button - Mobile */}
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full lg:hidden transition-all duration-200 hover:scale-110 active:scale-95"
            onClick={onInfoToggle}
          >
            <Info className="w-5 h-5 transition-transform duration-200 hover:rotate-12" />
          </Button>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto bg-gray-50 dark:bg-gray-900" ref={scrollRef}>
        <div className="p-3 md:p-4 pb-4 md:pb-6">
          {/* Date Separator */}
          <div className="flex items-center justify-center my-4 md:my-6">
            <Badge variant="secondary" className="bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 px-3 py-1 text-xs">
              Today
            </Badge>
          </div>

          <div className="space-y-3">
            {messageGroups.map((group, groupIndex) => {
              const isSearchResult = searchResults.length > 0 &&
                searchResults.includes(messages.findIndex(msg => msg.id === group[0].id));
              const isCurrentSearchResult = searchResults.length > 0 &&
                messages.findIndex(msg => msg.id === group[0].id) === searchResults[currentSearchIndex];

              return (
                <div
                  key={groupIndex}
                  id={`message-${messages.findIndex(msg => msg.id === group[0].id)}`}
                  className={`relative ${isCurrentSearchResult ? 'ring-2 ring-blue-500 rounded-lg p-2 -m-2' : ''}`}
                >
                  {isSearchResult && (
                    <div className="absolute -top-2 left-4 bg-blue-500 text-white text-xs px-2 py-1 rounded-full z-10">
                      Match {Math.max(0, searchResults.indexOf(messages.findIndex(msg => msg.id === group[0].id)) + 1)}
                    </div>
                  )}
                  <ChatMessage
                    {...group[0]}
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
                </div>
              );
            })}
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
              <span>Sarah đang nhập...</span>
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
      <UserProfileModal
        open={showUserProfile}
        onOpenChange={setShowUserProfile}
        user={selectedUser}
        isGroup={currentChat.isGroup}
        currentUserRole="owner"
        onBanUser={handleBanUser}
        onRemoveUser={handleRemoveUser}
      />

      {/* Group Info Modal */}
      <GroupInfoModal
        open={showGroupInfo}
        onOpenChange={setShowGroupInfo}
        group={{
          id: currentChat.isGroup ? chatId : '',
          name: currentChat.name,
          avatar: currentChat.avatar,
          description: (currentChat as any).description || '',
          memberCount: currentChat.members,
          members: currentChat.groupMembers || [],
          createdDate: (currentChat as any).createdDate || '',
        }}
        onMemberClick={handleGroupMemberClick}
      />
    </div>
  );
}