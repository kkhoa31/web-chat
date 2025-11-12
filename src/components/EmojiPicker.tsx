import React, { useState } from 'react';
import { Search, Smile, Heart, Coffee, Flag, Clock, X } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { ScrollArea } from './ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

interface EmojiPickerProps {
  onSelect: (emoji: string) => void;
  onClose: () => void;
}

const EMOJI_CATEGORIES = {
  recent: ['😊', '😂', '❤️', '👍', '🎉', '🔥', '✨', '💯'],
  smileys: [
    '😀', '😃', '😄', '😁', '😆', '😅', '🤣', '😂', '🙂', '🙃', '😉', '😊',
    '😇', '🥰', '😍', '🤩', '😘', '😗', '😚', '😙', '😋', '😛', '😜', '🤪',
    '😝', '🤗', '🤭', '🤫', '🤔', '🤐', '🤨', '😐', '😑', '😶', '😏', '😒',
    '🙄', '😬', '🤥', '😌', '😔', '😪', '🤤', '😴', '😷', '🤒', '🤕', '🤢',
  ],
  gestures: [
    '👋', '🤚', '🖐', '✋', '🖖', '👌', '🤌', '🤏', '✌️', '🤞', '🤟', '🤘',
    '🤙', '👈', '👉', '👆', '🖕', '👇', '☝️', '👍', '👎', '✊', '👊', '🤛',
    '🤜', '👏', '🙌', '👐', '🤲', '🤝', '🙏', '💪', '🦾', '🦿', '🦵', '🦶',
  ],
  hearts: [
    '❤️', '🧡', '💛', '💚', '💙', '💜', '🖤', '🤍', '🤎', '💔', '❣️', '💕',
    '💞', '💓', '💗', '💖', '💘', '💝', '💟', '💌', '💋', '💄', '👄', '🫀',
  ],
  objects: [
    '☕', '🍵', '🥤', '🍶', '🍺', '🍻', '🥂', '🍷', '🥃', '🍸', '🍹', '🍾',
    '🧃', '🧉', '🧊', '🍴', '🍽', '🥄', '🔪', '🏺', '🎁', '🎀', '🎊', '🎉',
    '🎈', '🎏', '🎐', '🎌', '🏮', '📱', '💻', '⌨️', '🖥', '🖨', '🖱', '🖲',
  ],
  symbols: [
    '⭐', '✨', '💫', '💥', '💢', '💦', '💨', '🔥', '💯', '✅', '❌', '❎',
    '⚠️', '🚫', '⛔', '📛', '🚷', '🚳', '🔞', '☢️', '☣️', '⬆️', '↗️', '➡️',
    '↘️', '⬇️', '↙️', '⬅️', '↖️', '↕️', '↔️', '↩️', '↪️', '⤴️', '⤵️', '🔃',
  ],
  flags: [
    '🏳️', '🏴', '🏁', '🚩', '🏳️‍🌈', '🇦🇨', '🇦🇩', '🇦🇪', '🇦🇫', '🇦🇬', '🇦🇮', '🇦🇱',
    '🇦🇲', '🇦🇴', '🇦🇶', '🇦🇷', '🇦🇸', '🇦🇹', '🇦🇺', '🇦🇼', '🇦🇽', '🇦🇿', '🇧🇦', '🇧🇧',
    '🇨🇳', '🇺🇸', '🇬🇧', '🇯🇵', '🇰🇷', '🇻🇳', '🇹🇭', '🇸🇬', '🇫🇷', '🇩🇪', '🇮🇹', '🇪🇸',
  ],
};

