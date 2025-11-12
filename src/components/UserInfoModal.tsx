import React from 'react';
import { Dialog, DialogContent, DialogHeader } from './ui/dialog';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Button } from './ui/button';
import { X, Pencil, AlertTriangle, Ban, AlertCircle } from 'lucide-react';
import { useLanguage } from '../lib/contexts/LanguageContext';
import { useTranslation } from '../lib/translations';

interface UserInfoModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  user: {
    id: string;
    name: string;
    avatar?: string;
    banner?: string;
    bio?: string;
    phone?: string;
    joinDate?: string;
    photos?: string[];
    isRequest?: boolean; // If showing in friend request context
  };
  onAccept?: () => void;
  onDecline?: () => void;
}

export function UserInfoModal({ 
  open, 
  onOpenChange, 
  user,
  onAccept,
  onDecline 
}: UserInfoModalProps) {
  const { language } = useLanguage();
  const t = useTranslation(language);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md p-0 gap-0 bg-gray-900 text-white border-gray-700 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <DialogHeader className="px-6 py-4 border-b border-gray-700 flex flex-row items-center justify-between">
          <h2 className="text-white m-0">
            {language === 'en' ? 'Account Information' : language === 'zh' ? '账户信息' : 'Thông tin tài khoản'}
          </h2>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onOpenChange(false)}
            className="hover:bg-gray-800 h-8 w-8"
          >
            <X className="w-5 h-5" />
          </Button>
        </DialogHeader>

        {/* Banner Image */}
        <div className="relative h-48bg-linear-to-br from-gray-700 to-gray-800">
          {user.banner ? (
            <img 
              src={user.banner} 
              alt="Banner" 
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <div className="w-20 h-20 bg-gray-600 rounded-full opacity-20" />
            </div>
          )}
        </div>

        {/* Profile Section */}
        <div className="px-6 -mt-12 pb-6">
          {/* Avatar */}
          <div className="relative inline-block mb-4">
            <Avatar className="w-24 h-24 border-4 border-gray-900">
              <AvatarImage src={user.avatar} />
              <AvatarFallback className="bg-gray-600 text-white text-2xl">
                {user.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
              </AvatarFallback>
            </Avatar>
          </div>

          {/* Name with Edit Icon */}
          <div className="flex items-center gap-2 mb-3">
            <h3 className="text-white text-xl m-0">{user.name}</h3>
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6 hover:bg-gray-800"
            >
              <Pencil className="w-3.5 h-3.5 text-gray-400" />
            </Button>
          </div>

          {/* Bio */}
          {user.bio && (
            <p className="text-gray-300 text-sm mb-4 leading-relaxed">
              {user.bio}
            </p>
          )}

          {/* Warning Message */}
          <div className="bg-yellow-900/30 border border-yellow-700/50 rounded-lg p-3 mb-4 flex items-start gap-2">
            <AlertTriangle className="w-5 h-5 text-yellow-500 shrink-0 mt-0.5" />
            <p className="text-yellow-200 text-sm m-0">
              {language === 'en' 
                ? 'Be careful when connecting with strangers' 
                : language === 'zh' 
                ? '与陌生人联系时要小心' 
                : 'Cẩn trọng khi kết bạn với người lạ'}
            </p>
          </div>

          {/* Action Buttons - Only show if it's a friend request */}
          {user.isRequest && onAccept && onDecline && (
            <div className="flex gap-3 mb-6">
              <Button
                variant="outline"
                className="flex-1 bg-gray-800 border-gray-700 text-white hover:bg-gray-700"
                onClick={onDecline}
              >
                {t.decline}
              </Button>
              <Button
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white border-0"
                onClick={onAccept}
              >
                {t.accept}
              </Button>
            </div>
          )}

          {/* Friend Request Source Info */}
          <div className="mb-6">
            <h4 className="text-gray-400 text-sm mb-3">
              {language === 'en' 
                ? 'Friend request from phone number' 
                : language === 'zh' 
                ? '来自电话号码的好友请求' 
                : 'Gửi lời mời kết bạn từ số điện thoại'}
            </h4>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">
                  {language === 'en' ? 'Name' : language === 'zh' ? '姓名' : 'Tên Zalo'}
                </span>
                <span className="text-white">{user.name}</span>
              </div>
              {user.joinDate && (
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">
                    {language === 'en' ? 'Joined' : language === 'zh' ? '加入日期' : 'Tham gia Zalo'}
                  </span>
                  <span className="text-white">{user.joinDate}</span>
                </div>
              )}
            </div>
          </div>

          {/* Photos Section */}
          {user.photos && user.photos.length > 0 && (
            <div className="mb-6">
              <h4 className="text-gray-400 text-sm mb-3">
                {language === 'en' ? 'Photos' : language === 'zh' ? '照片' : 'Hình ảnh'}
              </h4>
              <div className="grid grid-cols-3 gap-2">
                {user.photos.slice(0, 6).map((photo, index) => (
                  <div 
                    key={index}
                    className="aspect-square rounded-lg overflow-hidden bg-gray-800"
                  >
                    <img 
                      src={photo} 
                      alt={`Photo ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Action Links */}
          <div className="space-y-3 pt-3 border-t border-gray-800">
            <button className="w-full flex items-center gap-3 py-3 text-gray-300 hover:text-white transition-colors">
              <Ban className="w-5 h-5" />
              <span className="text-sm">
                {language === 'en' 
                  ? 'Block messages and calls' 
                  : language === 'zh' 
                  ? '屏蔽消息和通话' 
                  : 'Chặn tin nhắn và cuộc gọi'}
              </span>
            </button>
            <button className="w-full flex items-center gap-3 py-3 text-gray-300 hover:text-white transition-colors">
              <AlertCircle className="w-5 h-5" />
              <span className="text-sm">
                {language === 'en' 
                  ? 'Report' 
                  : language === 'zh' 
                  ? '举报' 
                  : 'Báo xấu'}
              </span>
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
