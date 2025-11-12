import React from 'react';
import { ChatArea } from '../../../components/ChatArea';
import { useChat } from '../../../lib/contexts/ChatContext';

export default function Chat() {
  const {
    showSidebar,
    setShowSidebar,
    showDirectory,
    setShowDirectory,
    activeChatId
  } = useChat();

  return (
    <ChatArea
      chatId={activeChatId}
      onInfoToggle={() => setShowDirectory(!showDirectory)}
      showInfo={showDirectory}
      onSidebarToggle={() => setShowSidebar(!showSidebar)}
      showSidebar={showSidebar}
    />
  );
}