import { useState } from 'react';
import { Button } from './ui/button';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';
import { Separator } from './ui/separator';
import { Switch } from './ui/switch';
import { UserStatus } from './UserStatus';
import {
  Search,
  Bell,
  BellOff,
  Pin,
  Archive,
  Trash2,
  UserPlus,
  Image,
  File,
  Link,
  ChevronRight,
  X,
} from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';

interface ChatInfoPanelProps {
  chatId: string;
  onClose?: () => void;
}

export function ChatInfoPanel({ chatId, onClose }: ChatInfoPanelProps) {
  const [isMuted, setIsMuted] = useState(false);

  const chatInfo = {
    name: 'Design Team',
    description: 'Nhóm thảo luận về thiết kế sản phẩm và UI/UX',
    avatar: '',
    members: [
      { id: '1', name: 'Sarah Chen', role: 'Admin', status: 'online' as const },
      { id: '2', name: 'John Smith', role: 'Member', status: 'online' as const },
      { id: '3', name: 'Emily Davis', role: 'Member', status: 'away' as const },
      { id: '4', name: 'Michael Brown', role: 'Member', status: 'offline' as const },
      { id: '5', name: 'Lisa Wang', role: 'Member', status: 'online' as const },
      { id: '6', name: 'David Kim', role: 'Member', status: 'busy' as const },
    ],
    sharedMedia: [
      { id: '1', type: 'image', url: '', name: 'mockup-v2.png', date: 'Hôm qua' },
      { id: '2', type: 'image', url: '', name: 'dashboard.jpg', date: '2 ngày' },
      { id: '3', type: 'image', url: '', name: 'wireframe.png', date: '3 ngày' },
    ],
    sharedFiles: [
      { id: '1', name: 'Project-Brief.pdf', size: '2.4 MB', date: 'Hôm qua' },
      { id: '2', name: 'Requirements.docx', size: '1.2 MB', date: '3 ngày' },
    ],
    sharedLinks: [
      { id: '1', url: 'figma.com/file/abc123', title: 'Dashboard Redesign', date: 'Hôm qua' },
      { id: '2', url: 'notion.so/project-plan', title: 'Project Plan', date: '2 ngày' },
    ],
  };

  return (
    <div className="h-full flex flex-col bg-white dark:bg-gray-900 border-l dark:border-gray-700">
      {/* Header */}
      <div className="p-4 border-b dark:border-gray-700 flex items-center justify-between">
        <h3 className="dark:text-white">Thông tin</h3>
        <Button variant="ghost" size="icon" className="rounded-full lg:hidden dark:hover:bg-gray-800" onClick={onClose}>
          <X className="w-5 h-5" />
        </Button>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="p-6">
          {/* Group Info */}
          <div className="text-center mb-8">
            <Avatar className="w-20 h-20 mx-auto mb-4">
              <AvatarImage src={chatInfo.avatar} />
              <AvatarFallback>{chatInfo.name[0]}</AvatarFallback>
            </Avatar>
            <h2 className="mb-2 dark:text-white">{chatInfo.name}</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{chatInfo.members.length} thành viên</p>
            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{chatInfo.description}</p>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-3 gap-3 mb-8">
            <Button variant="outline" className="flex-col h-auto py-3 dark:border-gray-700 dark:hover:bg-gray-800">
              <Search className="w-5 h-5 mb-1" />
              <span className="text-xs">Tìm kiếm</span>
            </Button>
            <Button variant="outline" className="flex-col h-auto py-3 dark:border-gray-700 dark:hover:bg-gray-800">
              <Bell className="w-5 h-5 mb-1" />
              <span className="text-xs">Thông báo</span>
            </Button>
            <Button variant="outline" className="flex-col h-auto py-3 dark:border-gray-700 dark:hover:bg-gray-800">
              <UserPlus className="w-5 h-5 mb-1" />
              <span className="text-xs">Thêm</span>
            </Button>
          </div>

          <Separator className="my-6 dark:bg-gray-700" />

          {/* Settings */}
          <div className="space-y-2 mb-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {isMuted ? (
                  <BellOff className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                ) : (
                  <Bell className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                )}
                <span className="dark:text-white">Tắt thông báo</span>
              </div>
              <Switch checked={isMuted} onCheckedChange={setIsMuted} />
            </div>

            <Button variant="ghost" className="w-full justify-between dark:hover:bg-gray-800">
              <div className="flex items-center gap-2">
                <Pin className="w-5 h-5" />
                <span>Ghim cuộc trò chuyện</span>
              </div>
              <ChevronRight className="w-4 h-4" />
            </Button>

            <Button variant="ghost" className="w-full justify-between text-gray-600 dark:text-gray-400 dark:hover:bg-gray-800">
              <div className="flex items-center gap-2">
                <Archive className="w-5 h-5" />
                <span>Lưu trữ</span>
              </div>
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>

          <Separator className="my-6 dark:bg-gray-700" />

          {/* Accordion Sections */}
          <Accordion type="multiple" defaultValue={['members', 'media']} className="w-full space-y-1">
            {/* Members */}
            <AccordionItem value="members" className="dark:border-gray-700">
              <AccordionTrigger>
                <div className="flex items-center gap-2">
                  <span>Thành viên</span>
                  <Badge variant="secondary" className="dark:bg-gray-800 dark:text-gray-400">{chatInfo.members.length}</Badge>
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <div className="space-y-2">
                  {chatInfo.members.map((member) => (
                    <div key={member.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer">
                      <div className="relative">
                        <Avatar className="w-10 h-10">
                          <AvatarFallback>{member.name[0]}</AvatarFallback>
                        </Avatar>
                        <div className="absolute bottom-0 right-0">
                          <UserStatus status={member.status} size="sm" />
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="truncate dark:text-white">{member.name}</p>
                        <p className="text-xs text-gray-600 dark:text-gray-400">{member.role}</p>
                      </div>
                    </div>
                  ))}
                  <Button variant="outline" className="w-full mt-2 dark:border-gray-700 dark:hover:bg-gray-800">
                    <UserPlus className="w-4 h-4 mr-2" />
                    Thêm thành viên
                  </Button>
                </div>
              </AccordionContent>
            </AccordionItem>

            {/* Shared Media */}
            <AccordionItem value="media" className="dark:border-gray-700">
              <AccordionTrigger>
                <div className="flex items-center gap-2">
                  <span>Ảnh & Video</span>
                  <Badge variant="secondary" className="dark:bg-gray-800 dark:text-gray-400">{chatInfo.sharedMedia.length}</Badge>
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <div className="grid grid-cols-3 gap-2">
                  {chatInfo.sharedMedia.map((media) => (
                    <div
                      key={media.id}
                      className="aspect-square bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                    >
                      <Image className="w-8 h-8 text-gray-400 dark:text-gray-500" />
                    </div>
                  ))}
                </div>
                <Button variant="ghost" className="w-full mt-2 dark:hover:bg-gray-800">
                  Xem tất cả
                </Button>
              </AccordionContent>
            </AccordionItem>

            {/* Shared Files */}
            <AccordionItem value="files" className="dark:border-gray-700">
              <AccordionTrigger>
                <div className="flex items-center gap-2">
                  <span>File</span>
                  <Badge variant="secondary" className="dark:bg-gray-800 dark:text-gray-400">{chatInfo.sharedFiles.length}</Badge>
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <div className="space-y-2">
                  {chatInfo.sharedFiles.map((file) => (
                    <div
                      key={file.id}
                      className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer"
                    >
                      <div className="w-10 h-10 bg-blue-100 dark:bg-blue-950 rounded-lg flex items-center justify-center">
                        <File className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="truncate text-sm dark:text-white">{file.name}</p>
                        <p className="text-xs text-gray-600 dark:text-gray-400">
                          {file.size} • {file.date}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>

            {/* Shared Links */}
            <AccordionItem value="links" className="dark:border-gray-700">
              <AccordionTrigger>
                <div className="flex items-center gap-2">
                  <span>Liên kết</span>
                  <Badge variant="secondary" className="dark:bg-gray-800 dark:text-gray-400">{chatInfo.sharedLinks.length}</Badge>
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <div className="space-y-2">
                  {chatInfo.sharedLinks.map((link) => (
                    <div
                      key={link.id}
                      className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer"
                    >
                      <div className="w-10 h-10 bg-purple-100 dark:bg-purple-950 rounded-lg flex items-center justify-center">
                        <Link className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="truncate text-sm dark:text-white">{link.title}</p>
                        <p className="text-xs text-gray-600 dark:text-gray-400 truncate">{link.url}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>

          <Separator className="my-6 dark:bg-gray-700" />

          {/* Danger Zone */}
          <div className="pb-4">
            <Button variant="ghost" className="w-full justify-start text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 hover:bg-red-50 dark:hover:bg-red-950/30">
              <Trash2 className="w-5 h-5 mr-2" />
              Xóa cuộc trò chuyện
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
