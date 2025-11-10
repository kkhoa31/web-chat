import React, { useState, useEffect, useRef } from 'react';
import { Command } from 'cmdk';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Check } from 'lucide-react';

interface Mention {
  id: string;
  name: string;
  avatar?: string;
  username?: string;
}

interface MentionListProps {
  search: string;
  onSelect: (mention: Mention) => void;
  groupMembers?: Mention[];
}

const mockMentions: Mention[] = [
  { id: '1', name: 'Alice Johnson', username: 'alicej', avatar: '/avatars/alice.jpg' },
  { id: '2', name: 'Bob Smith', username: 'bobsmith', avatar: '/avatars/bob.jpg' },
  { id: '3', name: 'Carol White', username: 'carolw', avatar: '/avatars/carol.jpg' },
  { id: '4', name: 'David Brown', username: 'davidb', avatar: '/avatars/david.jpg' },
  { id: '5', name: 'Emma Wilson', username: 'emmaw', avatar: '/avatars/emma.jpg' },
];

export function MentionList({ search, onSelect, groupMembers = mockMentions }: MentionListProps) {
  const [selected, setSelected] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);

  const filteredMentions = groupMembers.filter(mention =>
    mention.name.toLowerCase().includes(search.toLowerCase()) ||
    (mention.username && mention.username.toLowerCase().includes(search.toLowerCase()))
  );

  useEffect(() => {
    setSelected(0);
  }, [search]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelected(prev => Math.min(prev + 1, filteredMentions.length - 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelected(prev => Math.max(prev - 1, 0));
      } else if (e.key === 'Enter' && filteredMentions[selected]) {
        e.preventDefault();
        onSelect(filteredMentions[selected]);
      } else if (e.key === 'Escape') {
        e.preventDefault();
        // Close mention list - parent should handle this
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [filteredMentions, selected, onSelect]);

  if (filteredMentions.length === 0) {
    return (
      <div className="absolute z-50 w-64 py-2 mt-1 overflow-hidden text-sm bg-popover rounded-md shadow-lg border">
        <div className="px-3 py-2 text-muted-foreground">
          No results found
        </div>
      </div>
    );
  }

  return (
    <div
      ref={listRef}
      className="absolute z-50 w-64 py-2 mt-1 overflow-hidden text-sm bg-popover rounded-md shadow-lg border max-h-60 overflow-y-auto"
    >
      <Command shouldFilter={false}>
        <Command.List>
          {filteredMentions.map((mention, index) => (
            <Command.Item
              key={mention.id}
              value={mention.name}
              onSelect={() => onSelect(mention)}
              className={`px-3 py-2 cursor-pointer flex items-center gap-3 hover:bg-accent ${
                selected === index ? 'bg-accent' : ''
              }`}
              onMouseEnter={() => setSelected(index)}
            >
              <Avatar className="w-6 h-6">
                <AvatarImage src={mention.avatar} alt={mention.name} />
                <AvatarFallback className="text-xs">
                  {mention.name.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <div className="font-medium">{mention.name}</div>
                <div className="text-xs text-muted-foreground">@{mention.username}</div>
              </div>
              {selected === index && (
                <Check className="w-4 h-4 text-primary" />
              )}
            </Command.Item>
          ))}
        </Command.List>
      </Command>
    </div>
  );
}

// Hook to detect mention trigger
export function useMentionTrigger(
  textareaRef: React.RefObject<HTMLTextAreaElement>,
  onSelect: (mention: Mention) => void,
  groupMembers?: Mention[]
) {
  const [mentionState, setMentionState] = useState<{
    show: boolean;
    search: string;
    cursor: number;
  }>({
    show: false,
    search: '',
    cursor: 0,
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    const cursor = e.target.selectionStart;

    // Check if we're in a mention context
    const beforeCursor = value.slice(0, cursor);
    const mentionMatch = beforeCursor.match(/@(\w*)$/);

    if (mentionMatch) {
      setMentionState({
        show: true,
        search: mentionMatch[1] || '',
        cursor,
      });
    } else {
      setMentionState(prev => ({ ...prev, show: false }));
    }
  };

  const handleSelectMention = (mention: Mention) => {
    if (!textareaRef.current) return;

    const textarea = textareaRef.current;
    const value = textarea.value;
    const beforeCursor = value.slice(0, mentionState.cursor);
    const afterCursor = value.slice(mentionState.cursor);

    // Replace the @mention with the selected mention
    const mentionText = `@${mention.username}`;
    const newValue = beforeCursor.replace(/@(\w*)$/, mentionText) + afterCursor;

    textarea.value = newValue;
    textarea.focus();

    // Position cursor after the mention
    const newCursor = beforeCursor.replace(/@(\w*)$/, mentionText).length;
    textarea.setSelectionRange(newCursor, newCursor);

    setMentionState({ show: false, search: '', cursor: 0 });
    onSelect(mention);
  };

  const closeMentions = () => {
    setMentionState(prev => ({ ...prev, show: false }));
  };

  return {
    mentionState,
    handleInputChange,
    handleSelectMention,
    closeMentions,
    MentionComponent: () => {
      if (!mentionState.show) return null;

      return (
        <MentionList
          search={mentionState.search}
          onSelect={handleSelectMention}
          groupMembers={groupMembers}
        />
      );
    },
  };
}