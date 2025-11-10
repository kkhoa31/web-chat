import { useParams, useNavigate } from 'react-router-dom'
import { ChatSidebar } from '~/components/ChatSidebar'
import { ChatArea } from '~/components/ChatArea'
import { ChatInfoPanel } from '~/components/ChatInfoPanel'
import { useState } from 'react'

export default function ChatView() {
  const { chatId } = useParams()
  const navigate = useNavigate()
  const [showInfo, setShowInfo] = useState(false)

  const handleChatSelect = (selectedChatId: string) => {
    navigate(`/app/chat/${selectedChatId}`)
  }

  return (
    <div className="flex h-full">
      <ChatSidebar 
        onChatSelect={handleChatSelect}
        activeChatId={chatId}
      />
      <div className="flex flex-1 flex-col">
        {chatId ? (
          <>
            <ChatArea 
              chatId={chatId} 
              onInfoToggle={() => setShowInfo(!showInfo)}
              showInfo={showInfo}
            />
            {showInfo && (
              <ChatInfoPanel 
                chatId={chatId}
                onClose={() => setShowInfo(false)} 
              />
            )}
          </>
        ) : (
          <div className="flex h-full items-center justify-center text-gray-500 dark:text-gray-400">
            Select a chat to start messaging
          </div>
        )}
      </div>
    </div>
  )
}
