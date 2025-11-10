import { useState } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { UserPlus, X, Check, Clock } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { CardHeader, CardTitle, CardContent } from './ui/card';

const mockRequests = [
  {
    id: '1',
    name: 'David Brown',
    avatar: '/avatars/david.jpg',
    message: 'Hi! I would like to connect with you.',
    mutualFriends: 5,
    requestedAt: '2 hours ago',
    status: 'pending',
  },
  {
    id: '2',
    name: 'Emma Wilson',
    avatar: '/avatars/emma.jpg',
    message: 'We have 3 mutual friends!',
    mutualFriends: 3,
    requestedAt: '1 day ago',
    status: 'pending',
  },
  {
    id: '3',
    name: 'Frank Miller',
    avatar: '/avatars/frank.jpg',
    message: 'Looking forward to connecting',
    mutualFriends: 1,
    requestedAt: '3 days ago',
    status: 'pending',
  },
];

interface FriendRequestsViewProps {
  onShowProfile?: (userId: string) => void;
}

export function FriendRequestsView({ onShowProfile: _onShowProfile }: FriendRequestsViewProps) {
  const { t } = useTranslation();
  const [requests, setRequests] = useState(mockRequests);

  const handleAcceptRequest = (requestId: string) => {
    setRequests(requests.filter(req => req.id !== requestId));
  };

  const handleDeclineRequest = (requestId: string) => {
    setRequests(requests.filter(req => req.id !== requestId));
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-semibold flex items-center gap-2">
          <UserPlus className="w-5 h-5" />
          {t('contacts:friendRequests')}
          {requests.length > 0 && (
            <Badge variant="destructive" className="text-xs">
              {requests.length}
            </Badge>
          )}
        </CardTitle>
      </CardHeader>

      {/* Requests List */}
      <CardContent className="flex-1 overflow-y-auto">
        <div className="space-y-3">
          {requests.map((request) => (
            <div
              key={request.id}
              className="p-4 border rounded-lg bg-card hover:bg-accent/50 transition-colors"
            >
              <div className="flex items-start gap-3">
                {/* Avatar */}
                <Avatar className="w-12 h-12">
                  <AvatarImage src={request.avatar} alt={request.name} />
                  <AvatarFallback>{request.name.charAt(0)}</AvatarFallback>
                </Avatar>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-medium">{request.name}</h4>
                    <Badge variant="secondary" className="text-xs">
                      {request.mutualFriends} {t('contacts:mutualFriends')}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{request.message}</p>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="w-3 h-3" />
                    {request.requestedAt}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col gap-2">
                  <Button
                    size="sm"
                    className="bg-green-600 hover:bg-green-700"
                    onClick={() => handleAcceptRequest(request.id)}
                  >
                    <Check className="w-4 h-4 mr-1" />
                    {t('contacts:accept')}
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDeclineRequest(request.id)}
                  >
                    <X className="w-4 h-4 mr-1" />
                    {t('contacts:decline')}
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {requests.length === 0 && (
          <div className="text-center py-8">
            <UserPlus className="w-12 h-12 mx-auto text-muted-foreground mb-3" />
            <h3 className="font-medium mb-1">{t('contacts:noFriendRequests')}</h3>
            <p className="text-sm text-muted-foreground">
              You're all caught up! Check back later for new requests.
            </p>
          </div>
        )}
      </CardContent>

      {/* Find Friends Button */}
      <div className="p-4 border-t">
        <Button variant="outline" className="w-full">
          <UserPlus className="w-4 h-4 mr-2" />
          {t('contacts:findFriends')}
        </Button>
      </div>
    </div>
  );
}