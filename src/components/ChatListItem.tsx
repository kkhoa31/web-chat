import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { formatDistanceToNow } from 'date-fns';
import { Pin, Volume2, VolumeX } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface ChatListItemProps {
  id: string;
  name: string;
  avatar?: string;
  lastMessage: string;
  lastMessageTime: Date;
  isOnline?: boolean;
  unreadCount?: number;
  isPinned?: boolean;
  isMuted?: boolean;
  isGroup?: boolean;
  memberCount?: number;
  onClick?: () => void;
  isActive?: boolean;
}

export function ChatListItem({
  id: _id,
  name,
  avatar,
  lastMessage,
  lastMessageTime,
  isOnline = false,
  unreadCount = 0,
  isPinned = false,
  isMuted = false,
  isGroup = false,
  memberCount,
  onClick,
  isActive = false,
}: ChatListItemProps) {
  const { t: _t } = useTranslation();
  const timeAgo = formatDistanceToNow(lastMessageTime, { addSuffix: true });

  return (
    <div
      className={`
        relative flex items-center gap-3 p-3 cursor-pointer rounded-lg transition-colors
        hover:bg-accent/50
        ${isActive ? 'bg-accent' : ''}
        ${isPinned ? 'border-l-2 border-primary' : ''}
      `}
      onClick={onClick}
    >
      {/* Avatar */}
      <div className="relative shrink-0">
        <Avatar className="w-12 h-12">
          <AvatarImage src={avatar} alt={name} />
          <AvatarFallback>
            {name.substring(0, 2).toUpperCase()}
          </AvatarFallback>
        </Avatar>

        {/* Online indicator for direct messages */}
        {!isGroup && isOnline && (
          <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-background rounded-full" />
        )}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-1">
                    <h3 className="text-sm md:text-base font-medium text-gray-900 dark:text-gray-100 truncate flex items-center gap-1.5">
            {name}
            {isPinned && <Pin className="w-3 h-3 text-primary" />}
            {isMuted && <VolumeX className="w-3 h-3 text-muted-foreground" />}
          </h3>
          <div className="flex items-center gap-1">
            <span className="text-xs text-muted-foreground">{timeAgo}</span>
            {unreadCount > 0 && (
              <Badge variant="destructive" className="text-xs min-w-5 h-5 px-1">
                {unreadCount > 99 ? '99+' : unreadCount}
              </Badge>
            )}
          </div>
        </div>

        <div className="flex items-center gap-1">
          {isMuted && <VolumeX className="w-3 h-3 text-muted-foreground" />}
          <p className="text-sm text-muted-foreground truncate">{lastMessage}</p>
        </div>
      </div>

      {/* Status indicators */}
      <div className="flex flex-col items-end gap-1">
        {isGroup && memberCount && (
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Volume2 className="w-3 h-3" />
            {memberCount}
          </div>
        )}
      </div>
    </div>
  );
}