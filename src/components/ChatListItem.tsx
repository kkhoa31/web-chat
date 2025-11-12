import React from 'react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { UserStatus } from './UserStatus';
import { ConversationBadge } from './ConversationBadge';

interface ChatListItemProps {
  avatar?: string;
  name: string;
  lastMessage: string;
  timestamp: string;
  unreadCount?: number;
  status?: 'online' | 'offline' | 'away' | 'busy';
  isActive?: boolean;
  isPinned?: boolean;
  isTyping?: boolean;
  onClick?: () => void;
  badges?: Array<'question' | 'bug' | 'request' | 'help-wanted' | 'hacktoberfest' | 'follow-up'>;
  subtitle?: string;
}

export function ChatListItem({
  avatar,
  name,
  lastMessage,
  timestamp,
  unreadCount = 0,
  status = 'offline',
  isActive = false,
  isPinned = false,
  isTyping = false,
  onClick,
  badges = [],
  subtitle,
}: ChatListItemProps) {
  return (
    <div
      onClick={onClick}
      className={`flex items-start gap-3 p-4 cursor-pointer transition-all ${
        isActive ? 'bg-blue-50 dark:bg-blue-950/50 border-l-4 border-blue-600 pl-[14px]' : 'hover:bg-gray-50/80 dark:hover:bg-gray-800/50'
      }`}
    >
      <div className="relative shrink-0">
        <Avatar className="w-12 h-12">
          <AvatarImage src={avatar} />
          <AvatarFallback>{name[0]}</AvatarFallback>
        </Avatar>
        <div className="absolute bottom-0 right-0">
          <UserStatus status={status} size="sm" />
        </div>
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-1">
          <div className="flex items-center gap-2 min-w-0 flex-1">
            <h4 className={`truncate dark:text-white ${unreadCount > 0 ? 'font-semibold' : ''}`}>
              {name}
            </h4>
            {isPinned && <span className="text-gray-400 dark:text-gray-500 text-sm shrink-0">📌</span>}
          </div>
          <span className="text-xs text-gray-500 dark:text-gray-400 whitespace-nowrap ml-2 shrink-0">{timestamp}</span>
        </div>

        {subtitle && (
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-1.5">{subtitle}</p>
        )}

        <div className="flex items-start justify-between gap-2 mb-1.5">
          <p className={`text-sm truncate flex-1 ${unreadCount > 0 ? 'font-medium text-gray-900 dark:text-white' : 'text-gray-600 dark:text-gray-400'}`}>
            {isTyping ? <span className="text-blue-600 dark:text-blue-400 italic">đang nhập...</span> : lastMessage}
          </p>
          {unreadCount > 0 && (
            <Badge className="bg-blue-500 text-white rounded-full min-w-[20px] h-5 flex items-center justify-center shrink-0 px-1.5">
              {unreadCount > 99 ? '99+' : unreadCount}
            </Badge>
          )}
        </div>

        {badges.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {badges.map((badge, index) => (
              <ConversationBadge key={index} type={badge} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
