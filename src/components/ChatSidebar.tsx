import { useState } from 'react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { ChatListItem } from './ChatListItem';
import { Search, Plus, Filter } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { useTranslation } from 'react-i18next';

interface ChatSidebarProps {
  onChatSelect: (chatId: string) => void;
  activeChatId?: string;
  onClose?: () => void;
}

export function ChatSidebar({ onChatSelect, activeChatId, onClose }: ChatSidebarProps) {
  const { t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');

  const conversations = [
    {
      id: '1',
      name: 'Elmer Laverty',
      subtitle: '',
      lastMessage: 'Haha oh man 🔥',
      timestamp: '12m',
      unreadCount: 0,
      status: 'online' as const,
      isPinned: false,
      avatar: '',
      badges: ['question' as const, 'help-wanted' as const],
      isGroup: false,
    },
    {
      id: '2',
      name: 'Florencio Dorrance',
      subtitle: 'woohoooo',
      lastMessage: 'Some content',
      timestamp: '24m',
      unreadCount: 0,
      status: 'online' as const,
      isPinned: false,
      avatar: '',
      badges: [],
      isGroup: false,
    },
    {
      id: '3',
      name: 'Lavern Laboy',
      subtitle: '',
      lastMessage: 'Haha that\'s terrifying 😂',
      timestamp: '1h',
      unreadCount: 0,
      status: 'online' as const,
      isPinned: false,
      badges: ['bug' as const, 'hacktoberfest' as const],
      isGroup: false,
    },
    {
      id: '4',
      name: 'Titus Kitamura',
      subtitle: '',
      lastMessage: 'omg, this is amazing',
      timestamp: '5h',
      unreadCount: 0,
      status: 'away' as const,
      badges: ['question' as const],
      isGroup: false,
    },
    {
      id: '5',
      name: 'Geoffrey Mott',
      subtitle: '',
      lastMessage: 'aww 😂',
      timestamp: '2d',
      unreadCount: 0,
      status: 'offline' as const,
      badges: ['request' as const],
      isGroup: false,
    },
    {
      id: '6',
      name: 'Alfonzo Schuessler',
      subtitle: '',
      lastMessage: 'perfect!',
      timestamp: '1m',
      unreadCount: 0,
      status: 'busy' as const,
      badges: ['follow-up' as const],
    },
  ];

  const filteredConversations = conversations.filter((conv) => {
    const matchesSearch = conv.name.toLowerCase().includes(searchQuery.toLowerCase());
    if (activeFilter === 'unread') return matchesSearch && conv.unreadCount > 0;
    if (activeFilter === 'groups') return matchesSearch && conv.isGroup;
    if (activeFilter === 'pinned') return matchesSearch && conv.isPinned;
    return matchesSearch;
  });

  return (
    <div className="h-full flex flex-col bg-white dark:bg-gray-900 border-r dark:border-gray-700">
      {/* Header */}
      <div className="p-4 border-b dark:border-gray-700">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl dark:text-white">{t('app:chat.messages')}</h2>
          <div className="flex gap-1">
            <Button
              size="icon"
              variant="ghost"
              className="rounded-full h-9 w-9"
              onClick={() => {}}
            >
              <Plus className="w-5 h-5" />
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <div>
                  <Button size="icon" variant="ghost" className="rounded-full h-9 w-9">
                    <Filter className="w-5 h-5" />
                  </Button>
                </div>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="dark:bg-gray-800 dark:border-gray-700">
                <DropdownMenuItem onClick={() => setActiveFilter('all')} className="dark:hover:bg-gray-700">
                  {t('app:chat.all')}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setActiveFilter('unread')} className="dark:hover:bg-gray-700">
                  {t('app:chat.unread')}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setActiveFilter('groups')} className="dark:hover:bg-gray-700">
                  {t('app:chat.groups')}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setActiveFilter('pinned')} className="dark:hover:bg-gray-700">
                  {t('app:chat.pinned')}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 dark:text-gray-500" />
          <Input
            placeholder={t('app:chat.searchConversations')}
            className="pl-10 rounded-lg bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700 dark:text-white dark:placeholder:text-gray-400"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Conversations List */}
      <div className="flex-1 overflow-y-auto dark:bg-gray-900">
        {filteredConversations.map((conv) => (
          <div key={conv.id} onClick={onClose} className="border-b dark:border-gray-700 last:border-b-0">
            <ChatListItem
              id={conv.id}
              name={conv.name}
              avatar={conv.avatar}
              lastMessage={conv.lastMessage}
              lastMessageTime={new Date()}
              isOnline={conv.status === 'online'}
              unreadCount={conv.unreadCount}
              isPinned={conv.isPinned}
              isGroup={conv.isGroup}
              isActive={activeChatId === conv.id}
              onClick={() => onChatSelect(conv.id)}
            />
          </div>
        ))}
        {filteredConversations.length === 0 && (
          <div className="p-8 text-center text-gray-500 dark:text-gray-400">
            <Search className="w-12 h-12 mx-auto mb-3 text-gray-300 dark:text-gray-600" />
            <p>{t('app:chat.noConversations')}</p>
          </div>
        )}
      </div>
    </div>
  );
}
