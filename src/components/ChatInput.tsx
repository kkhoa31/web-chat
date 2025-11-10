import React, { useState, useRef, useEffect } from "react";
import { Button } from "./ui/button";
import {
  Smile,
  Send,
  ThumbsUp,
  Image,
  Paperclip,
  Music,
  Video,
  FileText,
  File,
} from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./ui/tooltip";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "./ui/dropdown-menu";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "./ui/popover";
import { Separator } from "./ui/separator";
import { MediaPreview } from "./MediaPreview";
import { RichTextEditor } from "./RichTextEditor";
import { EmojiPicker } from "./EmojiPicker";
import { MentionList } from "./MentionList";
import { useTranslation } from 'react-i18next';

interface ChatInputProps {
  onSend?: (
    message: string,
    mediaFile?: {
      file: File;
      type: "image" | "audio" | "video";
    },
  ) => void;
  placeholder?: string;
  variant?: "light" | "dark";
  recipientName?: string;
  isGroup?: boolean;
  groupMembers?: Array<{
    id: string;
    name: string;
    avatar?: string;
    status?: "online" | "offline" | "away";
  }>;
}

export function ChatInput({
  onSend,
  placeholder,
  variant = "light",
  recipientName: _recipientName,
  isGroup = false,
  groupMembers = [],
}: ChatInputProps) {
  const { t } = useTranslation();
  const [message, setMessage] = useState("");
  const [richTextContent, setRichTextContent] = useState("");
  const [isRichTextMode, setIsRichTextMode] = useState(false);
  const [mediaFile, setMediaFile] = useState<{
    file: File;
    type: "image" | "audio" | "video";
  } | null>(null);
  const [isMac, setIsMac] = useState(false);
  const [showMentions, setShowMentions] = useState(false);
  const [mentionSearch, setMentionSearch] = useState("");
  const [mentionStartPos, setMentionStartPos] = useState(0);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const audioInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setIsMac(
      /(Mac|iPhone|iPod|iPad)/i.test(navigator.platform),
    );
  }, []);

  const handleSend = () => {
    // Send HTML content if in rich text mode, otherwise send plain text
    const content = isRichTextMode ? richTextContent : message;
    if (content.trim() || mediaFile) {
      onSend?.(content, mediaFile || undefined);
      setMessage("");
      setRichTextContent("");
      setMediaFile(null);
      setShowMentions(false);
      setMentionSearch("");
      // Reset textarea height
      if (textareaRef.current) {
        textareaRef.current.style.height = "auto";
      }
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    const cmdKey = isMac ? e.metaKey : e.ctrlKey;

    // Toggle Rich Text Editor: Cmd/Ctrl + Shift + E
    if (cmdKey && e.shiftKey && e.key.toLowerCase() === "e") {
      e.preventDefault();
      toggleRichTextMode();
      return;
    }

    // Send message: Enter (without Shift) - only in simple mode
    if (e.key === "Enter" && !e.shiftKey && !isRichTextMode) {
      e.preventDefault();
      handleSend();
      return;
    }

    // Formatting shortcuts - switch to Rich Text Editor (only in simple mode)
    if (!isRichTextMode && cmdKey) {
      switch (e.key.toLowerCase()) {
        case "b":
        case "i":
        case "u":
        case "k":
          e.preventDefault();
          // Save current message before switching
          setRichTextContent(message);
          setIsRichTextMode(true);
          return;
      }
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLTextAreaElement>,
  ) => {
    const value = e.target.value;
    setMessage(value);

    // Check for @ mention (only in groups)
    if (isGroup && groupMembers.length > 0) {
      const cursorPos = e.target.selectionStart;
      const textBeforeCursor = value.substring(0, cursorPos);
      const lastAtSymbol = textBeforeCursor.lastIndexOf("@");

      if (lastAtSymbol !== -1) {
        const textAfterAt = textBeforeCursor.substring(
          lastAtSymbol + 1,
        );
        // Check if there's no space after @
        if (!textAfterAt.includes(" ")) {
          setShowMentions(true);
          setMentionSearch(textAfterAt);
          setMentionStartPos(lastAtSymbol);
        } else {
          setShowMentions(false);
        }
      } else {
        setShowMentions(false);
      }
    }
  };

  const handleMentionSelect = (member: {
    id: string;
    name: string;
  }) => {
    const beforeMention = message.substring(0, mentionStartPos);
    const afterMention = message.substring(
      mentionStartPos + mentionSearch.length + 1,
    );
    const newMessage = `${beforeMention}@${member.name} ${afterMention}`;

    setMessage(newMessage);
    setShowMentions(false);
    setMentionSearch("");

    // Focus back on textarea
    setTimeout(() => {
      textareaRef.current?.focus();
    }, 0);
  };

  const handleEmojiSelect = (emoji: string) => {
    if (isRichTextMode) {
      setRichTextContent(richTextContent + emoji);
    } else {
      const textarea = textareaRef.current;
      if (textarea) {
        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        const newMessage =
          message.substring(0, start) +
          emoji +
          message.substring(end);
        setMessage(newMessage);

        // Restore cursor position
        setTimeout(() => {
          textarea.selectionStart = textarea.selectionEnd =
            start + emoji.length;
          textarea.focus();
        }, 0);
      }
    }
    setShowEmojiPicker(false);
  };

  const toggleRichTextMode = () => {
    if (!isRichTextMode) {
      setRichTextContent(message);
    } else {
      // Strip HTML tags when switching back to plain text mode
      const tempDiv = document.createElement("div");
      tempDiv.innerHTML = richTextContent;
      setMessage(
        tempDiv.textContent || tempDiv.innerText || "",
      );
    }
    setIsRichTextMode(!isRichTextMode);
  };

  const handleFileSelect = (
    e: React.ChangeEvent<HTMLInputElement>,
    type: "image" | "audio" | "video",
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      setMediaFile({ file, type });
    }
    // Reset input
    e.target.value = "";
  };

  const handleRemoveMedia = () => {
    setMediaFile(null);
  };

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 120)}px`;
    }
  }, [message]);

  // Sync content between modes
  useEffect(() => {
    if (isRichTextMode && message && !richTextContent) {
      setRichTextContent(message);
    }
  }, [isRichTextMode, message, richTextContent]);

  const isDark = variant === "dark";
  const bgColor = isDark
    ? "bg-[#383a40]"
    : "bg-gray-50 dark:bg-gray-800";
  const toolbarBgColor = isDark
    ? "bg-[#2b2d31]"
    : "bg-white dark:bg-gray-900";
  const borderColor = isDark
    ? "border-[#3f4147]"
    : "border-gray-200 dark:border-gray-700";
  const textColor = isDark
    ? "text-gray-200"
    : "text-gray-900 dark:text-white";
  const placeholderColor = isDark
    ? "placeholder:text-gray-400"
    : "placeholder:text-gray-500 dark:placeholder:text-gray-400";
  const iconColor = isDark
    ? "text-gray-400 hover:text-gray-200"
    : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200";
  const hoverBg = isDark
    ? "hover:bg-[#404249]"
    : "hover:bg-gray-100 dark:hover:bg-gray-800";

  return (
    <div
      className={`${toolbarBgColor} border-t ${borderColor}`}
    >
      {/* Hidden file inputs */}
      <input
        ref={imageInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => handleFileSelect(e, "image")}
      />
      <input
        ref={audioInputRef}
        type="file"
        accept="audio/*"
        className="hidden"
        onChange={(e) => handleFileSelect(e, "audio")}
      />
      <input
        ref={videoInputRef}
        type="file"
        accept="video/*"
        className="hidden"
        onChange={(e) => handleFileSelect(e, "video")}
      />
      <input
        ref={fileInputRef}
        type="file"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) {
            console.log("File selected:", file);
          }
          e.target.value = "";
        }}
      />

      {/* Toolbar */}
      <div
        className={`px-3 md:px-4 py-2 border-b ${borderColor}`}
      >
        <TooltipProvider>
          <div className="flex items-center gap-1 md:gap-1.5">
            {/* Attachment Tools */}
            <div className="flex items-center gap-1">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    className={`h-8 w-8 ${hoverBg} rounded-md ${iconColor} inline-flex items-center justify-center transition-colors`}
                    title={t('app:chat.attachFile')}
                  >
                    <Paperclip className="w-4 h-4 md:w-[18px] md:h-[18px]" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="start"
                  className="w-48"
                >
                  <DropdownMenuItem
                    onClick={() =>
                      imageInputRef.current?.click()
                    }
                  >
                    <Image className="w-4 h-4 mr-2" />
                    {t('app:chat.uploadImage')}
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() =>
                      audioInputRef.current?.click()
                    }
                  >
                    <Music className="w-4 h-4 mr-2" />
                    {t('app:chat.uploadAudio')}
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() =>
                      videoInputRef.current?.click()
                    }
                  >
                    <Video className="w-4 h-4 mr-2" />
                    {t('app:chat.uploadVideo')}
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={() =>
                      fileInputRef.current?.click()
                    }
                  >
                    <File className="w-4 h-4 mr-2" />
                    {t('app:chat.uploadFile')}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            <Separator
              orientation="vertical"
              className="h-5 mx-1.5"
            />

            {/* Rich Text Editor Toggle */}
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  onClick={toggleRichTextMode}
                  className={`h-8 w-8 ${hoverBg} rounded-md ${iconColor} inline-flex items-center justify-center transition-colors ${isRichTextMode ? "bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400" : ""}`}
                >
                  <FileText className="w-4 h-4 md:w-[18px] md:h-[18px]" />
                </button>
              </TooltipTrigger>
              <TooltipContent side="top">
                <p>
                  {t('app:chat.richTextEditor')} (
                  {isMac ? "⌘⇧E" : "Ctrl+Shift+E"})
                </p>
              </TooltipContent>
            </Tooltip>

            <Separator
              orientation="vertical"
              className="h-5 mx-1.5 hidden sm:block"
            />

            {/* Emoji Picker */}
            <Popover
              open={showEmojiPicker}
              onOpenChange={setShowEmojiPicker}
            >
              <PopoverTrigger asChild>
                <button
                  className={`h-8 w-8 ${hoverBg} rounded-md ${iconColor} inline-flex items-center justify-center transition-colors`}
                  title={t('app:chat.emojiStickers')}
                >
                  <Smile className="w-4 h-4 md:w-[18px] md:h-[18px]" />
                </button>
              </PopoverTrigger>
              <PopoverContent
                align="start"
                side="top"
                className="w-auto p-0 border-0 shadow-none"
              >
                <EmojiPicker
                  onSelect={handleEmojiSelect}
                  onClose={() => setShowEmojiPicker(false)}
                />
              </PopoverContent>
            </Popover>
          </div>
        </TooltipProvider>
      </div>

      {/* Media Preview */}
      {mediaFile && (
        <div
          className={`px-3 md:px-4 py-3 border-b ${borderColor}`}
        >
          <MediaPreview
            file={mediaFile.file}
            type={mediaFile.type}
            onRemove={handleRemoveMedia}
          />
        </div>
      )}

      {/* Input Area */}
      {isRichTextMode ? (
        <div className="p-3 md:p-4">
          <RichTextEditor
            value={richTextContent}
            onChange={setRichTextContent}
            onClose={toggleRichTextMode}
            onSend={handleSend}
            placeholder={placeholder}
            variant={variant}
          />
        </div>
      ) : (
        <div className="px-3 md:px-4 py-3 relative">
          {/* Mention List */}
          {showMentions && isGroup && (
            <MentionList
              search={mentionSearch}
              onSelect={handleMentionSelect}
              groupMembers={groupMembers}
            />
          )}

          <div
            className={`flex items-end gap-2 ${bgColor} rounded-lg border ${borderColor} px-3 py-2 focus-within:border-blue-500 transition-all`}
          >
            {/* Input Field */}
            <div className="flex-1 min-w-0">
              <textarea
                ref={textareaRef}
                value={message}
                onChange={handleInputChange}
                onKeyDown={handleKeyPress}
                placeholder={placeholder}
                rows={1}
                className={`w-full bg-transparent outline-none resize-none leading-relaxed text-sm md:text-base ${textColor} ${placeholderColor}`}
                style={{
                  minHeight: "24px",
                  maxHeight: "120px",
                }}
              />
            </div>

            {/* Send Button or Quick Reaction */}
            {message.trim() ||
            richTextContent.trim() ||
            mediaFile ? (
              <Button
                onClick={handleSend}
                size="icon"
                className="h-8 w-8 bg-blue-500 hover:bg-blue-600 text-white rounded-md shrink-0"
              >
                <Send className="w-4 h-4" />
              </Button>
            ) : (
              <Button
                variant="ghost"
                size="icon"
                className={`h-8 w-8 ${hoverBg} rounded-md ${iconColor} shrink-0`}
              >
                <ThumbsUp className="w-4 h-4" />
              </Button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}