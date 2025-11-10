import { useState } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { CardContent, CardHeader, CardTitle } from './ui/card';
import { Search, Users, Plus, MoreHorizontal, Crown } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './ui/dropdown-menu';
import { useTranslation } from 'react-i18next';

const mockGroups = [
  {
    id: '1',
    name: 'Development Team',
    avatar: '/groups/dev-team.jpg',
    memberCount: 12,
    lastMessage: 'Great work on the new feature!',
    lastMessageTime: '5m ago',
    isOwner: false,
    unreadCount: 3,
  },
  {
    id: '2',
    name: 'Design Review',
    avatar: '/groups/design-review.jpg',
    memberCount: 8,
    lastMessage: 'Please review the mockups',
    lastMessageTime: '1h ago',
    isOwner: true,
    unreadCount: 0,
  },
  {
    id: '3',
    name: 'Project Alpha',
    avatar: '/groups/project-alpha.jpg',
    memberCount: 15,
    lastMessage: 'Meeting tomorrow at 3pm',
    lastMessageTime: '2h ago',
    isOwner: false,
    unreadCount: 1,
  },
];

export function GroupsListView() {
  const { t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState('');
  const [groups] = useState(mockGroups);

  const filteredGroups = groups.filter(group =>
    group.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold">{t('contacts:groups')}</CardTitle>
          <Button size="sm">
            <Plus className="w-4 h-4 mr-1" />
            {t('contacts:createGroup')}
          </Button>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            placeholder={t('contacts:searchGroups')}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </CardHeader>

      {/* Groups List */}
      <CardContent className="flex-1 overflow-y-auto">
        <div className="space-y-2">
          {filteredGroups.map((group) => (
            <div
              key={group.id}
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-accent cursor-pointer transition-colors"
            >
              <div className="relative">
                <Avatar className="w-10 h-10">
                  <AvatarImage src={group.avatar} alt={group.name} />
                  <AvatarFallback>
                    <Users className="w-5 h-5" />
                  </AvatarFallback>
                </Avatar>
                {group.isOwner && (
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-yellow-500 border-2 border-background rounded-full flex items-center justify-center">
                    <Crown className="w-2 h-2 text-white" />
                  </div>
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="font-medium truncate">{group.name}</p>
                  {group.isOwner && (
                    <Badge variant="secondary" className="text-xs">Owner</Badge>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-3 h-3 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">{group.memberCount} {t('contacts:memberCount')}</span>
                </div>
                <p className="text-sm text-muted-foreground truncate">{group.lastMessage}</p>
              </div>

              <div className="flex flex-col items-end gap-1">
                <div className="flex items-center gap-1">
                  <span className="text-xs text-muted-foreground">{group.lastMessageTime}</span>
                  {group.unreadCount > 0 && (
                    <Badge variant="destructive" className="text-xs min-w-5 h-5">
                      {group.unreadCount}
                    </Badge>
                  )}
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm">
                      <MoreHorizontal className="w-4 h-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>Open Group</DropdownMenuItem>
                    {group.isOwner ? (
                      <>
                        <DropdownMenuItem>Edit Group</DropdownMenuItem>
                        <DropdownMenuItem>Manage Members</DropdownMenuItem>
                      </>
                    ) : (
                      <DropdownMenuItem>Group Info</DropdownMenuItem>
                    )}
                    <DropdownMenuItem>Leave Group</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          ))}
        </div>

        {filteredGroups.length === 0 && (
          <div className="text-center py-8">
            <p className="text-muted-foreground">{t('contacts:noGroups')}</p>
          </div>
        )}
      </CardContent>
    </div>
  );
}