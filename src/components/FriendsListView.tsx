import { useState } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Search, UserPlus, MoreHorizontal } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './ui/dropdown-menu';
import { useTranslation } from 'react-i18next';
import { CardHeader, CardTitle, CardContent } from './ui/card';

const mockFriends = [
  {
    id: '1',
    name: 'Alice Johnson',
    avatar: '/avatars/alice.jpg',
    status: 'online',
    lastMessage: 'Hey, how are you?',
    lastMessageTime: '2m ago',
    isOnline: true,
  },
  {
    id: '2',
    name: 'Bob Smith',
    avatar: '/avatars/bob.jpg',
    status: 'offline',
    lastMessage: 'See you tomorrow!',
    lastMessageTime: '1h ago',
    isOnline: false,
  },
  {
    id: '3',
    name: 'Carol White',
    avatar: '/avatars/carol.jpg',
    status: 'online',
    lastMessage: 'Thanks for the help!',
    lastMessageTime: '3h ago',
    isOnline: true,
  },
];

export function FriendsListView() {
  const { t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState('');
  const [friends] = useState(mockFriends);

  const filteredFriends = friends.filter(friend =>
    friend.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-semibold">{t('contacts:friends')}</CardTitle>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            placeholder={t('contacts:searchFriends')}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </CardHeader>

      {/* Friends List */}
      <CardContent className="flex-1 overflow-y-auto">
        <div className="space-y-2">
          {filteredFriends.map((friend) => (
            <div
              key={friend.id}
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-accent cursor-pointer transition-colors"
            >
              <div className="relative">
                <Avatar className="w-10 h-10">
                  <AvatarImage src={friend.avatar} alt={friend.name} />
                  <AvatarFallback>{friend.name.charAt(0)}</AvatarFallback>
                </Avatar>
                {friend.isOnline && (
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-background rounded-full" />
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="font-medium truncate">{friend.name}</p>
                  <Badge variant={friend.isOnline ? 'default' : 'secondary'} className="text-xs">
                    {friend.status}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground truncate">{friend.lastMessage}</p>
              </div>

              <div className="flex flex-col items-end gap-1">
                <span className="text-xs text-muted-foreground">{friend.lastMessageTime}</span>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm">
                      <MoreHorizontal className="w-4 h-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>{t('contacts:sendMessage')}</DropdownMenuItem>
                    <DropdownMenuItem>{t('contacts:viewProfile')}</DropdownMenuItem>
                    <DropdownMenuItem>Remove Friend</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          ))}
        </div>

        {filteredFriends.length === 0 && (
          <div className="text-center py-8">
            <p className="text-muted-foreground">{t('contacts:noFriends')}</p>
          </div>
        )}
      </CardContent>

      {/* Add Friend Button */}
      <div className="p-4 border-t">
        <Button className="w-full">
          <UserPlus className="w-4 h-4 mr-2" />
          {t('contacts:addFriend')}
        </Button>
      </div>
    </div>
  );
}