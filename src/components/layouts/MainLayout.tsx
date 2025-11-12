import React, { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useChat } from '../../lib/contexts/ChatContext';
import { ChatSidebar } from '../ChatSidebar';
import { DirectoryPanel } from '../DirectoryPanel';
import { UserProfilePanel } from '../UserProfilePanel';
import { SettingsDialog } from '../SettingsDialog';
import { Button } from '../ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Badge } from '../ui/badge';
import { Sheet, SheetContent, SheetTitle, SheetDescription } from '../ui/sheet';
import {
  MessageCircle,
  Users,
  Bell,
  Settings,
  Menu,
  Home,
  Search,
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu';
import { Toaster } from '../ui/sonner';
import * as VisuallyHidden from '@radix-ui/react-visually-hidden';

interface MainLayoutProps {
  children?: React.ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const {
    showSidebar,
    showDirectory,
    setShowDirectory,
    activeChatId,
    setActiveChatId
  } = useChat();
  const [showProfile, setShowProfile] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showSidebarMobile, setShowSidebarMobile] = useState(false);
  const [showDirectoryMobile, setShowDirectoryMobile] = useState(false);

  // Function to get active view based on current path
  const getActiveView = () => {
    const pathname = location.pathname;
    if (pathname.includes('/app/home')) return 'home';
    if (pathname.includes('/app/messages')) return 'messages';
    if (pathname.includes('/app/contacts')) return 'contacts';
    if (pathname.includes('/app/search')) return 'search';
    return 'home'; // default
  };

  const activeView = getActiveView();

  return (
    <div className="h-screen flex flex-col bg-gray-50 dark:bg-gray-900">
      {/* Top Header - Mobile */}
      <header className="lg:hidden bg-white dark:bg-gray-900 border-b dark:border-gray-700 p-4 flex items-center justify-between sticky top-0 z-20">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full"
            onClick={() => setShowSidebarMobile(true)}
          >
            <Menu className="w-5 h-5" />
          </Button>

          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
              <MessageCircle className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-lg dark:text-white">Messages</h1>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div onClick={() => setShowProfile(true)} className="cursor-pointer">
            <Avatar className="w-8 h-8">
              <AvatarImage src="" />
              <AvatarFallback>NV</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Navigation - Desktop */}
        <div className="hidden lg:flex lg:w-20 bg-white dark:bg-gray-900 border-r dark:border-gray-700 flex-col items-center py-4 gap-4">
          <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center cursor-pointer">
            <MessageCircle className="w-6 h-6 text-white" />
          </div>

          <div className="flex-1 flex flex-col gap-2">
            <Button
              variant="ghost"
              size="icon"
              className={`rounded-xl ${activeView === 'home' ? 'bg-blue-50 dark:bg-blue-950' : 'dark:hover:bg-gray-800'}`}
              title="Home"
              onClick={() => navigate('/app/home')}
            >
              <Home className={`w-5 h-5 ${activeView === 'home' ? 'text-blue-600' : 'dark:text-gray-400'}`} />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className={`rounded-xl relative ${activeView === 'messages' ? 'bg-blue-50 dark:bg-blue-950' : 'dark:hover:bg-gray-800'}`}
              title="Messages"
              onClick={() => navigate('/app/messages')}
            >
              <MessageCircle className={`w-5 h-5 ${activeView === 'messages' ? 'text-blue-600' : 'dark:text-gray-400'}`} />
              <Badge className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center p-0 bg-blue-600 text-white text-xs">
                12
              </Badge>
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className={`rounded-xl ${activeView === 'contacts' ? 'bg-blue-50 dark:bg-blue-950' : 'dark:hover:bg-gray-800'}`}
              title="Contacts"
              onClick={() => navigate('/app/contacts')}
            >
              <Users className={`w-5 h-5 ${activeView === 'contacts' ? 'text-blue-600' : 'dark:text-gray-400'}`} />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className={`rounded-xl ${activeView === 'search' ? 'bg-blue-50 dark:bg-blue-950' : 'dark:hover:bg-gray-800'}`}
              title="Search"
              onClick={() => navigate('/app/search')}
            >
              <Search className={`w-5 h-5 ${activeView === 'search' ? 'text-blue-600' : 'dark:text-gray-400'}`} />
            </Button>
          </div>

          <div className="flex flex-col gap-2">
            {/* Notification Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <div>
                  <Button variant="ghost" size="icon" className="rounded-xl relative">
                    <Bell className="w-5 h-5 dark:text-gray-400" />
                    <Badge className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center p-0 bg-red-600 text-white text-xs">
                      3
                    </Badge>
                  </Button>
                </div>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-80 dark:bg-gray-800 dark:border-gray-700">
                <div className="p-3 border-b dark:border-gray-700">
                  <h3 className="dark:text-white">Thông báo</h3>
                </div>
                <div className="max-h-96 overflow-y-auto">
                  <DropdownMenuItem className="p-3 dark:hover:bg-gray-700 cursor-pointer">
                    <div className="flex gap-3">
                      <Avatar className="w-10 h-10">
                        <AvatarFallback>SC</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <p className="text-sm dark:text-white">Sarah Chen đã gửi tin nhắn mới</p>
                        <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">2 phút trước</p>
                      </div>
                    </div>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="p-3 dark:hover:bg-gray-700 cursor-pointer">
                    <div className="flex gap-3">
                      <Avatar className="w-10 h-10">
                        <AvatarFallback>JL</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <p className="text-sm dark:text-white">John Lee mentioned you in Marketing Squad</p>
                        <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">15 phút trước</p>
                      </div>
                    </div>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="p-3 dark:hover:bg-gray-700 cursor-pointer">
                    <div className="flex gap-3">
                      <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                        <Users className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm dark:text-white">New member joined Design Team</p>
                        <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">1 giờ trước</p>
                      </div>
                    </div>
                  </DropdownMenuItem>
                </div>
              </DropdownMenuContent>
            </DropdownMenu>

            <Button
              variant="ghost"
              size="icon"
              className="rounded-xl dark:hover:bg-gray-800"
              onClick={() => setShowSettings(true)}
            >
              <Settings className="w-5 h-5 dark:text-gray-400" />
            </Button>

            <div onClick={() => setShowProfile(true)} className="cursor-pointer">
              <Avatar className="w-10 h-10">
                <AvatarImage src="" />
                <AvatarFallback>NV</AvatarFallback>
              </Avatar>
            </div>
          </div>
        </div>

        {/* Chat Sidebar */}
        {showSidebar && activeView === 'messages' && (
          <div className="hidden lg:block w-80 bg-white dark:bg-gray-900 border-r dark:border-gray-700">
            <ChatSidebar
              activeChatId={activeChatId}
              onChatSelect={setActiveChatId}
            />
          </div>
        )}

        {/* Main Content Area */}
        <div className="flex-1 flex">
          <main className="flex-1">
            {children || <Outlet />}
          </main>

          {/* Directory Panel */}
          {showDirectory && activeView === 'messages' && (
            <div className="hidden lg:block w-80 bg-white dark:bg-gray-900 border-l dark:border-gray-700">
              <DirectoryPanel chatId={activeChatId} onClose={() => setShowDirectory(false)} />
            </div>
          )}
        </div>
      </div>

      {/* Mobile Sheets */}
      {activeView === 'messages' && (
        <Sheet open={showSidebarMobile} onOpenChange={setShowSidebarMobile}>
          <SheetContent side="left" className="w-80 p-0 dark:bg-gray-900 dark:border-gray-700">
            <VisuallyHidden.Root>
              <SheetTitle>Messages</SheetTitle>
              <SheetDescription>Chat conversations and messages</SheetDescription>
            </VisuallyHidden.Root>
            <ChatSidebar
              activeChatId={activeChatId}
              onChatSelect={(id) => {
                setActiveChatId(id);
                setShowSidebarMobile(false);
              }}
            />
          </SheetContent>
        </Sheet>
      )}

      {activeView === 'messages' && (
        <Sheet open={showDirectoryMobile} onOpenChange={setShowDirectoryMobile}>
          <SheetContent side="right" className="w-80 p-0 dark:bg-gray-900 dark:border-gray-700">
            <VisuallyHidden.Root>
              <SheetTitle>Directory</SheetTitle>
              <SheetDescription>Contact directory</SheetDescription>
            </VisuallyHidden.Root>
            <DirectoryPanel chatId={activeChatId} onClose={() => setShowDirectoryMobile(false)} />
          </SheetContent>
        </Sheet>
      )}

      {/* Profile Panel */}
      <Sheet open={showProfile} onOpenChange={setShowProfile}>
        <SheetContent side="right" className="p-0 w-80 dark:bg-gray-900 dark:border-gray-700">
          <VisuallyHidden.Root>
            <SheetTitle>Hồ sơ người dùng</SheetTitle>
            <SheetDescription>Xem và chỉnh sửa thông tin cá nhân</SheetDescription>
          </VisuallyHidden.Root>
          <UserProfilePanel onClose={() => setShowProfile(false)} />
        </SheetContent>
      </Sheet>

      {/* Settings Dialog */}
      <SettingsDialog
        open={showSettings}
        onOpenChange={setShowSettings}
      />

      {/* Bottom Navigation - Mobile */}
      <div className="lg:hidden bg-white dark:bg-gray-900 border-t dark:border-gray-700">
        <div className="flex items-center justify-around py-2">
          <Button
            variant="ghost"
            className="flex-col h-auto py-2 gap-1"
            onClick={() => navigate('/app/home')}
          >
            <Home className={`w-5 h-5 ${activeView === 'home' ? 'text-blue-600 dark:text-blue-400' : 'dark:text-gray-400'}`} />
            <span className={`text-xs ${activeView === 'home' ? 'text-blue-600 dark:text-blue-400' : 'dark:text-gray-400'}`}>Home</span>
          </Button>
          <Button
            variant="ghost"
            className="flex-col h-auto py-2 gap-1"
            onClick={() => navigate('/app/messages')}
          >
            <MessageCircle className={`w-5 h-5 ${activeView === 'messages' ? 'text-blue-600 dark:text-blue-400' : 'dark:text-gray-400'}`} />
            <span className={`text-xs ${activeView === 'messages' ? 'text-blue-600 dark:text-blue-400' : 'dark:text-gray-400'}`}>Messages</span>
          </Button>
          <Button
            variant="ghost"
            className="flex-col h-auto py-2 gap-1"
            onClick={() => navigate('/app/contacts')}
          >
            <Users className={`w-5 h-5 ${activeView === 'contacts' ? 'text-blue-600 dark:text-blue-400' : 'dark:text-gray-400'}`} />
            <span className={`text-xs ${activeView === 'contacts' ? 'text-blue-600 dark:text-blue-400' : 'dark:text-gray-400'}`}>Contacts</span>
          </Button>
          <Button
            variant="ghost"
            className="flex-col h-auto py-2 gap-1"
            onClick={() => navigate('/app/search')}
          >
            <Search className={`w-5 h-5 ${activeView === 'search' ? 'text-blue-600 dark:text-blue-400' : 'dark:text-gray-400'}`} />
            <span className={`text-xs ${activeView === 'search' ? 'text-blue-600 dark:text-blue-400' : 'dark:text-gray-400'}`}>Search</span>
          </Button>
          <Button
            variant="ghost"
            className="flex-col h-auto py-2 gap-1"
            onClick={() => setShowSettings(true)}
          >
            <Settings className="w-5 h-5 dark:text-gray-400" />
            <span className="text-xs dark:text-gray-400">Settings</span>
          </Button>
        </div>
      </div>

      <Toaster />
    </div>
  );
}