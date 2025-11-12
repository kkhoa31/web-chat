import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from './ui/dialog';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { ScrollArea } from './ui/scroll-area';
import {
  Users,
  Bell,
  Search,
  UserPlus,
  Settings,
  LogOut,
  Shield,
  Crown,
  MoreVertical,
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { VisuallyHidden } from '@radix-ui/react-visually-hidden';

interface GroupMember {
  id: string;
  name: string;
  avatar?: string;
  status?: 'online' | 'offline' | 'away';
  role?: 'owner' | 'admin' | 'member';
}

interface GroupInfoModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onMemberClick?: (member: GroupMember) => void;
  group: {
    id: string;
    name: string;
    avatar?: string;
    description?: string;
    memberCount: number;
    members: GroupMember[];
    createdDate?: string;
  };
}

export function GroupInfoModal({ open, onOpenChange, group, onMemberClick }: GroupInfoModalProps) {
  const getRoleIcon = (role?: string) => {
    if (role === 'owner') return <Crown className="w-3.5 h-3.5 text-yellow-500" />;
    if (role === 'admin') return <Shield className="w-3.5 h-3.5 text-blue-500" />;
    return null;
  };

  const getRoleBadge = (role?: string) => {
    if (role === 'owner') return <Badge variant="default" className="bg-yellow-500 text-xs">Owner</Badge>;
    if (role === 'admin') return <Badge variant="default" className="bg-blue-500 text-xs">Admin</Badge>;
    return null;
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px] p-0 overflow-hidden max-h-[90vh]">
        <VisuallyHidden>
          <DialogTitle>Group Information</DialogTitle>
          <DialogDescription>View group details, members, and settings</DialogDescription>
        </VisuallyHidden>
        
        {/* Cover Image */}
        <div className="h-24 bg-gradient-to-r from-purple-500 to-pink-600" />
        
        <ScrollArea className="max-h-[calc(90vh-96px)]">
          <div className="px-6 pb-6">
            {/* Avatar */}
            <div className="flex items-start justify-between -mt-12 mb-4">
              <Avatar className="w-24 h-24 border-4 border-white dark:border-gray-800">
                <AvatarImage src={group.avatar} />
                <AvatarFallback className="text-2xl">{group.name[0]}</AvatarFallback>
              </Avatar>
              
              <div className="flex gap-2 mt-12">
                <Button size="sm" variant="outline">
                  <Bell className="w-4 h-4 mr-1.5" />
                  Mute
                </Button>
                <Button size="sm" variant="ghost">
                  <Settings className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Group Name & Info */}
            <div className="mb-4">
              <h2 className="text-2xl font-semibold dark:text-white">{group.name}</h2>
              <p className="text-gray-600 dark:text-gray-400 flex items-center gap-1.5 mt-1">
                <Users className="w-4 h-4" />
                {group.memberCount} members
                {group.createdDate && ` • Created ${group.createdDate}`}
              </p>
            </div>

            {/* Description */}
            {group.description && (
              <>
                <Separator className="my-4" />
                <div>
                  <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase mb-2">Description</h3>
                  <p className="text-gray-700 dark:text-gray-300">{group.description}</p>
                </div>
              </>
            )}

            {/* Actions */}
            <Separator className="my-4" />
            <div className="grid grid-cols-3 gap-2">
              <Button variant="outline" className="flex flex-col h-auto py-3">
                <Search className="w-5 h-5 mb-1" />
                <span className="text-xs">Search</span>
              </Button>
              <Button variant="outline" className="flex flex-col h-auto py-3">
                <UserPlus className="w-5 h-5 mb-1" />
                <span className="text-xs">Add Member</span>
              </Button>
              <Button variant="outline" className="flex flex-col h-auto py-3 text-red-500 hover:text-red-600">
                <LogOut className="w-5 h-5 mb-1" />
                <span className="text-xs">Leave</span>
              </Button>
            </div>

            {/* Members List */}
            <Separator className="my-4" />
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase">
                  Members ({group.members.length})
                </h3>
              </div>
              
              <div className="space-y-2">
                {group.members.map((member) => (
                  <div
                    key={member.id}
                    className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors group"
                  >
                    <button
                      onClick={() => onMemberClick?.(member)}
                      className="flex items-center gap-3 flex-1 min-w-0"
                    >
                      <div className="relative shrink-0">
                        <Avatar className="w-10 h-10">
                          <AvatarImage src={member.avatar} />
                          <AvatarFallback className="text-sm">{member.name[0]}</AvatarFallback>
                        </Avatar>
                        <div className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white dark:border-gray-800 ${
                          member.status === 'online' ? 'bg-green-500' :
                          member.status === 'away' ? 'bg-yellow-500' :
                          'bg-gray-400'
                        }`} />
                      </div>
                      
                      <div className="flex-1 text-left min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="font-medium dark:text-white truncate">{member.name}</p>
                          {getRoleIcon(member.role)}
                        </div>
                        <p className="text-sm text-gray-500 dark:text-gray-400 capitalize">
                          {member.status || 'offline'}
                        </p>
                      </div>
                    </button>

                    <div className="flex items-center gap-2">
                      {getRoleBadge(member.role)}
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button 
                            size="icon" 
                            variant="ghost" 
                            className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <MoreVertical className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => onMemberClick?.(member)}>
                            View Profile
                          </DropdownMenuItem>
                          <DropdownMenuItem>Send Message</DropdownMenuItem>
                          {member.role !== 'owner' && (
                            <>
                              <DropdownMenuItem>Make Admin</DropdownMenuItem>
                              <DropdownMenuItem className="text-red-600">
                                Remove from Group
                              </DropdownMenuItem>
                            </>
                          )}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}