const STICKER_PACKS = [
  { id: 'pack1', name: 'Cute', stickers: ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼', '🐨', '🐯', '🦁', '🐮'] },
  { id: 'pack2', name: 'Nature', stickers: ['🌸', '🌺', '🌻', '🌹', '🌷', '🌲', '🌳', '🌴', '🌵', '🌾', '🍀', '🍁'] },
  { id: 'pack3', name: 'Food', stickers: ['🍕', '🍔', '🍟', '🌭', '🍿', '🥓', '🥚', '🧀', '🥗', '🍝', '🍜', '🍲'] },
  { id: 'pack4', name: 'Activity', stickers: ['⚽', '🏀', '🏈', '⚾', '🥎', '🎾', '🏐', '🏉', '🥏', '🎱', '🏓', '🏸'] },
];

export function EmojiPicker({ onSelect, onClose }: EmojiPickerProps) {
  const [search, setSearch] = useState('');
  const [selectedTab, setSelectedTab] = useState('recent');

  const filteredEmojis = React.useMemo(() => {
    if (!search) return EMOJI_CATEGORIES[selectedTab as keyof typeof EMOJI_CATEGORIES] || EMOJI_CATEGORIES.recent;
    
    // Simple search - in real app, would use emoji names
    return Object.values(EMOJI_CATEGORIES).flat();
  }, [search, selectedTab]);

  return (
    <div className="w-80 bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
      {/* Header */}
      <div className="p-3 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
        <h3 className="font-medium dark:text-white">Emoji & Stickers</h3>
        <Button variant="ghost" size="icon" className="h-6 w-6" onClick={onClose}>
          <X className="w-4 h-4" />
        </Button>
      </div>

      {/* Search */}
      <div className="p-3 border-b border-gray-200 dark:border-gray-700">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search emoji..."
            className="pl-9 h-9"
          />
        </div>
      </div>

      {/* Tabs */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
        <TabsList className="w-full grid grid-cols-5 h-12 border-b border-gray-200 dark:border-gray-700 rounded-none bg-gray-50 dark:bg-gray-900">
          <TabsTrigger value="recent" className="data-[state=active]:bg-white dark:data-[state=active]:bg-gray-800">
            <Clock className="w-4 h-4" />
          </TabsTrigger>
          <TabsTrigger value="smileys" className="data-[state=active]:bg-white dark:data-[state=active]:bg-gray-800">
            <Smile className="w-4 h-4" />
          </TabsTrigger>
          <TabsTrigger value="gestures" className="data-[state=active]:bg-white dark:data-[state=active]:bg-gray-800">
            👋
          </TabsTrigger>
          <TabsTrigger value="hearts" className="data-[state=active]:bg-white dark:data-[state=active]:bg-gray-800">
            <Heart className="w-4 h-4" />
          </TabsTrigger>
          <TabsTrigger value="objects" className="data-[state=active]:bg-white dark:data-[state=active]:bg-gray-800">
            <Coffee className="w-4 h-4" />
          </TabsTrigger>
        </TabsList>

        <ScrollArea className="h-64">
          <TabsContent value="recent" className="p-3 mt-0">
            <div className="grid grid-cols-8 gap-2">
              {EMOJI_CATEGORIES.recent.map((emoji, idx) => (
                <button
                  key={idx}
                  onClick={() => onSelect(emoji)}
                  className="text-2xl hover:bg-gray-100 dark:hover:bg-gray-700 rounded p-1 transition-colors"
                >
                  {emoji}
                </button>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="smileys" className="p-3 mt-0">
            <div className="grid grid-cols-8 gap-2">
              {EMOJI_CATEGORIES.smileys.map((emoji, idx) => (
                <button
                  key={idx}
                  onClick={() => onSelect(emoji)}
                  className="text-2xl hover:bg-gray-100 dark:hover:bg-gray-700 rounded p-1 transition-colors"
                >
                  {emoji}
                </button>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="gestures" className="p-3 mt-0">
            <div className="grid grid-cols-8 gap-2">
              {EMOJI_CATEGORIES.gestures.map((emoji, idx) => (
                <button
                  key={idx}
                  onClick={() => onSelect(emoji)}
                  className="text-2xl hover:bg-gray-100 dark:hover:bg-gray-700 rounded p-1 transition-colors"
                >
                  {emoji}
                </button>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="hearts" className="p-3 mt-0">
            <div className="grid grid-cols-8 gap-2">
              {EMOJI_CATEGORIES.hearts.map((emoji, idx) => (
                <button
                  key={idx}
                  onClick={() => onSelect(emoji)}
                  className="text-2xl hover:bg-gray-100 dark:hover:bg-gray-700 rounded p-1 transition-colors"
                >
                  {emoji}
                </button>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="objects" className="p-3 mt-0">
            <div className="grid grid-cols-8 gap-2">
              {EMOJI_CATEGORIES.objects.map((emoji, idx) => (
                <button
                  key={idx}
                  onClick={() => onSelect(emoji)}
                  className="text-2xl hover:bg-gray-100 dark:hover:bg-gray-700 rounded p-1 transition-colors"
                >
                  {emoji}
                </button>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="symbols" className="p-3 mt-0">
            <div className="grid grid-cols-8 gap-2">
              {EMOJI_CATEGORIES.symbols.map((emoji, idx) => (
                <button
                  key={idx}
                  onClick={() => onSelect(emoji)}
                  className="text-2xl hover:bg-gray-100 dark:hover:bg-gray-700 rounded p-1 transition-colors"
                >
                  {emoji}
                </button>
              ))}
            </div>
          </TabsContent>
        </ScrollArea>

        {/* Stickers Section */}
        <div className="border-t border-gray-200 dark:border-gray-700 p-3">
          <h4 className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-2">STICKER PACKS</h4>
          <ScrollArea className="h-24">
            {STICKER_PACKS.map((pack) => (
              <div key={pack.id} className="mb-3">
                <p className="text-xs font-medium mb-1 dark:text-white">{pack.name}</p>
                <div className="flex gap-2 flex-wrap">
                  {pack.stickers.map((sticker, idx) => (
                    <button
                      key={idx}
                      onClick={() => onSelect(sticker)}
                      className="text-3xl hover:bg-gray-100 dark:hover:bg-gray-700 rounded p-1 transition-colors"
                    >
                      {sticker}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </ScrollArea>
        </div>
      </Tabs>
    </div>
  );
}
