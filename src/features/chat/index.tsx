import { useParams, useNavigate } from 'react-router-dom'
import { ChatSidebar } from '~/components/ChatSidebar'
import { ChatArea } from '~/components/ChatArea'
import { ChatInfoPanel } from '~/components/ChatInfoPanel'
import { Sheet, SheetContent, SheetTrigger } from '~/components/ui/sheet'
import { Button } from '~/components/ui/button'
import { PanelLeftClose, PanelRightClose, MessageCircle, Users } from 'lucide-react'
import { useState, useEffect } from 'react'

export default function ChatView() {
  const { chatId } = useParams()
  const navigate = useNavigate()
  const [showInfo, setShowInfo] = useState(false)
  const [showSidebar, setShowSidebar] = useState(true)
  const [isMobile, setIsMobile] = useState(false)
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false)
  const [isMobileInfoOpen, setIsMobileInfoOpen] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth < 768
      setIsMobile(mobile)
      if (mobile) {
        setShowSidebar(false)
        setShowInfo(false)
      } else {
        setShowSidebar(true)
      }
    }

    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  const handleChatSelect = (selectedChatId: string) => {
    navigate(`/app/chat/${selectedChatId}`)
    if (isMobile) {
      setIsMobileSidebarOpen(false)
    }
  }

  const toggleSidebar = () => {
    if (isMobile) {
      setIsMobileSidebarOpen(true)
    } else {
      setShowSidebar(!showSidebar)
    }
  }

  const toggleInfo = () => {
    if (isMobile) {
      setIsMobileInfoOpen(true)
    } else {
      setShowInfo(!showInfo)
    }
  }

  return (
    <div className="flex h-full">
      {/* Desktop Chat Sidebar */}
      {showSidebar && !isMobile && (
        <div className="w-80 border-r dark:border-gray-700 shrink-0">
          <ChatSidebar
            onChatSelect={handleChatSelect}
            activeChatId={chatId}
          />
        </div>
      )}

      {/* Mobile Sidebar Sheet */}
      {isMobile && (
        <Sheet open={isMobileSidebarOpen} onOpenChange={setIsMobileSidebarOpen}>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="fixed top-20 left-20 z-30 bg-white dark:bg-gray-800 shadow-md"
              onClick={toggleSidebar}
            >
              <PanelLeftClose className="w-5 h-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-80 p-0">
            <ChatSidebar
              onChatSelect={handleChatSelect}
              activeChatId={chatId}
              onClose={() => setIsMobileSidebarOpen(false)}
            />
          </SheetContent>
        </Sheet>
      )}

      {/* Main Chat Area */}
      <div className="flex flex-1 flex-col min-w-0">
        {chatId ? (
          <ChatArea
            chatId={chatId}
            onInfoToggle={toggleInfo}
            showInfo={showInfo}
            onSidebarToggle={toggleSidebar}
            showSidebar={showSidebar}
          />
        ) : (
          <div className="flex h-full items-center justify-center text-gray-500 dark:text-gray-400">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto">
                <MessageCircle className="w-8 h-8 text-gray-400 dark:text-gray-500" />
              </div>
              <div>
                <h3 className="text-lg font-medium dark:text-white mb-2">Welcome to Messages</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">Select a conversation to start messaging</p>
                <Button
                  variant="outline"
                  onClick={() => setIsMobileSidebarOpen(true)}
                  className="gap-2"
                >
                  <Users className="w-4 h-4" />
                  Browse Conversations
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Desktop Info Panel */}
      {showInfo && !isMobile && chatId && (
        <div className="w-80 border-l dark:border-gray-700 shrink-0">
          <ChatInfoPanel
            chatId={chatId}
            onClose={() => setShowInfo(false)}
          />
        </div>
      )}

      {/* Mobile Info Sheet */}
      {isMobile && chatId && (
        <Sheet open={isMobileInfoOpen} onOpenChange={setIsMobileInfoOpen}>
          <SheetTrigger asChild>
            {/* This is triggered from the ChatArea component */}
            <div />
          </SheetTrigger>
          <SheetContent side="right" className="w-80 p-0">
            <ChatInfoPanel
              chatId={chatId}
              onClose={() => setIsMobileInfoOpen(false)}
            />
          </SheetContent>
        </Sheet>
      )}
    </div>
  )
}
