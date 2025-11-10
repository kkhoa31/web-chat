import { useState } from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Users, UserPlus, Mail, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { FriendsListView } from './FriendsListView';
import { GroupsListView } from './GroupsListView';
import { FriendRequestsView } from './FriendRequestsView';

type ContactSection = 'friends' | 'groups' | 'friendRequests' | 'groupInvites';

interface ContactsViewProps {
  onClose?: () => void;
  onChatWithFriend?: (friendId: string) => void;
  onShowProfile?: (userId: string) => void;
}

export function ContactsView({ onClose, onChatWithFriend: _onChatWithFriend, onShowProfile }: ContactsViewProps) {
  const { t } = useTranslation();
  const [activeSection, setActiveSection] = useState<ContactSection>('friends');

  const sections = [
    {
      id: 'friends' as ContactSection,
      label: t('contacts:friends'),
      icon: Users,
      count: 255,
    },
    {
      id: 'groups' as ContactSection,
      label: t('contacts:groups'),
      icon: Users,
      count: 12,
    },
    {
      id: 'friendRequests' as ContactSection,
      label: t('contacts:friendRequests'),
      icon: UserPlus,
      count: 5,
    },
    {
      id: 'groupInvites' as ContactSection,
      label: t('contacts:groupInvites'),
      icon: Mail,
      count: 2,
    },
  ];

  return (
    <div className="h-full flex bg-white dark:bg-gray-900">
      {/* Sidebar Navigation */}
      <div className="w-80 border-r dark:border-gray-700 flex flex-col">
        {/* Header */}
        <div className="p-4 md:p-6 border-b dark:border-gray-700 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center">
              <Users className="w-5 h-5 text-white" />
            </div>
            <h2 className="dark:text-white">{t('contacts:title')}</h2>
          </div>
          {onClose && (
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="lg:hidden"
            >
              <X className="w-5 h-5" />
            </Button>
          )}
        </div>

        {/* Navigation Tabs */}
        <div className="p-2">
          {sections.map((section) => (
            <Button
              key={section.id}
              variant={activeSection === section.id ? "default" : "ghost"}
              onClick={() => setActiveSection(section.id)}
              className="w-full justify-start gap-3 mb-1"
            >
              <section.icon className="w-5 h-5" />
              <div className="flex-1 text-left">
                <div className="font-medium">{section.label}</div>
                <div className="text-sm text-gray-500">
                  {section.count} {t('contacts:totalFriends')}
                </div>
              </div>
              {section.count > 0 && (
                <Badge variant="secondary" className="bg-blue-500 text-white">
                  {section.count}
                </Badge>
              )}
            </Button>
          ))}
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-hidden">
          {activeSection === 'friends' && <FriendsListView />}
          {activeSection === 'groups' && <GroupsListView />}
          {activeSection === 'friendRequests' && <FriendRequestsView onShowProfile={onShowProfile} />}

          {activeSection === 'groupInvites' && (
            <div className="h-full flex items-center justify-center p-8">
              <div className="text-center">
                <div className="w-20 h-20 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center mx-auto mb-4">
                  <Mail className="w-10 h-10 text-gray-400" />
                </div>
                <h3 className="dark:text-white mb-2">{t('contacts:groupInvites')}</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm">
                  {t('common:underDevelopment')}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}