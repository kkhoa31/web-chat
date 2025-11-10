import { useState } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Button } from './ui/button';
import { Switch } from './ui/switch';
import { Badge } from './ui/badge';
import { 
  Bell, 
  Pin, 
  Users, 
  Clock, 
  Pencil,
  Link as LinkIcon,
  FileText,
  AlertTriangle,
  Trash2,
  Info,
  BellOff,
  UserPlus,
  ChevronDown,
  ChevronUp,
  Copy,
  Share2,
  Settings,
  Shield,
  Crown,
  LogOut,
  UserMinus,
  Mail,
} from 'lucide-react';
import { UserStatus } from './UserStatus';
import { useTranslation } from 'react-i18next';
import { mockContacts, mockSharedMedia } from '~/lib/mockData';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "~/components/ui/accordion";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { toast } from 'sonner';

interface DirectoryPanelProps {
  chatId?: string;
  onClose?: () => void;
}

export function DirectoryPanel({ chatId = '2', onClose }: DirectoryPanelProps) {
  
  const { t } = useTranslation("auth");
  const [hideChat, setHideChat] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isPinned, setIsPinned] = useState(true);
  const [showMembers, setShowMembers] = useState(true);
  const [showGroupSettings, setShowGroupSettings] = useState(true);

  const groupInviteLink = 'zalo.me/g/aydyqa673';

  // Get contact info from mock data
  const contact = mockContacts[chatId as keyof typeof mockContacts] || mockContacts['2'];
  const sharedData = mockSharedMedia[chatId as keyof typeof mockSharedMedia] || mockSharedMedia['2'];

  // Check if it's a group chat
  const groupChats = {
    '1': {
      id: '1',
      name: 'Design Team',
      avatar: '',
      description: 'A collaborative space for our design team to share ideas, feedback, and coordinate on projects.',
      memberCount: 12,
      createdDate: 'Jan 2023',
      members: [
        { id: '1', name: 'Sarah Chen', avatar: '', status: 'online' as const, role: 'owner' as const },
        { id: '2', name: 'John Doe', avatar: '', status: 'online' as const, role: 'admin' as const },
        { id: '3', name: 'Alice Johnson', avatar: '', status: 'away' as const, role: 'member' as const },
        { id: '4', name: 'Bob Smith', avatar: '', status: 'offline' as const, role: 'member' as const },
        { id: '5', name: 'Emma Wilson', avatar: '', status: 'online' as const, role: 'member' as const },
        { id: '6', name: 'Florencio Dorrance', avatar: '', status: 'online' as const, role: 'admin' as const },
        { id: '7', name: 'Michael Zhang', avatar: '', status: 'online' as const, role: 'member' as const },
        { id: '8', name: 'Lisa Anderson', avatar: '', status: 'away' as const, role: 'member' as const },
        { id: '9', name: 'David Kim', avatar: '', status: 'offline' as const, role: 'member' as const },
        { id: '10', name: 'Sophie Martinez', avatar: '', status: 'online' as const, role: 'member' as const },
        { id: '11', name: 'James Wilson', avatar: '', status: 'online' as const, role: 'member' as const },
        { id: '12', name: 'Emily Brown', avatar: '', status: 'away' as const, role: 'member' as const },
      ]
    },
    '3': {
      id: '3',
      name: 'Marketing Squad',
      avatar: '',
      description: 'Marketing team coordination and campaign planning hub.',
      memberCount: 8,
      createdDate: 'March 2023',
      members: [
        { id: '1', name: 'Mike Ross', avatar: '', status: 'online' as const, role: 'owner' as const },
        { id: '2', name: 'Rachel Zane', avatar: '', status: 'online' as const, role: 'admin' as const },
        { id: '3', name: 'Harvey Specter', avatar: '', status: 'away' as const, role: 'member' as const },
        { id: '4', name: 'Jessica Pearson', avatar: '', status: 'online' as const, role: 'admin' as const },
        { id: '5', name: 'Louis Litt', avatar: '', status: 'offline' as const, role: 'member' as const },
        { id: '6', name: 'Donna Paulsen', avatar: '', status: 'online' as const, role: 'member' as const },
        { id: '7', name: 'Katrina Bennett', avatar: '', status: 'away' as const, role: 'member' as const },
        { id: '8', name: 'Samantha Wheeler', avatar: '', status: 'online' as const, role: 'member' as const },
      ]
    },
  };

  const isGroupChat = chatId === '1' || chatId === '3';
  const groupInfo = groupChats[chatId as keyof typeof groupChats];

  const getRoleIcon = (role?: string) => {
    if (role === 'owner') return '👑';
    if (role === 'admin') return '🛡️';
    return null;
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  const togglePin = () => {
    setIsPinned(!isPinned);
  };

  const copyToClipboard = async (text: string) => {
    try {
      // Try modern clipboard API first
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        toast.success('Đã sao chép link!');
      } else {
        // Fallback for older browsers or non-secure contexts
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        textArea.style.top = '-999999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        
        try {
          const successful = document.execCommand('copy');
          if (successful) {
            toast.success('Đã sao chép link!');
          } else {
            toast.error('Không thể sao chép link');
          }
        } catch (err) {
          toast.error('Không thể sao chép link');
        } finally {
          document.body.removeChild(textArea);
        }
      }
    } catch (err) {
      // Final fallback: show the link in a toast for manual copy
      toast.info(`Link: ${text}`, {
        duration: 5000,
      });
    }
  };

  return (
    <div className="h-full flex flex-col bg-white dark:bg-gray-900 border-l dark:border-gray-700">
      {/* Header - Fixed */}
      <div className="shrink-0 p-4 md:p-6 border-b dark:border-gray-700">
        <h2 className="text-center dark:text-white">{t("chatInfo", "chatInfo")}</h2>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-gray-700 scrollbar-track-transparent">
        <div className="p-4 md:p-6">
          {isGroupChat && groupInfo ? (
            /* Group Info Section */
            <>
              <div className="flex flex-col items-center mb-6">
                <Avatar className="w-20 h-20 mb-3">
                  <AvatarImage src={groupInfo.avatar} />
                  <AvatarFallback className="text-xl">{groupInfo.name[0]}</AvatarFallback>
                </Avatar>
                
                <h3 className="dark:text-white mb-1">{groupInfo.name}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1 flex items-center gap-1">
                  <Users className="w-4 h-4" />
                  {groupInfo.memberCount} members
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-500 text-center px-4">
                  {groupInfo.description}
                </p>

                {/* Action Buttons */}
                <div className="flex gap-6 mt-5">
                  <button 
                    onClick={toggleMute}
                    className="flex flex-col items-center gap-2 hover:opacity-80 transition-opacity"
                  >
                    <div className={`w-12 h-12 rounded-full ${isMuted ? 'bg-blue-500' : 'bg-gray-100 dark:bg-gray-800'} flex items-center justify-center`}>
                      {isMuted ? (
                        <BellOff className="w-5 h-5 text-white" />
                      ) : (
                        <Bell className="w-5 h-5 dark:text-gray-400" />
                      )}
                    </div>
                    <span className="text-xs text-center dark:text-gray-400 max-w-[70px] leading-tight">
                      {t("muteNotifications", "muteNotifications")}
                    </span>
                  </button>

                  <button 
                    onClick={togglePin}
                    className="flex flex-col items-center gap-2 hover:opacity-80 transition-opacity"
                  >
                    <div className={`w-12 h-12 rounded-full ${isPinned ? 'bg-blue-500' : 'bg-gray-100 dark:bg-gray-800'} flex items-center justify-center`}>
                      <Pin className={`w-5 h-5 ${isPinned ? 'text-white' : 'dark:text-gray-400'}`} />
                    </div>
                    <span className="text-xs text-center dark:text-gray-400 max-w-[70px] leading-tight">
                      {isPinned ? t("unpinChat", "unpinChat") : 'Ghim'}
                    </span>
                  </button>

                  <button className="flex flex-col items-center gap-2 hover:opacity-80 transition-opacity">
                    <div className="w-12 h-12 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                      <UserPlus className="w-5 h-5 dark:text-gray-400" />
                    </div>
                    <span className="text-xs text-center dark:text-gray-400 max-w-[70px] leading-tight">
                      {t("addMember", "addMember") || 'Add Member'}
                    </span>
                  </button>
                </div>
              </div>

              {/* Group Members */}
              <div className="mb-4 bg-gray-50 dark:bg-gray-800 rounded-lg p-3">
                <button
                  onClick={() => setShowMembers(!showMembers)}
                  className="w-full flex items-center justify-between mb-3"
                >
                  <h3 className="text-sm font-medium dark:text-white">Thành viên nhóm</h3>
                  {showMembers ? (
                    <ChevronUp className="w-5 h-5 dark:text-gray-400" />
                  ) : (
                    <ChevronDown className="w-5 h-5 dark:text-gray-400" />
                  )}
                </button>

                {showMembers && (
                  <>
                    <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 mb-3 ml-1">
                      <Users className="w-4 h-4" />
                      <span>{groupInfo.members.length} thành viên</span>
                    </div>

                    <div className="space-y-1 max-h-[250px] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-gray-700">
                      {groupInfo.members.map((member) => (
                        <div
                          key={member.id}
                          className="flex items-center gap-3 p-2 rounded-lg hover:bg-white dark:hover:bg-gray-700 transition-colors group"
                        >
                          <div className="relative shrink-0">
                            <Avatar className="w-10 h-10">
                              <AvatarImage src={member.avatar} />
                              <AvatarFallback className="text-sm">{member.name[0]}</AvatarFallback>
                            </Avatar>
                            <div className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-gray-50 dark:border-gray-800 ${
                              member.status === 'online' ? 'bg-green-500' :
                              member.status === 'away' ? 'bg-yellow-500' :
                              'bg-gray-400'
                            }`} />
                          </div>
                          
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <p className="text-sm font-medium dark:text-white truncate">{member.name}</p>
                              {member.role === 'owner' && (
                                <Crown className="w-3.5 h-3.5 text-yellow-500 shrink-0" />
                              )}
                              {member.role === 'admin' && (
                                <Shield className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                              )}
                            </div>
                            <p className="text-xs text-gray-500 dark:text-gray-400">
                              {member.role === 'owner' ? 'Chủ nhóm' : member.role === 'admin' ? 'Quản trị viên' : 'Thành viên'}
                            </p>
                          </div>

                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button 
                                size="icon" 
                                variant="ghost" 
                                className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
                              >
                                <Settings className="w-4 h-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="dark:bg-gray-800 dark:border-gray-700">
                              <DropdownMenuItem className="dark:hover:bg-gray-700">
                                <Mail className="w-4 h-4 mr-2" />
                                Nhắn tin
                              </DropdownMenuItem>
                              <DropdownMenuItem className="dark:hover:bg-gray-700">
                                <Info className="w-4 h-4 mr-2" />
                                Xem hồ sơ
                              </DropdownMenuItem>
                              {member.role === 'member' && (
                                <>
                                  <DropdownMenuSeparator className="dark:bg-gray-700" />
                                  <DropdownMenuItem className="dark:hover:bg-gray-700">
                                    <Shield className="w-4 h-4 mr-2" />
                                    Đặt làm quản trị viên
                                  </DropdownMenuItem>
                                </>
                              )}
                              {member.role === 'admin' && (
                                <>
                                  <DropdownMenuSeparator className="dark:bg-gray-700" />
                                  <DropdownMenuItem className="dark:hover:bg-gray-700">
                                    <UserMinus className="w-4 h-4 mr-2" />
                                    Gỡ quản trị viên
                                  </DropdownMenuItem>
                                </>
                              )}
                              {member.role !== 'owner' && (
                                <>
                                  <DropdownMenuSeparator className="dark:bg-gray-700" />
                                  <DropdownMenuItem className="text-red-600 dark:hover:bg-gray-700">
                                    <Trash2 className="w-4 h-4 mr-2" />
                                    Xóa khỏi nhóm
                                  </DropdownMenuItem>
                                </>
                              )}
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>

              {/* Group Invite Link */}
              <div className="mb-4 bg-gray-50 dark:bg-gray-800 rounded-lg p-3">
                <div className="flex items-start gap-3">
                  <LinkIcon className="w-5 h-5 dark:text-gray-400 mt-0.5 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium dark:text-white mb-1">Link tham gia nhóm</p>
                    <p className="text-sm text-blue-500 truncate mb-2">{groupInviteLink}</p>
                  </div>
                  <div className="flex gap-1 shrink-0">
                    <Button
                      size="icon"
                      variant="ghost"
                      className="h-8 w-8"
                      onClick={() => {
                        copyToClipboard(groupInviteLink);
                      }}
                    >
                      <Copy className="w-4 h-4" />
                    </Button>
                    <Button
                      size="icon"
                      variant="ghost"
                      className="h-8 w-8"
                      onClick={() => {
                        toast.success('Đã chia sẻ link!');
                      }}
                    >
                      <Share2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>

              {/* Group Settings */}
              <div className="mb-4 bg-gray-50 dark:bg-gray-800 rounded-lg p-3">
                <button
                  onClick={() => setShowGroupSettings(!showGroupSettings)}
                  className="w-full flex items-center justify-between mb-3"
                >
                  <div className="flex items-center gap-2">
                    <Settings className="w-4 h-4 dark:text-gray-400" />
                    <h3 className="text-sm font-medium dark:text-white">Quản lý nhóm</h3>
                  </div>
                  {showGroupSettings ? (
                    <ChevronUp className="w-5 h-5 dark:text-gray-400" />
                  ) : (
                    <ChevronDown className="w-5 h-5 dark:text-gray-400" />
                  )}
                </button>

                {showGroupSettings && (
                  <div className="space-y-1">
                    <button className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-white dark:hover:bg-gray-700 transition-colors">
                      <Pencil className="w-4 h-4 dark:text-gray-400" />
                      <span className="text-sm dark:text-white">Chỉnh sửa thông tin nhóm</span>
                    </button>
                    <button className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-white dark:hover:bg-gray-700 transition-colors">
                      <UserPlus className="w-4 h-4 dark:text-gray-400" />
                      <span className="text-sm dark:text-white">Thêm thành viên</span>
                    </button>
                    <button className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-white dark:hover:bg-gray-700 transition-colors">
                      <Settings className="w-4 h-4 dark:text-gray-400" />
                      <span className="text-sm dark:text-white">Cài đặt nhóm</span>
                    </button>
                    <button className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-white dark:hover:bg-gray-700 transition-colors">
                      <Shield className="w-4 h-4 dark:text-gray-400" />
                      <span className="text-sm dark:text-white">Quản lý quản trị viên</span>
                    </button>
                    <button className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors text-red-600">
                      <LogOut className="w-4 h-4" />
                      <span className="text-sm">Rời khỏi nhóm</span>
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            /* User Profile Section */
            <>
              <div className="flex flex-col items-center mb-6">
                <div className="relative mb-3">
                  <Avatar className="w-20 h-20">
                    <AvatarImage src={contact.avatar} />
                    <AvatarFallback className="text-xl">
                      {contact.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div className="absolute bottom-0 right-0">
                    <UserStatus status={contact.status} size="md" />
                  </div>
                </div>
                
                <h3 className="dark:text-white mb-1">{contact.name}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">{contact.role}</p>
                <p className="text-xs text-gray-500 dark:text-gray-500">{contact.email}</p>

                {/* Action Buttons */}
                <div className="flex gap-6 mt-5">
                  <button 
                    onClick={toggleMute}
                    className="flex flex-col items-center gap-2 hover:opacity-80 transition-opacity"
                  >
                    <div className={`w-12 h-12 rounded-full ${isMuted ? 'bg-blue-500' : 'bg-gray-100 dark:bg-gray-800'} flex items-center justify-center`}>
                      {isMuted ? (
                        <BellOff className="w-5 h-5 text-white" />
                      ) : (
                        <Bell className="w-5 h-5 dark:text-gray-400" />
                      )}
                    </div>
                    <span className="text-xs text-center dark:text-gray-400 max-w-[70px] leading-tight">
                      {t("muteNotifications", "muteNotifications")}
                    </span>
                  </button>

                  <button 
                    onClick={togglePin}
                    className="flex flex-col items-center gap-2 hover:opacity-80 transition-opacity"
                  >
                    <div className={`w-12 h-12 rounded-full ${isPinned ? 'bg-blue-500' : 'bg-gray-100 dark:bg-gray-800'} flex items-center justify-center`}>
                      <Pin className={`w-5 h-5 ${isPinned ? 'text-white' : 'dark:text-gray-400'}`} />
                    </div>
                    <span className="text-xs text-center dark:text-gray-400 max-w-[70px] leading-tight">
                      {isPinned ? t("unpinChat", "unpinChat") : 'Ghim'}
                    </span>
                  </button>

                  <button className="flex flex-col items-center gap-2 hover:opacity-80 transition-opacity">
                    <div className="w-12 h-12 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                      <UserPlus className="w-5 h-5 dark:text-gray-400" />
                    </div>
                    <span className="text-xs text-center dark:text-gray-400 max-w-[70px] leading-tight">
                      {t("createGroup", "createGroup")}
                    </span>
                  </button>
                </div>
              </div>
            </>
          )}

          {/* Scheduled Messages */}
          <button className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors mb-4">
            <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
              <Clock className="w-5 h-5 dark:text-gray-400" />
            </div>
            <span className="dark:text-white flex-1 text-left">{t("scheduledMessages", "scheduledMessages")}</span>
            <Badge variant="secondary" className="bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
              3
            </Badge>
          </button>

          {/* Accordion Sections */}
          <Accordion type="multiple" defaultValue={['photos', 'files', 'links', 'security']} className="space-y-2 pb-4">
            {/* Photos/Videos */}
            <AccordionItem value="photos" className="border dark:border-gray-700 rounded-lg overflow-hidden">
              <AccordionTrigger className="px-4 py-3 hover:no-underline hover:bg-gray-50 dark:hover:bg-gray-800">
                <div className="flex items-center justify-between w-full pr-4">
                  <span className="dark:text-white">{t("photosVideos", "photosVideos")}</span>
                  <Badge variant="secondary" className="bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400">
                    {sharedData.images.length}
                  </Badge>
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-4 pb-4">
                <div className="grid grid-cols-3 gap-2 mb-3">
                  {sharedData.images.slice(0, 9).map((photo, index) => (
                    <div
                      key={index}
                      className="aspect-square rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-800 cursor-pointer hover:opacity-80 transition-opacity"
                    >
                      <img
                        src={photo}
                        alt={`Photo ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>
                {sharedData.images.length > 0 && (
                  <Button
                    variant="ghost"
                    className="w-full dark:text-blue-400 dark:hover:bg-gray-800 text-blue-600"
                  >
                    {t("viewAll", "viewAll")} ({sharedData.images.length})
                  </Button>
                )}
              </AccordionContent>
            </AccordionItem>

            {/* Files */}
            <AccordionItem value="files" className="border dark:border-gray-700 rounded-lg overflow-hidden">
              <AccordionTrigger className="px-4 py-3 hover:no-underline hover:bg-gray-50 dark:hover:bg-gray-800">
                <div className="flex items-center justify-between w-full pr-4">
                  <span className="dark:text-white">File</span>
                  <Badge variant="secondary" className="bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400">
                    {sharedData.files.length}
                  </Badge>
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-4 pb-4">
                <div className="space-y-2 mb-3">
                  {sharedData.files.map((file) => (
                    <div
                      key={file.id}
                      className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors cursor-pointer"
                    >
                      <div className={`w-10 h-10 rounded ${file.color} flex items-center justify-center shrink-0`}>
                        <FileText className="w-5 h-5 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm truncate dark:text-white">{file.name}</p>
                        <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                          <span>{file.size}</span>
                          <span>•</span>
                          <span>{file.type.toUpperCase()}</span>
                        </div>
                      </div>
                      <span className="text-xs text-gray-500 dark:text-gray-400 shrink-0">
                        {file.date}
                      </span>
                    </div>
                  ))}
                </div>
                {sharedData.files.length > 0 && (
                  <Button
                    variant="ghost"
                    className="w-full dark:text-blue-400 dark:hover:bg-gray-800 text-blue-600"
                  >
                    {t("viewAll", "viewAll")} ({sharedData.files.length})
                  </Button>
                )}
              </AccordionContent>
            </AccordionItem>

            {/* Links */}
            <AccordionItem value="links" className="border dark:border-gray-700 rounded-lg overflow-hidden">
              <AccordionTrigger className="px-4 py-3 hover:no-underline hover:bg-gray-50 dark:hover:bg-gray-800">
                <div className="flex items-center justify-between w-full pr-4">
                  <span className="dark:text-white">{t("links", "links")}</span>
                  <Badge variant="secondary" className="bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400">
                    {sharedData.links.length}
                  </Badge>
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-4 pb-4">
                <div className="space-y-2 mb-3">
                  {sharedData.links.map((link) => (
                    <div
                      key={link.id}
                      className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors cursor-pointer"
                    >
                      <div className="w-10 h-10 rounded bg-gray-100 dark:bg-gray-700 flex items-center justify-center shrink-0 text-xl">
                        {link.favicon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm truncate dark:text-white">{link.title}</p>
                        <p className="text-xs text-blue-500 truncate">{link.url}</p>
                      </div>
                      <span className="text-xs text-gray-500 dark:text-gray-400 shrink-0">
                        {link.date}
                      </span>
                    </div>
                  ))}
                </div>
                {sharedData.links.length > 0 && (
                  <Button
                    variant="ghost"
                    className="w-full dark:text-blue-400 dark:hover:bg-gray-800 text-blue-600"
                  >
                    {t("viewAll", "viewAll")} ({sharedData.links.length})
                  </Button>
                )}
              </AccordionContent>
            </AccordionItem>

            {/* Security Settings */}
            <AccordionItem value="security" className="border dark:border-gray-700 rounded-lg overflow-hidden">
              <AccordionTrigger className="px-4 py-3 hover:no-underline hover:bg-gray-50 dark:hover:bg-gray-800">
                <span className="dark:text-white">{t("securitySettings", "securitySettings")}</span>
              </AccordionTrigger>
              <AccordionContent className="px-4 pb-4">
                <div className="space-y-3">
                  {/* Auto-delete Messages */}
                  <button className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                    <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5 dark:text-gray-400" />
                    </div>
                    <div className="flex-1 text-left">
                      <p className="text-sm dark:text-white">{t("autoDeleteMessages", "autoDeleteMessages")}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{t("never", "never")}</p>
                    </div>
                    <Info className="w-4 h-4 text-gray-400 shrink-0" />
                  </button>

                  {/* Hide Chat */}
                  <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                    <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center shrink-0">
                      <svg className="w-5 h-5 dark:text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                      </svg>
                    </div>
                    <div className="flex-1 text-left">
                      <p className="text-sm dark:text-white">{t("hideChat", "hideChat")}</p>
                    </div>
                    <Switch
                      checked={hideChat}
                      onCheckedChange={setHideChat}
                    />
                  </div>

                  {/* Report */}
                  <button className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                    <div className="w-10 h-10 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center shrink-0">
                      <AlertTriangle className="w-5 h-5 text-orange-500" />
                    </div>
                    <div className="flex-1 text-left">
                      <p className="text-sm text-orange-600 dark:text-orange-400">{t("report", "report")}</p>
                    </div>
                  </button>

                  {/* Delete Chat History */}
                  <button className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">
                    <div className="w-10 h-10 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center shrink-0">
                      <Trash2 className="w-5 h-5 text-red-500" />
                    </div>
                    <div className="flex-1 text-left">
                      <p className="text-sm text-red-600 dark:text-red-400">{t("deleteChatHistory", "deleteChatHistory")}</p>
                    </div>
                  </button>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>
    </div>
  );
}