import { Avatar, AvatarFallback, AvatarImage } from '~/components/ui/avatar';
import { Button } from '~/components/ui/button';
import { MessageCircle, Phone, Video, MoreVertical } from 'lucide-react';
import { UserStatus } from './UserStatus';

interface UserCardProps {
  avatar?: string;
  name: string;
  email?: string;
  status?: 'online' | 'offline' | 'away' | 'busy';
  bio?: string;
  variant?: 'default' | 'compact' | 'detailed';
}

export function UserCard({ 
  avatar, 
  name, 
  email, 
  status = 'offline', 
  bio,
  variant = 'default'
}: UserCardProps) {
  if (variant === 'compact') {
    return (
      <div className="flex items-center gap-3 p-3 rounded-lg border bg-white dark:bg-gray-900 hover:shadow-md transition-shadow">
        <div className="relative">
          <Avatar className="w-10 h-10">
            <AvatarImage src={avatar} />
            <AvatarFallback>{name[0]}</AvatarFallback>
          </Avatar>
          <div className="absolute bottom-0 right-0">
            <UserStatus status={status} size="sm" />
          </div>
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="truncate dark:text-white">{name}</h4>
          <p className="text-sm text-gray-600 dark:text-gray-400 truncate">{email}</p>
        </div>
      </div>
    );
  }

  if (variant === 'detailed') {
    return (
      <div className="bg-white dark:bg-gray-900 rounded-xl border dark:border-gray-700 p-6 shadow-sm">
        <div className="flex flex-col items-center text-center">
          <div className="relative mb-4">
            <Avatar className="w-24 h-24">
              <AvatarImage src={avatar} />
              <AvatarFallback>{name[0]}</AvatarFallback>
            </Avatar>
            <div className="absolute bottom-1 right-1">
              <UserStatus status={status} size="lg" />
            </div>
          </div>

          <h2 className="mb-1 dark:text-white">{name}</h2>
          {email && <p className="text-gray-600 dark:text-gray-400 mb-2">{email}</p>}
          
          <UserStatus status={status} showLabel />

          {bio && (
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-4 mb-6">{bio}</p>
          )}

          <div className="flex gap-2 w-full">
            <Button variant="outline" className="flex-1">
              <MessageCircle className="w-4 h-4 mr-2" />
              Nhắn tin
            </Button>
            <Button variant="outline" size="icon">
              <Phone className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="icon">
              <Video className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-4 p-4 rounded-lg border bg-white dark:bg-gray-900 dark:border-gray-700">
      <div className="relative">
        <Avatar className="w-14 h-14">
          <AvatarImage src={avatar} />
          <AvatarFallback>{name[0]}</AvatarFallback>
        </Avatar>
        <div className="absolute bottom-0 right-0">
          <UserStatus status={status} size="md" />
        </div>
      </div>

      <div className="flex-1 min-w-0">
        <h3 className="mb-1 dark:text-white">{name}</h3>
        {email && <p className="text-sm text-gray-600 dark:text-gray-400">{email}</p>}
        <UserStatus status={status} showLabel />
      </div>

      <Button variant="ghost" size="icon">
        <MoreVertical className="w-5 h-5" />
      </Button>
    </div>
  );
}
