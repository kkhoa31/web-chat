import React, { useState } from 'react';
import { Button } from './ui/button';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';
import { Separator } from './ui/separator';
import { Switch } from './ui/switch';
import { UserStatus } from './UserStatus';
import {
  Settings,
  User,
  Bell,
  Moon,
  Sun,
  Globe,
  Lock,
  HelpCircle,
  LogOut,
  ChevronRight,
  Edit,
  X,
} from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';

interface UserProfilePanelProps {
  onClose?: () => void;
}

export function UserProfilePanel({ onClose }: UserProfilePanelProps) {
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [status, setStatus] = useState<'online' | 'away' | 'busy' | 'offline'>('online');

  const userProfile = {
    name: 'Nguyễn Văn A',
    email: 'nguyenvana@example.com',
    phone: '+84 123 456 789',
    bio: 'Product Designer | Coffee enthusiast ☕',
    avatar: '',
  };

  return (
    <div className="h-full flex flex-col bg-white dark:bg-gray-900 border-l dark:border-gray-700">
      {/* Header */}
      <div className="p-4 border-b dark:border-gray-700 flex items-center justify-between">
        <h3 className="dark:text-white">Hồ sơ cá nhân</h3>
        <Button variant="ghost" size="icon" className="rounded-full dark:hover:bg-gray-800" onClick={onClose}>
          <X className="w-5 h-5" />
        </Button>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="p-6">
          {/* Profile Section */}
          <div className="text-center mb-8">
            <div className="relative inline-block mb-5">
              <Avatar className="w-24 h-24">
                <AvatarImage src={userProfile.avatar} />
                <AvatarFallback>{userProfile.name[0]}</AvatarFallback>
              </Avatar>
              <Button
                size="icon"
                className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-blue-600 hover:bg-blue-700"
              >
                <Edit className="w-4 h-4" />
              </Button>
            </div>

            <h2 className="mb-2 dark:text-white">{userProfile.name}</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{userProfile.email}</p>

            {/* Status Selector */}
            <div className="flex items-center justify-center gap-2 mb-3">
              <UserStatus status={status} size="md" />
              <Select value={status} onValueChange={(value: any) => setStatus(value)}>
                <SelectTrigger className="w-40 border-0 shadow-none dark:bg-transparent">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="dark:bg-gray-800 dark:border-gray-700">
                  <SelectItem value="online">Trực tuyến</SelectItem>
                  <SelectItem value="away">Vắng mặt</SelectItem>
                  <SelectItem value="busy">Bận</SelectItem>
                  <SelectItem value="offline">Ngoại tuyến</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{userProfile.bio}</p>
          </div>

          <Separator className="my-6 dark:bg-gray-700" />

          {/* Profile Details */}
          <div className="space-y-5 mb-8">
            <div>
              <label className="text-sm text-gray-600 dark:text-gray-400 mb-1 block">Số điện thoại</label>
              <p className="dark:text-white">{userProfile.phone}</p>
            </div>
            <div>
              <label className="text-sm text-gray-600 dark:text-gray-400 mb-1 block">Email</label>
              <p className="dark:text-white">{userProfile.email}</p>
            </div>
          </div>

          <Separator className="my-6 dark:bg-gray-700" />

          {/* Settings */}
          <div className="space-y-1 mb-8">
            <h4 className="mb-4 text-gray-600 dark:text-gray-400">Cài đặt</h4>

            <div className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800">
              <div className="flex items-center gap-3">
                {darkMode ? (
                  <Moon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                ) : (
                  <Sun className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                )}
                <span className="dark:text-white">Chế độ tối</span>
              </div>
              <Switch checked={darkMode} onCheckedChange={setDarkMode} />
            </div>

            <div className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800">
              <div className="flex items-center gap-3">
                <Bell className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                <span className="dark:text-white">Thông báo</span>
              </div>
              <Switch checked={notifications} onCheckedChange={setNotifications} />
            </div>

            <Button variant="ghost" className="w-full justify-between h-auto py-3 px-4">
              <div className="flex items-center gap-3">
                <Globe className="w-5 h-5" />
                <span>Ngôn ngữ</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600 dark:text-gray-400">English / 中文</span>
                <ChevronRight className="w-4 h-4" />
              </div>
            </Button>

            <Button variant="ghost" className="w-full justify-between dark:hover:bg-gray-800">
              <div className="flex items-center gap-3">
                <Lock className="w-5 h-5" />
                <span>Quyền riêng tư</span>
              </div>
              <ChevronRight className="w-4 h-4" />
            </Button>

            <Button variant="ghost" className="w-full justify-between dark:hover:bg-gray-800">
              <div className="flex items-center gap-3">
                <Settings className="w-5 h-5" />
                <span>Cài đặt tài khoản</span>
              </div>
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>

          <Separator className="my-6 dark:bg-gray-700" />

          {/* Support */}
          <div className="space-y-1 mb-8">
            <h4 className="mb-4 text-gray-600 dark:text-gray-400">Hỗ trợ</h4>

            <Button variant="ghost" className="w-full justify-between dark:hover:bg-gray-800">
              <div className="flex items-center gap-3">
                <HelpCircle className="w-5 h-5" />
                <span>Trung tâm trợ giúp</span>
              </div>
              <ChevronRight className="w-4 h-4" />
            </Button>

            <Button variant="ghost" className="w-full justify-start text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 hover:bg-red-50 dark:hover:bg-red-950/30">
              <LogOut className="w-5 h-5 mr-3" />
              Đăng xuất
            </Button>
          </div>

          {/* Version */}
          <div className="text-center text-sm text-gray-500 dark:text-gray-400 pb-4">
            <p>Chat App v1.0.0</p>
          </div>
        </div>
      </div>
    </div>
  );
}