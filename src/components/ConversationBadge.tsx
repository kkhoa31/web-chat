import { Badge } from '~/components/ui/badge';

interface ConversationBadgeProps {
  type: 'question' | 'bug' | 'request' | 'help-wanted' | 'hacktoberfest' | 'follow-up';
}

export function ConversationBadge({ type }: ConversationBadgeProps) {
  const badgeConfig = {
    'question': { label: 'Question', className: 'bg-amber-100 text-amber-700 hover:bg-amber-100 dark:bg-amber-900/30 dark:text-amber-400' },
    'bug': { label: 'Bug', className: 'bg-red-100 text-red-700 hover:bg-red-100 dark:bg-red-900/30 dark:text-red-400' },
    'request': { label: 'Request', className: 'bg-green-100 text-green-700 hover:bg-green-100 dark:bg-green-900/30 dark:text-green-400' },
    'help-wanted': { label: 'Help wanted', className: 'bg-emerald-100 text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-900/30 dark:text-emerald-400' },
    'hacktoberfest': { label: 'Hacktoberfest', className: 'bg-pink-100 text-pink-700 hover:bg-pink-100 dark:bg-pink-900/30 dark:text-pink-400' },
    'follow-up': { label: 'Follow up', className: 'bg-gray-100 text-gray-700 hover:bg-gray-100 dark:bg-gray-700 dark:text-gray-300' },
  };

  const config = badgeConfig[type];

  return (
    <Badge variant="secondary" className={`text-xs px-2 py-0.5 ${config.className}`}>
      {config.label}
    </Badge>
  );
}
