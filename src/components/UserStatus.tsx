import React from 'react';

interface UserStatusProps {
  status: 'online' | 'offline' | 'away' | 'busy';
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

export function UserStatus({ status, size = 'md', showLabel = false }: UserStatusProps) {
  const sizeClasses = {
    sm: 'w-2 h-2',
    md: 'w-3 h-3',
    lg: 'w-4 h-4'
  };

  const statusColors = {
    online: 'bg-green-500',
    offline: 'bg-gray-400',
    away: 'bg-yellow-500',
    busy: 'bg-red-500'
  };

  const statusLabels = {
    online: 'Trực tuyến',
    offline: 'Ngoại tuyến',
    away: 'Vắng mặt',
    busy: 'Bận'
  };

  return (
    <div className="flex items-center gap-2">
      <div className={`${sizeClasses[size]} ${statusColors[status]} rounded-full border-2 border-white`} />
      {showLabel && <span className="text-sm text-gray-600">{statusLabels[status]}</span>}
    </div>
  );
}
