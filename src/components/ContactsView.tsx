import React, { useState } from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Users, UserPlus, Mail, X } from 'lucide-react';
import { useLanguage } from '../lib/contexts/LanguageContext';
import { useTranslation } from '../lib/translations';
import { FriendsListView } from './FriendsListView';
import { GroupsListView } from './GroupsListView';
import { FriendRequestsView } from './FriendRequestsView';

type ContactSection = 'friends' | 'groups' | 'friendRequests' | 'groupInvites';

interface ContactsViewProps {
  onClose?: () => void;
  onChatWithFriend?: (friendId: string) => void;
  onShowProfile?: (userId: string) => void;
}

export function ContactsView({ onClose, onChatWithFriend, onShowProfile }: ContactsViewProps) {
  const { language } = useLanguage();
  const t = useTranslation(language);
  const [activeSection, setActiveSection] = useState<ContactSection>('friends');

  const sections = [
    {
      id: 'friends' as ContactSection,
      label: t.friendsList,
      icon: Users,
      count: 255,
    },
    {
      id: 'groups' as ContactSection,
      label: t.groupsList,
      icon: Users,
      count: 12,
    },
    {
      id: 'friendRequests' as ContactSection,
      label: t.friendRequests,
      icon: UserPlus,
      count: 5,
    },
    {
      id: 'groupInvites' as ContactSection,
      label: t.groupInvites,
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
            <h2 className="dark:text-white">{t.contacts}</h2>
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

        {/* Navigation Items */}
        <div className="flex-1 overflow-y-auto p-4">
          <nav className="space-y-1">
            {sections.map((section) => {
              const Icon = section.icon;
              const isActive = activeSection === section.id;
              
              return (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-blue-50 dark:bg-blue-900/20'
                      : 'hover:bg-gray-50 dark:hover:bg-gray-800'
                  }`}
                >
                  <Icon
                    className={`w-5 h-5 ${
                      isActive
                        ? 'text-blue-600 dark:text-blue-400'
                        : 'text-gray-500 dark:text-gray-400'
                    }`}
                  />
                  <span
                    className={`flex-1 text-left ${
                      isActive
                        ? 'text-blue-600 dark:text-blue-400'
                        : 'text-gray-700 dark:text-gray-300'
                    }`}
                  >
                    {section.label}
                  </span>
                  {section.count > 0 && (
                    <Badge
                      variant={isActive ? 'default' : 'secondary'}
                      className={
                        isActive
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'
                      }
                    >
                      {section.count}
                    </Badge>
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 min-w-0">
        {activeSection === 'friends' && <FriendsListView onChatWithFriend={onChatWithFriend} />}
        
        {activeSection === 'groups' && (
          <GroupsListView 
            onChatWithGroup={(groupId) => {
              // Navigate to group chat - reuse the same chat callback
              onChatWithFriend?.(groupId);
            }}
          />
        )}
        
        {activeSection === 'friendRequests' && <FriendRequestsView onShowProfile={onShowProfile} />}
        
        {activeSection === 'groupInvites' && (
          <div className="h-full flex items-center justify-center p-8">
            <div className="text-center">
              <div className="w-20 h-20 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center mx-auto mb-4">
                <Mail className="w-10 h-10 text-gray-400" />
              </div>
              <h3 className="dark:text-white mb-2">{t.groupInvites}</h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm">
                Tính năng đang phát triển
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
