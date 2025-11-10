import React from 'react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Play, Pause, Volume2 } from 'lucide-react';
import { ImageWithFallback } from './ImageWithFallback';
import { useTranslation } from 'react-i18next';
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from './ui/context-menu';
import {
  Reply,
  Share2,
  Copy,
  Pin,
  Star,
  CheckSquare,
  Info,
  MoreHorizontal,
  Trash2,
} from 'lucide-react';

interface GroupedMessage {
  id: string;
  message?: string;
  image?: string;
  audio?: { url: string; duration: string };
  video?: { url: string; duration?: string };
  voiceMessage?: {
    duration: string;
    waveform?: number[];
  };
  timestamp?: string;
  status?: 'sending' | 'sent' | 'delivered' | 'read';
}

interface ChatMessageProps {
  message: string;
  timestamp: string;
  isSent?: boolean;
  avatar?: string;
  userName?: string;
  status?: 'sending' | 'sent' | 'delivered' | 'read';
  image?: string;
  audio?: {
    url: string;
    duration: string;
  };
  video?: {
    url: string;
    duration?: string;
  };
  voiceMessage?: {
    duration: string;
    waveform?: number[];
  };
  quotedMessage?: string;
  messages?: GroupedMessage[]; // For grouped messages
  onAvatarClick?: (userName: string) => void;
  onReply?: () => void;
  onShare?: () => void;
  onCopy?: () => void;
  onPin?: () => void;
  onStar?: () => void;
  onSelectMultiple?: () => void;
  onViewDetails?: () => void;
  onDelete?: () => void;
}

