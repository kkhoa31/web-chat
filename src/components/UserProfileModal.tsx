import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from './ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from './ui/alert-dialog';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from './ui/dropdown-menu';
import {
  Mail,
  Phone,
  MapPin,
  Briefcase,
  Calendar,
  MessageCircle,
  UserPlus,
  MoreHorizontal,
  Clock,
  Ban,
  UserX,
  Shield,
} from 'lucide-react';
import { VisuallyHidden } from '@radix-ui/react-visually-hidden';

interface UserProfileModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  user: {
    id: string;
    name: string;
    avatar?: string;
    status?: 'online' | 'offline' | 'away';
    email?: string;
    phone?: string;
    location?: string;
    jobTitle?: string;
    department?: string;
    joinDate?: string;
    bio?: string;
    timezone?: string;
    role?: 'owner' | 'admin' | 'member';
  } | null;
  isGroup?: boolean;
  currentUserRole?: 'owner' | 'admin' | 'member';
  onBanUser?: (userId: string, duration: string) => void;
  onRemoveUser?: (userId: string) => void;
}

export function UserProfileModal({ open, onOpenChange, user, isGroup, currentUserRole, onBanUser, onRemoveUser }: UserProfileModalProps) {
  const [showBanDialog, setShowBanDialog] = React.useState(false);
  const [showRemoveDialog, setShowRemoveDialog] = React.useState(false);
  const [banDuration, setBanDuration] = React.useState('');

  if (!user) return null;

  const handleBanUser = (duration: string) => {
    setBanDuration(duration);
    setShowBanDialog(true);
  };

  const confirmBanUser = () => {
    onBanUser?.(user.id, banDuration);
    setShowBanDialog(false);
    onOpenChange(false);
  };

  const confirmRemoveUser = () => {
    onRemoveUser?.(user.id);
    setShowRemoveDialog(false);
    onOpenChange(false);
  };

  // Check if current user has permission to manage this user
  const canManageUser = () => {
    if (!isGroup || !currentUserRole) return false;
    
    // Owner can manage everyone except themselves
    if (currentUserRole === 'owner' && user.role !== 'owner') return true;
    
    // Admin can manage members only
    if (currentUserRole === 'admin' && user.role === 'member') return true;
    
    return false;
  };
  
  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-[500px] p-0 overflow-hidden">
          <VisuallyHidden>
            <DialogTitle>User Profile</DialogTitle>
            <DialogDescription>View user information and contact details</DialogDescription>
          </VisuallyHidden>
          
          {/* Cover Image */}
          <div className="h-24 bg-gradient-to-r from-blue-500 to-purple-600" />
          
          {/* Profile Section */}
          <div className="px-6 pb-6">
            {/* Avatar */}
            <div className="flex items-start justify-between -mt-12 mb-4">
              <div className="relative">
                <Avatar className="w-24 h-24 border-4 border-white dark:border-gray-800">
                  <AvatarImage src={user.avatar} />
                  <AvatarFallback className="text-2xl">{user.name[0]}</AvatarFallback>
                </Avatar>
                <div className={`absolute bottom-2 right-2 w-5 h-5 rounded-full border-4 border-white dark:border-gray-800 ${
                  user.status === 'online' ? 'bg-green-500' :
                  user.status === 'away' ? 'bg-yellow-500' :
                  'bg-gray-400'
                }`} />
              </div>
              
              <div className="flex gap-2 mt-12">
                <Button size="sm" className="bg-blue-500 hover:bg-blue-600">
                  <MessageCircle className="w-4 h-4 mr-1.5" />
                  Message
                </Button>
                <Button size="sm" variant="outline">
                  <UserPlus className="w-4 h-4 mr-1.5" />
                  Add Friend
                </Button>
                {isGroup && canManageUser() ? (
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button size="sm" variant="ghost">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-56">
                      <DropdownMenuItem onClick={() => handleBanUser('1 hour')}>
                        <Ban className="w-4 h-4 mr-2" />
                        Cấm chat 1 giờ
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleBanUser('1 day')}>
                        <Ban className="w-4 h-4 mr-2" />
                        Cấm chat 1 ngày
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleBanUser('1 week')}>
                        <Ban className="w-4 h-4 mr-2" />
                        Cấm chat 1 tuần
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleBanUser('1 month')}>
                        <Ban className="w-4 h-4 mr-2" />
                        Cấm chat 1 tháng
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleBanUser('permanent')}>
                        <Ban className="w-4 h-4 mr-2" />
                        Cấm vĩnh viễn
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem
                        onClick={() => setShowRemoveDialog(true)}
                        className="text-red-600 dark:text-red-400"
                      >
                        <UserX className="w-4 h-4 mr-2" />
                        Xóa khỏi nhóm
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                ) : (
                  <Button size="sm" variant="ghost">
                    <MoreHorizontal className="w-4 h-4" />
                  </Button>
                )}
              </div>
            </div>

            {/* Name & Status */}
            <div className="mb-4">
              <h2 className="text-2xl font-semibold dark:text-white">{user.name}</h2>
              {user.jobTitle && (
                <p className="text-gray-600 dark:text-gray-400 flex items-center gap-1.5 mt-1">
                  <Briefcase className="w-4 h-4" />
                  {user.jobTitle}
                  {user.department && ` • ${user.department}`}
                </p>
              )}
              <div className="flex items-center gap-2 mt-2">
                <Badge variant={user.status === 'online' ? 'default' : 'secondary'} className="capitalize">
                  {user.status || 'Offline'}
                </Badge>
                {user.timezone && (
                  <span className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {user.timezone}
                  </span>
                )}
              </div>
            </div>

            {/* Bio */}
            {user.bio && (
              <>
                <Separator className="my-4" />
                <div>
                  <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase mb-2">About</h3>
                  <p className="text-gray-700 dark:text-gray-300">{user.bio}</p>
                </div>
              </>
            )}

            {/* Contact Information */}
            <Separator className="my-4" />
            <div>
              <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase mb-3">Contact Information</h3>
              <div className="space-y-3">
                {user.email && (
                  <div className="flex items-center gap-3 text-sm">
                    <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-gray-500 dark:text-gray-400">Email</p>
                      <p className="dark:text-white truncate">{user.email}</p>
                    </div>
                  </div>
                )}
                
                {user.phone && (
                  <div className="flex items-center gap-3 text-sm">
                    <div className="w-8 h-8 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4 text-green-600 dark:text-green-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-gray-500 dark:text-gray-400">Phone</p>
                      <p className="dark:text-white">{user.phone}</p>
                    </div>
                  </div>
                )}
                
                {user.location && (
                  <div className="flex items-center gap-3 text-sm">
                    <div className="w-8 h-8 rounded-full bg-purple-100 dark:bg-purple-900 flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-gray-500 dark:text-gray-400">Location</p>
                      <p className="dark:text-white">{user.location}</p>
                    </div>
                  </div>
                )}
                
                {user.joinDate && (
                  <div className="flex items-center gap-3 text-sm">
                    <div className="w-8 h-8 rounded-full bg-orange-100 dark:bg-orange-900 flex items-center justify-center shrink-0">
                      <Calendar className="w-4 h-4 text-orange-600 dark:text-orange-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-gray-500 dark:text-gray-400">Joined</p>
                      <p className="dark:text-white">{user.joinDate}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Group Actions */}
            {isGroup && currentUserRole && (
              <div className="mt-6">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button size="sm" variant="ghost">
                      <MoreHorizontal className="w-4 h-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56">
                    {currentUserRole === 'owner' && (
                      <>
                        <DropdownMenuItem
                          onClick={() => handleBanUser('1 day')}
                        >
                          <Ban className="w-4 h-4 mr-2" />
                          Ban for 1 day
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => handleBanUser('1 week')}
                        >
                          <Ban className="w-4 h-4 mr-2" />
                          Ban for 1 week
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => handleBanUser('1 month')}
                        >
                          <Ban className="w-4 h-4 mr-2" />
                          Ban for 1 month
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                      </>
                    )}
                    {currentUserRole === 'owner' && (
                      <DropdownMenuItem
                        onClick={() => setShowRemoveDialog(true)}
                      >
                        <UserX className="w-4 h-4 mr-2" />
                        Remove from group
                      </DropdownMenuItem>
                    )}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* Ban User Dialog */}
      <AlertDialog open={showBanDialog} onOpenChange={setShowBanDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirm Ban</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to ban {user.name} for {banDuration}?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmBanUser}>Ban</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Remove User Dialog */}
      <AlertDialog open={showRemoveDialog} onOpenChange={setShowRemoveDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirm Removal</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to remove {user.name} from the group?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmRemoveUser}>Remove</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}