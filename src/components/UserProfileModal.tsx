import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import {
  Mail,
  Phone,
  Calendar,
  MapPin,
  Briefcase,
  Shield,
  MessageCircle,
  UserPlus,
  MoreHorizontal,
} from 'lucide-react';

interface UserProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: {
    id: string;
    name: string;
    username: string;
    avatar?: string;
    email?: string;
    phone?: string;
    status: 'online' | 'offline' | 'away' | 'busy';
    bio?: string;
    location?: string;
    jobTitle?: string;
    department?: string;
    joinDate: Date;
    isFriend?: boolean;
    isBlocked?: boolean;
  };
}

export function UserProfileModal({
  isOpen,
  onClose,
  user,
}: UserProfileModalProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online':
        return 'bg-green-500';
      case 'away':
        return 'bg-yellow-500';
      case 'busy':
        return 'bg-red-500';
      default:
        return 'bg-gray-400';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'online':
        return 'Online';
      case 'away':
        return 'Away';
      case 'busy':
        return 'Busy';
      default:
        return 'Offline';
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>User Profile</DialogTitle>
          <DialogDescription>
            View and manage user information
          </DialogDescription>
        </DialogHeader>

        {/* Profile Header */}
        <div className="flex flex-col items-center text-center space-y-4 pb-4">
          <div className="relative">
            <Avatar className="w-20 h-20">
              <AvatarImage src={user.avatar} alt={user.name} />
              <AvatarFallback className="text-xl">
                {user.name.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <div className={`absolute bottom-0 right-0 w-6 h-6 ${getStatusColor(user.status)} border-2 border-background rounded-full`} />
          </div>

          <div>
            <h2 className="text-xl font-semibold">{user.name}</h2>
            <p className="text-muted-foreground">@{user.username}</p>
            <Badge variant="outline" className="mt-1">
              {getStatusText(user.status)}
            </Badge>
          </div>
        </div>

        <Separator />

        {/* Bio */}
        {user.bio && (
          <div className="space-y-2">
            <h3 className="text-sm font-medium">Bio</h3>
            <p className="text-sm text-muted-foreground">{user.bio}</p>
          </div>
        )}

        {/* Contact Information */}
        <div className="space-y-3">
          <h3 className="text-sm font-medium">Contact Information</h3>

          <div className="space-y-2">
            {user.email && (
              <div className="flex items-center gap-2 text-sm">
                <Mail className="w-4 h-4 text-muted-foreground" />
                <span>{user.email}</span>
              </div>
            )}

            {user.phone && (
              <div className="flex items-center gap-2 text-sm">
                <Phone className="w-4 h-4 text-muted-foreground" />
                <span>{user.phone}</span>
              </div>
            )}

            {user.location && (
              <div className="flex items-center gap-2 text-sm">
                <MapPin className="w-4 h-4 text-muted-foreground" />
                <span>{user.location}</span>
              </div>
            )}

            <div className="flex items-center gap-2 text-sm">
              <Calendar className="w-4 h-4 text-muted-foreground" />
              <span>Joined {user.joinDate.toLocaleDateString()}</span>
            </div>
          </div>
        </div>

        {/* Work Information */}
        {(user.jobTitle || user.department) && (
          <>
            <Separator />
            <div className="space-y-3">
              <h3 className="text-sm font-medium">Work Information</h3>

              <div className="space-y-2">
                {user.jobTitle && (
                  <div className="flex items-center gap-2 text-sm">
                    <Briefcase className="w-4 h-4 text-muted-foreground" />
                    <span>{user.jobTitle}</span>
                  </div>
                )}

                {user.department && (
                  <div className="flex items-center gap-2 text-sm">
                    <Shield className="w-4 h-4 text-muted-foreground" />
                    <span>{user.department}</span>
                  </div>
                )}
              </div>
            </div>
          </>
        )}

        <Separator />

        {/* Actions */}
        <div className="flex gap-2">
          <Button className="flex-1">
            <MessageCircle className="w-4 h-4 mr-2" />
            Message
          </Button>

          {!user.isFriend && !user.isBlocked && (
            <Button variant="outline">
              <UserPlus className="w-4 h-4" />
            </Button>
          )}

          <Button variant="outline" size="icon">
            <MoreHorizontal className="w-4 h-4" />
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}