export function ChatMessage({ 
  message, 
  timestamp, 
  isSent = false, 
  avatar, 
  userName,
  status = 'read',
  image,
  audio,
  video,
  voiceMessage,
  quotedMessage,
  messages = [],
  onAvatarClick,
  onReply,
  onShare,
  onCopy,
  onPin,
  onStar,
  onSelectMultiple,
  onViewDetails,
  onDelete,
}: ChatMessageProps) {
  const { t } = useTranslation();
  const [isPlayingAudio, setIsPlayingAudio] = React.useState(false);
  const [isPlayingVideo, setIsPlayingVideo] = React.useState(false);
  const audioRef = React.useRef<HTMLAudioElement>(null);
  const videoRef = React.useRef<HTMLVideoElement>(null);

  const toggleAudioPlay = () => {
    if (audioRef.current) {
      if (isPlayingAudio) {
        audioRef.current.pause();
      } else {
        void audioRef.current.play();
      }
      setIsPlayingAudio(!isPlayingAudio);
    }
  };

  const toggleVideoPlay = () => {
    if (videoRef.current) {
      if (isPlayingVideo) {
        videoRef.current.pause();
      } else {
        void videoRef.current.play();
      }
      setIsPlayingVideo(!isPlayingVideo);
    }
  };

  // Helper function to linkify text
  const linkifyText = (text: string) => {
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    const parts = text.split(urlRegex);
    
    return parts.map((part, index) => {
      if (part.match(urlRegex)) {
        return (
          <a
            key={index}
            href={part}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-500 hover:text-blue-600 dark:text-blue-400 dark:hover:text-blue-300 underline"
          >
            {part}
          </a>
        );
      }
      return part;
    });
  };

  // Helper function to sanitize and render HTML safely
  const renderHTML = (html: string) => {
    // Basic HTML sanitization - remove dangerous tags and attributes
    const sanitize = (dirty: string) => {
      // TODO: Implement proper sanitization with allowedTags and allowedAttributes
      
      // Remove script tags and their content
      let clean = dirty.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');
      
      // Remove event handlers
      clean = clean.replace(/on\w+\s*=\s*["'][^"']*["']/gi, '');
      clean = clean.replace(/on\w+\s*=\s*[^\s>]*/gi, '');
      
      // Remove javascript: protocol
      clean = clean.replace(/href\s*=\s*["']javascript:[^"']*["']/gi, '');
      
      return clean;
    };

    const sanitized = sanitize(html);
    
    return (
      <div 
        dangerouslySetInnerHTML={{ __html: sanitized }}
        className="html-content"
      />
    );
  };

  // Detect if message contains HTML
  const isHTML = (text: string) => {
    return /<[^>]+>/.test(text);
  };

  // If we have grouped messages, render them all
  if (messages.length > 1) {
    return (
      <div className={`flex gap-2 md:gap-3 ${isSent ? 'flex-row-reverse' : 'flex-row'}`}>
        {!isSent && (
          <Avatar className="w-8 h-8 md:w-9 md:h-9 flex-shrink-0 cursor-pointer hover:opacity-80 transition-opacity" onClick={() => onAvatarClick?.(userName || '')}>
            <AvatarImage src={avatar} />
            <AvatarFallback className="text-xs">{userName?.[0] || 'U'}</AvatarFallback>
          </Avatar>
        )}
        
        <div className={`flex flex-col ${isSent ? 'items-end' : 'items-start'} max-w-[80%] sm:max-w-[75%] md:max-w-[70%] gap-1`}>
          {!isSent && userName && (
            <span className="text-xs text-gray-600 dark:text-gray-400 mb-0.5 px-1">{userName}</span>
          )}
          
          {messages.map((msg, idx) => {
            const isLast = idx === messages.length - 1;
            return (
              <React.Fragment key={msg.id}>
                {/* Image */}
                {msg.image && (
                  <div className="rounded-xl md:rounded-2xl overflow-hidden">
                    <ImageWithFallback 
                      src={msg.image} 
                      alt="Shared image" 
                      className="max-w-full h-auto rounded-xl md:rounded-2xl"
                      style={{ maxHeight: '250px' }}
                    />
                  </div>
                )}

                {/* Audio */}
                {msg.audio && (
                  <div
                    className={`rounded-xl md:rounded-2xl px-3 md:px-4 py-2.5 md:py-3 break-words flex items-center gap-2 md:gap-3 min-w-[240px] md:min-w-[280px] ${
                      isSent
                        ? 'bg-blue-500 text-white'
                        : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white shadow-sm'
                    }`}
                  >
                    <button 
                      onClick={toggleAudioPlay}
                      className={`w-8 h-8 md:w-9 md:h-9 rounded-full flex items-center justify-center flex-shrink-0 ${
                        isSent ? 'bg-white/20 hover:bg-white/30' : 'bg-blue-100 dark:bg-blue-900 hover:bg-blue-200 dark:hover:bg-blue-800'
                      }`}
                    >
                      {isPlayingAudio ? (
                        <Pause className="w-4 h-4 md:w-5 md:h-5" fill="currentColor" />
                      ) : (
                        <Play className="w-4 h-4 md:w-5 md:h-5" fill="currentColor" />
                      )}
                    </button>
                    <div className="flex-1 min-w-0 flex items-center gap-2">
                      <Volume2 className="w-4 h-4 flex-shrink-0" />
                      <div className="flex-1 h-1 bg-current/20 rounded-full overflow-hidden">
                        <div className="h-full bg-current/60 w-0 transition-all" style={{ width: '0%' }} />
                      </div>
                    </div>
                    <span className="text-xs flex-shrink-0">{msg.audio.duration}</span>
                    <audio
                      ref={audioRef}
                      src={msg.audio.url}
                      onEnded={() => setIsPlayingAudio(false)}
                      className="hidden"
                    />
                  </div>
                )}

                {/* Video */}
                {msg.video && (
                  <div className="rounded-xl md:rounded-2xl overflow-hidden relative group max-w-full">
                    <video
                      ref={videoRef}
                      src={msg.video.url}
                      className="max-w-full h-auto rounded-xl md:rounded-2xl"
                      style={{ maxHeight: '300px' }}
                      controls
                      onClick={toggleVideoPlay}
                    />
                    {!isPlayingVideo && (
                      <div 
                        onClick={toggleVideoPlay}
                        className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/40 transition-colors cursor-pointer rounded-xl md:rounded-2xl"
                      >
                        <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-white/90 flex items-center justify-center">
                          <Play className="w-6 h-6 md:w-8 md:h-8 text-gray-800 ml-1" fill="currentColor" />
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Voice Message */}
                {msg.voiceMessage && (
                  <div
                    className={`rounded-xl md:rounded-2xl px-3 md:px-4 py-2.5 md:py-3 break-words flex items-center gap-2 md:gap-3 min-w-[180px] md:min-w-[200px] ${
                      isSent
                        ? 'bg-blue-500 text-white'
                        : 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white'
                    }`}
                  >
                    <button className={`w-7 h-7 md:w-8 md:h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      isSent ? 'bg-white/20' : 'bg-gray-300 dark:bg-gray-700'
                    }`}>
                      <Play className="w-3 h-3 md:w-4 md:h-4" fill="currentColor" />
                    </button>
                    <div className="flex-1 min-w-0">
                      {msg.voiceMessage?.waveform && msg.voiceMessage.waveform.length > 0 && (
                        <div className="flex items-center gap-0.5 h-5 md:h-6">
                          {msg.voiceMessage.waveform.map((height, i) => (
                            <div
                              key={i}
                              className={`w-0.5 rounded-full ${isSent ? 'bg-white/60' : 'bg-gray-400 dark:bg-gray-500'}`}
                              style={{ height: `${height}%` }}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                    <span className="text-xs flex-shrink-0">{msg.voiceMessage.duration}</span>
                  </div>
                )}

                {/* Text Message */}
                {msg.message && !msg.voiceMessage && (
                  <div
                    className={`rounded-2xl px-3 md:px-4 py-2 md:py-2.5 break-words text-sm md:text-base ${
                      isSent
                        ? 'bg-blue-500 text-white rounded-tr-sm'
                        : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white rounded-tl-sm shadow-sm'
                    }`}
                  >
                    {isHTML(msg.message) ? (
                      renderHTML(msg.message)
                    ) : (
                      <p className="leading-relaxed">{linkifyText(msg.message)}</p>
                    )}
                  </div>
                )}
                
                {/* Show timestamp only on last message in group */}
                {isLast && (
                  <div className="flex items-center gap-1 md:gap-1.5 mt-0.5 px-1">
                    <span className="text-[10px] md:text-xs text-gray-500 dark:text-gray-400">{msg.timestamp}</span>
                    {isSent && msg.status && (
                      <span className="text-[10px] md:text-xs">
                        {msg.status === 'sending' && <span className="text-gray-400 dark:text-gray-500">○</span>}
                        {msg.status === 'sent' && <span className="text-gray-400 dark:text-gray-500">✓</span>}
                        {msg.status === 'delivered' && <span className="text-gray-400 dark:text-gray-500">✓✓</span>}
                        {msg.status === 'read' && <span className="text-blue-500 dark:text-blue-400 hidden sm:inline">✓ Read</span>}
                        {msg.status === 'read' && <span className="text-blue-500 dark:text-blue-400 sm:hidden">✓✓</span>}
                      </span>
                    )}
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    );
  }

  // Single message (fallback to original rendering)
  const messageContent = (
    <ContextMenu>
      <ContextMenuTrigger>
        <div className={`flex gap-2 md:gap-3 ${isSent ? 'flex-row-reverse' : 'flex-row'}`}>
          {!isSent && (
            <Avatar className="w-8 h-8 md:w-9 md:h-9 flex-shrink-0 cursor-pointer hover:opacity-80 transition-opacity" onClick={() => onAvatarClick?.(userName || '')}>
              <AvatarImage src={avatar} />
              <AvatarFallback className="text-xs">{userName?.[0] || 'U'}</AvatarFallback>
            </Avatar>
          )}
          
          <div className={`flex flex-col ${isSent ? 'items-end' : 'items-start'} max-w-[80%] sm:max-w-[75%] md:max-w-[70%]`}>
            {!isSent && userName && (
              <span className="text-xs text-gray-600 dark:text-gray-400 mb-1 md:mb-1.5 px-1">{userName}</span>
            )}
            
            {/* Image Message */}
            {image && (
              <div className="rounded-xl md:rounded-2xl overflow-hidden mb-2">
                <ImageWithFallback 
                  src={image} 
                  alt="Shared image" 
                  className="max-w-full h-auto rounded-xl md:rounded-2xl"
                  style={{ maxHeight: '250px' }}
                />
              </div>
            )}

            {/* Audio Message */}
            {audio && (
              <div
                className={`rounded-xl md:rounded-2xl px-3 md:px-4 py-2.5 md:py-3 break-words flex items-center gap-2 md:gap-3 min-w-[240px] md:min-w-[280px] ${
                  isSent
                    ? 'bg-blue-500 text-white'
                    : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white shadow-sm'
                }`}
              >
                <button 
                  onClick={toggleAudioPlay}
                  className={`w-8 h-8 md:w-9 md:h-9 rounded-full flex items-center justify-center flex-shrink-0 ${
                    isSent ? 'bg-white/20 hover:bg-white/30' : 'bg-blue-100 dark:bg-blue-900 hover:bg-blue-200 dark:hover:bg-blue-800'
                  }`}
                >
                  {isPlayingAudio ? (
                    <Pause className="w-4 h-4 md:w-5 md:h-5" fill="currentColor" />
                  ) : (
                    <Play className="w-4 h-4 md:w-5 md:h-5" fill="currentColor" />
                  )}
                </button>
                <div className="flex-1 min-w-0 flex items-center gap-2">
                  <Volume2 className="w-4 h-4 flex-shrink-0" />
                  <div className="flex-1 h-1 bg-current/20 rounded-full overflow-hidden">
                    <div className="h-full bg-current/60 w-0 transition-all" style={{ width: '0%' }} />
                  </div>
                </div>
                <span className="text-xs flex-shrink-0">{audio.duration}</span>
                <audio
                  ref={audioRef}
                  src={audio.url}
                  onEnded={() => setIsPlayingAudio(false)}
                  className="hidden"
                />
              </div>
            )}

            {/* Video Message */}
            {video && (
              <div className="rounded-xl md:rounded-2xl overflow-hidden mb-2 relative group max-w-full">
                <video
                  ref={videoRef}
                  src={video.url}
                  className="max-w-full h-auto rounded-xl md:rounded-2xl"
                  style={{ maxHeight: '300px' }}
                  controls
                  onClick={toggleVideoPlay}
                />
                {!isPlayingVideo && (
                  <div 
                    onClick={toggleVideoPlay}
                    className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/40 transition-colors cursor-pointer rounded-xl md:rounded-2xl"
                  >
                    <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-white/90 flex items-center justify-center">
                      <Play className="w-6 h-6 md:w-8 md:h-8 text-gray-800 ml-1" fill="currentColor" />
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Quoted Message */}
            {quotedMessage && (
              <div className={`mb-2 w-full rounded-lg md:rounded-xl p-2.5 md:p-3 ${
                isSent ? 'bg-blue-500/20 dark:bg-blue-900/30' : 'bg-gray-100 dark:bg-gray-800'
              }`}>
                <div className={`border-l-4 pl-2.5 md:pl-3 ${isSent ? 'border-blue-600' : 'border-blue-500'}`}>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">{t('chat:you')}</p>
                  <p className="text-xs md:text-sm dark:text-gray-200">{quotedMessage}</p>
                </div>
              </div>
            )}

            {/* Voice Message */}
            {voiceMessage && (
              <div
                className={`rounded-xl md:rounded-2xl px-3 md:px-4 py-2.5 md:py-3 break-words flex items-center gap-2 md:gap-3 min-w-[180px] md:min-w-[200px] ${
                  isSent
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white'
                }`}
              >
                <button className={`w-7 h-7 md:w-8 md:h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                  isSent ? 'bg-white/20' : 'bg-gray-300 dark:bg-gray-700'
                }`}>
                  <Play className="w-3 h-3 md:w-4 md:h-4" fill="currentColor" />
                </button>
                <div className="flex-1 min-w-0">
                  {voiceMessage?.waveform && voiceMessage.waveform.length > 0 && (
                    <div className="flex items-center gap-0.5 h-5 md:h-6">
                      {voiceMessage.waveform.map((height, i) => (
                        <div
                          key={i}
                          className={`w-0.5 rounded-full ${isSent ? 'bg-white/60' : 'bg-gray-400 dark:bg-gray-500'}`}
                          style={{ height: `${height}%` }}
                        />
                      ))}
                    </div>
                  )}
                </div>
                <span className="text-xs flex-shrink-0">{voiceMessage.duration}</span>
              </div>
            )}

            {/* Text Message */}
            {message && !voiceMessage && (
              <div
                className={`rounded-2xl px-3 md:px-4 py-2 md:py-2.5 break-words text-sm md:text-base ${
                  isSent
                    ? 'bg-blue-500 text-white rounded-tr-sm'
                    : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white rounded-tl-sm shadow-sm'
                }`}
              >
                {isHTML(message) ? renderHTML(message) : <p className="leading-relaxed">{linkifyText(message)}</p>}
              </div>
            )}
            
            <div className="flex items-center gap-1 md:gap-1.5 mt-1 md:mt-1.5 px-1">
              <span className="text-[10px] md:text-xs text-gray-500 dark:text-gray-400">{timestamp}</span>
              {isSent && status && (
                <span className="text-[10px] md:text-xs">
                  {status === 'sending' && <span className="text-gray-400 dark:text-gray-500">○</span>}
                  {status === 'sent' && <span className="text-gray-400 dark:text-gray-500">✓</span>}
                  {status === 'delivered' && <span className="text-gray-400 dark:text-gray-500">✓✓</span>}
                  {status === 'read' && <span className="text-blue-500 dark:text-blue-400 hidden sm:inline">✓ Read</span>}
                  {status === 'read' && <span className="text-blue-500 dark:text-blue-400 sm:hidden">✓✓</span>}
                </span>
              )}
            </div>
          </div>
        </div>
      </ContextMenuTrigger>
      <ContextMenuContent className="w-56">
        <ContextMenuItem onClick={onReply}>
          <Reply className="w-4 h-4 mr-2" />
          {t('chat:reply')}
        </ContextMenuItem>
        <ContextMenuItem onClick={onShare}>
          <Share2 className="w-4 h-4 mr-2" />
          {t('chat:share')}
        </ContextMenuItem>
        <ContextMenuItem onClick={onCopy}>
          <Copy className="w-4 h-4 mr-2" />
          {t('chat:copyMessage')}
        </ContextMenuItem>
        <ContextMenuItem onClick={onPin}>
          <Pin className="w-4 h-4 mr-2" />
          {t('chat:pinMessage')}
        </ContextMenuItem>
        <ContextMenuItem onClick={onStar}>
          <Star className="w-4 h-4 mr-2" />
          {t('chat:starMessage')}
        </ContextMenuItem>
        <ContextMenuItem onClick={onSelectMultiple}>
          <CheckSquare className="w-4 h-4 mr-2" />
          {t('chat:selectMultiple')}
        </ContextMenuItem>
        <ContextMenuItem onClick={onViewDetails}>
          <Info className="w-4 h-4 mr-2" />
          {t('chat:viewDetails')}
        </ContextMenuItem>
        <ContextMenuSub>
          <ContextMenuSubTrigger>
            <MoreHorizontal className="w-4 h-4 mr-2" />
            {t('chat:moreOptions')}
          </ContextMenuSubTrigger>
          <ContextMenuSubContent className="w-48">
            <ContextMenuItem>
              <Copy className="w-4 h-4 mr-2" />
              {t('chat:copyLink')}
            </ContextMenuItem>
            <ContextMenuItem>
              <Share2 className="w-4 h-4 mr-2" />
              {t('chat:forward')}
            </ContextMenuItem>
          </ContextMenuSubContent>
        </ContextMenuSub>
        <ContextMenuSeparator />
        <ContextMenuItem onClick={onDelete} className="text-red-600 dark:text-red-400">
          <Trash2 className="w-4 h-4 mr-2" />
          {t('chat:delete')}
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );

  return messageContent;
}