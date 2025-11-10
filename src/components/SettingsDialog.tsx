import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { Button } from './ui/button';
import { Switch } from './ui/switch';
import { Label } from './ui/label';
import { Separator } from './ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import {
  User,
  Bell,
  Lock,
  Palette,
  LogOut,
  Moon,
  Sun,
  Shield,
  Download,
  Trash2,
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { useTheme } from '../lib/contexts/ThemeContext';
import { useTranslation } from 'react-i18next';

interface SettingsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function SettingsDialog({ open, onOpenChange }: SettingsDialogProps) {
  const [notifications, setNotifications] = useState(true);
  const [sounds, setSounds] = useState(true);
  const [readReceipts, setReadReceipts] = useState(true);
  const [onlineStatus, setOnlineStatus] = useState(true);
  
  const { theme, setTheme } = useTheme();
  const { t, i18n } = useTranslation("auth");

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[85vh] overflow-y-auto p-0">
        <DialogHeader className="p-6 pb-4">
          <DialogTitle className="text-2xl">{t("settings", "settings")}</DialogTitle>
          <DialogDescription>
            Manage your account settings and preferences
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="account" className="w-full">
          <div className="px-6">
            <TabsList className="w-full justify-start overflow-x-auto flex-nowrap">
              <TabsTrigger value="account" className="gap-2">
                <User className="w-4 h-4" />
                <span className="hidden sm:inline">Account</span>
              </TabsTrigger>
              <TabsTrigger value="notifications" className="gap-2">
                <Bell className="w-4 h-4" />
                <span className="hidden sm:inline">Notifications</span>
              </TabsTrigger>
              <TabsTrigger value="privacy" className="gap-2">
                <Lock className="w-4 h-4" />
                <span className="hidden sm:inline">Privacy</span>
              </TabsTrigger>
              <TabsTrigger value="appearance" className="gap-2">
                <Palette className="w-4 h-4" />
                <span className="hidden sm:inline">Appearance</span>
              </TabsTrigger>
            </TabsList>
          </div>

          {/* Account Tab */}
          <TabsContent value="account" className="px-6 pb-6 space-y-6 mt-6">
            <div className="space-y-4">
              <h3 className="font-medium">Profile Information</h3>
              <div className="flex items-center gap-4">
                <Avatar className="w-20 h-20">
                  <AvatarImage src="" />
                  <AvatarFallback className="text-xl">NV</AvatarFallback>
                </Avatar>
                <div className="space-y-2">
                  <Button variant="outline" size="sm">
                    Change Photo
                  </Button>
                  <p className="text-xs text-gray-500">
                    JPG, PNG or GIF. Max 2MB
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <Label>Full Name</Label>
                  <input
                    type="text"
                    className="w-full mt-1.5 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    defaultValue="Nguyễn Văn An"
                  />
                </div>
                <div>
                  <Label>Email</Label>
                  <input
                    type="email"
                    className="w-full mt-1.5 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    defaultValue="nguyen.van.an@example.com"
                  />
                </div>
                <div>
                  <Label>Bio</Label>
                  <textarea
                    className="w-full mt-1.5 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                    rows={3}
                    defaultValue="Product Designer | Coffee Enthusiast"
                  />
                </div>
              </div>
            </div>

            <Separator />

            <div className="space-y-3">
              <h3 className="font-medium">Account Actions</h3>
              <div className="space-y-2">
                <Button variant="outline" className="w-full justify-start gap-2">
                  <Download className="w-4 h-4" />
                  Download My Data
                </Button>
                <Button variant="outline" className="w-full justify-start gap-2 text-red-600 hover:text-red-700">
                  <Trash2 className="w-4 h-4" />
                  Delete Account
                </Button>
                <Button variant="outline" className="w-full justify-start gap-2">
                  <LogOut className="w-4 h-4" />
                  Sign Out
                </Button>
              </div>
            </div>
          </TabsContent>

          {/* Notifications Tab */}
          <TabsContent value="notifications" className="px-6 pb-6 space-y-6 mt-6">
            <div className="space-y-4">
              <h3 className="font-medium">Notification Preferences</h3>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Push Notifications</Label>
                    <p className="text-sm text-gray-500">
                      Receive push notifications for new messages
                    </p>
                  </div>
                  <Switch checked={notifications} onCheckedChange={setNotifications} />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Sound Effects</Label>
                    <p className="text-sm text-gray-500">
                      Play sounds for messages and notifications
                    </p>
                  </div>
                  <Switch checked={sounds} onCheckedChange={setSounds} />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Email Notifications</Label>
                    <p className="text-sm text-gray-500">
                      Receive email summaries of your messages
                    </p>
                  </div>
                  <Switch />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Desktop Notifications</Label>
                    <p className="text-sm text-gray-500">
                      Show desktop notifications when app is in background
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </div>
            </div>

            <Separator />

