import { createContext, useContext, useState, ReactNode } from 'react';

interface ChatContextType {
  showSidebar: boolean;
  setShowSidebar: (show: boolean) => void;
  showDirectory: boolean;
  setShowDirectory: (show: boolean) => void;
  activeChatId: string;
  setActiveChatId: (id: string) => void;
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

export function ChatProvider({ children }: { children: ReactNode }) {
  const [showSidebar, setShowSidebar] = useState(true);
  const [showDirectory, setShowDirectory] = useState(false);
  const [activeChatId, setActiveChatId] = useState('2');

  return (
    <ChatContext.Provider value={{
      showSidebar,
      setShowSidebar,
      showDirectory,
      setShowDirectory,
      activeChatId,
      setActiveChatId,
    }}>
      {children}
    </ChatContext.Provider>
  );
}

export function useChat() {
  const context = useContext(ChatContext);
  if (context === undefined) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
}