            <div className="space-y-3">
              <h3 className="font-medium">Notification Schedule</h3>
              <p className="text-sm text-gray-500">
                Set quiet hours when you don't want to receive notifications
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>From</Label>
                  <input
                    type="time"
                    className="w-full mt-1.5 px-3 py-2 border rounded-lg"
                    defaultValue="22:00"
                  />
                </div>
                <div>
                  <Label>To</Label>
                  <input
                    type="time"
                    className="w-full mt-1.5 px-3 py-2 border rounded-lg"
                    defaultValue="08:00"
                  />
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Privacy Tab */}
          <TabsContent value="privacy" className="px-6 pb-6 space-y-6 mt-6">
            <div className="space-y-4">
              <h3 className="font-medium">Privacy Settings</h3>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Online Status</Label>
                    <p className="text-sm text-gray-500">
                      Let others see when you're online
                    </p>
                  </div>
                  <Switch checked={onlineStatus} onCheckedChange={setOnlineStatus} />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Read Receipts</Label>
                    <p className="text-sm text-gray-500">
                      Let others know when you've read their messages
                    </p>
                  </div>
                  <Switch checked={readReceipts} onCheckedChange={setReadReceipts} />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Profile Photo</Label>
                    <p className="text-sm text-gray-500">
                      Who can see your profile photo
                    </p>
                  </div>
                  <select className="px-3 py-1.5 border rounded-lg text-sm">
                    <option>Everyone</option>
                    <option>Contacts Only</option>
                    <option>Nobody</option>
                  </select>
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Last Seen</Label>
                    <p className="text-sm text-gray-500">
                      Who can see when you were last online
                    </p>
                  </div>
                  <select className="px-3 py-1.5 border rounded-lg text-sm">
                    <option>Everyone</option>
                    <option>Contacts Only</option>
                    <option>Nobody</option>
                  </select>
                </div>
              </div>
            </div>

            <Separator />

            <div className="space-y-3">
              <h3 className="font-medium">Blocked Users</h3>
              <p className="text-sm text-gray-500">
                You haven't blocked anyone yet
              </p>
              <Button variant="outline" className="w-full">
                Manage Blocked Users
              </Button>
            </div>

            <Separator />

            <div className="space-y-3">
              <h3 className="font-medium">Data & Storage</h3>
              <div className="space-y-2">
                <Button variant="outline" className="w-full justify-start gap-2">
                  <Shield className="w-4 h-4" />
                  Two-Factor Authentication
                </Button>
                <Button variant="outline" className="w-full justify-start gap-2">
                  <Download className="w-4 h-4" />
                  Export Chat History
                </Button>
              </div>
            </div>
          </TabsContent>

          {/* Appearance Tab */}
          <TabsContent value="appearance" className="px-6 pb-6 space-y-6 mt-6">
            <div className="space-y-4">
              <h3 className="font-medium">{t("theme", "theme")}</h3>
              <div className="grid grid-cols-2 gap-4">
                <button 
                  onClick={() => setTheme('light')}
                  className={`flex flex-col items-center gap-2 p-4 border-2 rounded-lg transition-all ${
                    theme === 'light' 
                      ? 'border-blue-500 bg-blue-50 dark:bg-blue-950' 
                      : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                  }`}
                >
                  <Sun className="w-6 h-6" />
                  <span className="text-sm">{t("light", "light")}</span>
                </button>
                <button 
                  onClick={() => setTheme('dark')}
                  className={`flex flex-col items-center gap-2 p-4 border-2 rounded-lg transition-all ${
                    theme === 'dark' 
                      ? 'border-blue-500 bg-blue-50 dark:bg-blue-950' 
                      : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                  }`}
                >
                  <Moon className="w-6 h-6" />
                  <span className="text-sm">{t("dark", "dark")}</span>
                </button>
              </div>
            </div>

            <Separator />

            <div className="space-y-3">
              <h3 className="font-medium">{t("languageSettings", "Language Settings")}</h3>
              <div>
                <Label>{t("language", "Language")}</Label>
                <select 
                  className="w-full mt-1.5 px-3 py-2 border rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white" 
                  value={i18n.language}
                  onChange={(e) => i18n.changeLanguage(e.target.value)}
                >
                  <option value="en">{t("english", "English")}</option>
                  <option value="zh-CN">{t("chinese", "Chinese")}</option>
                  <option value="zh-TW">{t("taiwanese", "Taiwanese")}</option>
                </select>
              </div>
              <div>
                <Label>Time Format</Label>
                <select className="w-full mt-1.5 px-3 py-2 border rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white" defaultValue="12-hour (2:30 PM)">
                  <option>12-hour (2:30 PM)</option>
                  <option>24-hour (14:30)</option>
                </select>
              </div>
            </div>
          </TabsContent>
        </Tabs>

        <div className="sticky bottom-0 bg-white dark:bg-gray-900 border-t dark:border-gray-700 p-4 flex justify-end gap-2">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            {t("cancel", "cancel")}
          </Button>
          <Button onClick={() => onOpenChange(false)}>
            {t("save", "save")}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}