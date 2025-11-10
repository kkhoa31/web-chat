import React, { useRef, useEffect, useState } from 'react';
import { Button } from './ui/button';
import { 
  Bold, 
  Italic, 
  Underline, 
  Code, 
  Link as LinkIcon,
  List,
  ListOrdered,
  Quote,
  Heading1,
  Heading2,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Undo,
  Redo,
  X,
  Send,
} from 'lucide-react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from './ui/tooltip';
import { Separator } from './ui/separator';

interface RichTextEditorProps {
  value: string;
  onChange: (value: string) => void;
  onClose: () => void;
  onSend?: () => void;
  placeholder?: string;
  variant?: 'light' | 'dark';
}

export function RichTextEditor({ 
  value, 
  onChange, 
  onClose,
  onSend,
  placeholder = 'Write your message...',
  variant = 'light',
}: RichTextEditorProps) {
  const editorRef = useRef<HTMLDivElement>(null);
  const [isMac, setIsMac] = useState(false);

  useEffect(() => {
    setIsMac(/(Mac|iPhone|iPod|iPad)/i.test(navigator.platform));
  }, []);

  useEffect(() => {
    if (editorRef.current && value !== editorRef.current.innerHTML) {
      editorRef.current.innerHTML = value;
    }
  }, [value]);

  const execCommand = (command: string, value?: string) => {
    document.execCommand(command, false, value);
    editorRef.current?.focus();
    updateContent();
  };

  const updateContent = () => {
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    const cmdKey = isMac ? e.metaKey : e.ctrlKey;

    // Send message with Enter (Shift+Enter for new line)
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      onSend?.();
      return;
    }

    if (cmdKey) {
      switch (e.key.toLowerCase()) {
        case 'b':
          e.preventDefault();
          execCommand('bold');
          break;
        case 'i':
          e.preventDefault();
          execCommand('italic');
          break;
        case 'u':
          e.preventDefault();
          execCommand('underline');
          break;
        case 'k': {
          e.preventDefault();
          const url = prompt('Enter URL:');
          if (url) execCommand('createLink', url);
          break;
        }
        case 'z':
          e.preventDefault();
          if (e.shiftKey) {
            execCommand('redo');
          } else {
            execCommand('undo');
          }
          break;
        case 'y':
          if (!isMac) {
            e.preventDefault();
            execCommand('redo');
          }
          break;
      }
    }
  };

  const isDark = variant === 'dark';
  const bgColor = isDark ? 'bg-[#2b2d31]' : 'bg-white dark:bg-gray-900';
  const borderColor = isDark ? 'border-[#3f4147]' : 'border-gray-200 dark:border-gray-700';
  const toolbarBgColor = isDark ? 'bg-[#383a40]' : 'bg-gray-50 dark:bg-gray-800';
  const iconColor = isDark ? 'text-gray-400 hover:text-gray-200' : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200';
  const hoverBg = isDark ? 'hover:bg-[#404249]' : 'hover:bg-gray-100 dark:hover:bg-gray-800';
  const textColor = isDark ? 'text-gray-200' : 'text-gray-900 dark:text-white';

  return (
    <div className={`${bgColor} border ${borderColor} rounded-lg overflow-hidden`}>
      {/* Header */}
      <div className={`${toolbarBgColor} px-3 py-2 flex items-center justify-between border-b ${borderColor}`}>
        <div className="flex items-center gap-2">
          <span className={`text-sm ${textColor}`}>Rich Text Editor</span>
          <span className="text-xs text-gray-500 dark:text-gray-400">
            Enter to send, Shift+Enter for new line
          </span>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7"
          onClick={onClose}
        >
          <X className="w-4 h-4" />
        </Button>
      </div>

      {/* Toolbar */}
      <div className={`${toolbarBgColor} px-2 py-2 border-b ${borderColor}`}>
        <TooltipProvider>
          <div className="flex items-center gap-1 flex-wrap">
            {/* History */}
            <div className="flex items-center gap-0.5">
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    onClick={() => execCommand('undo')}
                    className={`h-8 w-8 ${hoverBg} rounded ${iconColor} inline-flex items-center justify-center transition-colors`}
                  >
                    <Undo className="w-4 h-4" />
                  </button>
                </TooltipTrigger>
                <TooltipContent side="top">
                  <p>Undo ({isMac ? '⌘Z' : 'Ctrl+Z'})</p>
                </TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    onClick={() => execCommand('redo')}
                    className={`h-8 w-8 ${hoverBg} rounded ${iconColor} inline-flex items-center justify-center transition-colors`}
                  >
                    <Redo className="w-4 h-4" />
                  </button>
                </TooltipTrigger>
                <TooltipContent side="top">
                  <p>Redo ({isMac ? '⌘⇧Z' : 'Ctrl+Y'})</p>
                </TooltipContent>
              </Tooltip>
            </div>

            <Separator orientation="vertical" className="h-5 mx-1" />

            {/* Headings */}
            <div className="flex items-center gap-0.5">
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    onClick={() => execCommand('formatBlock', '<h1>')}
                    className={`h-8 w-8 ${hoverBg} rounded ${iconColor} inline-flex items-center justify-center transition-colors`}
                  >
                    <Heading1 className="w-4 h-4" />
                  </button>
                </TooltipTrigger>
                <TooltipContent side="top">
                  <p>Heading 1</p>
                </TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    onClick={() => execCommand('formatBlock', '<h2>')}
                    className={`h-8 w-8 ${hoverBg} rounded ${iconColor} inline-flex items-center justify-center transition-colors`}
                  >
                    <Heading2 className="w-4 h-4" />
                  </button>
                </TooltipTrigger>
                <TooltipContent side="top">
                  <p>Heading 2</p>
                </TooltipContent>
              </Tooltip>
            </div>

            <Separator orientation="vertical" className="h-5 mx-1" />

            {/* Text Formatting */}
            <div className="flex items-center gap-0.5">
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    onClick={() => execCommand('bold')}
                    className={`h-8 w-8 ${hoverBg} rounded ${iconColor} inline-flex items-center justify-center transition-colors`}
                  >
                    <Bold className="w-4 h-4" />
                  </button>
                </TooltipTrigger>
                <TooltipContent side="top">
                  <p>Bold ({isMac ? '⌘B' : 'Ctrl+B'})</p>
                </TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    onClick={() => execCommand('italic')}
                    className={`h-8 w-8 ${hoverBg} rounded ${iconColor} inline-flex items-center justify-center transition-colors`}
                  >
                    <Italic className="w-4 h-4" />
                  </button>
                </TooltipTrigger>
                <TooltipContent side="top">
                  <p>Italic ({isMac ? '⌘I' : 'Ctrl+I'})</p>
                </TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    onClick={() => execCommand('underline')}
                    className={`h-8 w-8 ${hoverBg} rounded ${iconColor} inline-flex items-center justify-center transition-colors`}
                  >
                    <Underline className="w-4 h-4" />
                  </button>
                </TooltipTrigger>
                <TooltipContent side="top">
                  <p>Underline ({isMac ? '⌘U' : 'Ctrl+U'})</p>
                </TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    onClick={() => execCommand('formatBlock', '<pre>')}
                    className={`h-8 w-8 ${hoverBg} rounded ${iconColor} inline-flex items-center justify-center transition-colors`}
                  >
                    <Code className="w-4 h-4" />
                  </button>
                </TooltipTrigger>
                <TooltipContent side="top">
                  <p>Code Block</p>
                </TooltipContent>
              </Tooltip>
            </div>

            <Separator orientation="vertical" className="h-5 mx-1" />

            {/* Lists */}
            <div className="flex items-center gap-0.5">
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    onClick={() => execCommand('insertUnorderedList')}
                    className={`h-8 w-8 ${hoverBg} rounded ${iconColor} inline-flex items-center justify-center transition-colors`}
                  >
                    <List className="w-4 h-4" />
                  </button>
                </TooltipTrigger>
                <TooltipContent side="top">
                  <p>Bullet List</p>
                </TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    onClick={() => execCommand('insertOrderedList')}
                    className={`h-8 w-8 ${hoverBg} rounded ${iconColor} inline-flex items-center justify-center transition-colors`}
                  >
                    <ListOrdered className="w-4 h-4" />
                  </button>
                </TooltipTrigger>
                <TooltipContent side="top">
                  <p>Numbered List</p>
                </TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    onClick={() => execCommand('formatBlock', '<blockquote>')}
                    className={`h-8 w-8 ${hoverBg} rounded ${iconColor} inline-flex items-center justify-center transition-colors`}
                  >
                    <Quote className="w-4 h-4" />
                  </button>
                </TooltipTrigger>
                <TooltipContent side="top">
                  <p>Quote</p>
                </TooltipContent>
              </Tooltip>
            </div>

            <Separator orientation="vertical" className="h-5 mx-1" />

            {/* Alignment */}
            <div className="flex items-center gap-0.5">
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    onClick={() => execCommand('justifyLeft')}
                    className={`h-8 w-8 ${hoverBg} rounded ${iconColor} inline-flex items-center justify-center transition-colors`}
                  >
                    <AlignLeft className="w-4 h-4" />
                  </button>
                </TooltipTrigger>
                <TooltipContent side="top">
                  <p>Align Left</p>
                </TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    onClick={() => execCommand('justifyCenter')}
                    className={`h-8 w-8 ${hoverBg} rounded ${iconColor} inline-flex items-center justify-center transition-colors`}
                  >
                    <AlignCenter className="w-4 h-4" />
                  </button>
                </TooltipTrigger>
                <TooltipContent side="top">
                  <p>Align Center</p>
                </TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    onClick={() => execCommand('justifyRight')}
                    className={`h-8 w-8 ${hoverBg} rounded ${iconColor} inline-flex items-center justify-center transition-colors`}
                  >
                    <AlignRight className="w-4 h-4" />
                  </button>
                </TooltipTrigger>
                <TooltipContent side="top">
                  <p>Align Right</p>
                </TooltipContent>
              </Tooltip>
            </div>

            <Separator orientation="vertical" className="h-5 mx-1" />

            {/* Link */}
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  onClick={() => {
                    const url = prompt('Enter URL:');
                    if (url) execCommand('createLink', url);
                  }}
                  className={`h-8 w-8 ${hoverBg} rounded ${iconColor} inline-flex items-center justify-center transition-colors`}
                >
                  <LinkIcon className="w-4 h-4" />
                </button>
              </TooltipTrigger>
              <TooltipContent side="top">
                <p>Insert Link ({isMac ? '⌘K' : 'Ctrl+K'})</p>
              </TooltipContent>
            </Tooltip>
          </div>
        </TooltipProvider>
      </div>

      {/* Editor */}
      <div
        ref={editorRef}
        contentEditable
        onInput={updateContent}
        onKeyDown={handleKeyDown}
        className={`min-h-[150px] max-h-[300px] overflow-y-auto p-4 outline-none ${textColor}`}
        style={{
          wordBreak: 'break-word',
          whiteSpace: 'pre-wrap',
        }}
        suppressContentEditableWarning
        data-placeholder={placeholder}
      />

      {/* Footer with Send Button */}
      {onSend && (
        <div className={`${toolbarBgColor} px-3 py-2 border-t ${borderColor} flex items-center justify-end gap-2`}>
          <span className="text-xs text-gray-500 dark:text-gray-400 mr-auto">
            Press Enter to send
          </span>
          <Button
            variant="outline"
            size="sm"
            className="h-8"
            onClick={onClose}
          >
            Cancel
          </Button>
          <Button
            size="sm"
            className="h-8 bg-blue-500 hover:bg-blue-600 text-white"
            onClick={onSend}
          >
            <Send className="w-3.5 h-3.5 mr-1.5" />
            Send
          </Button>
        </div>
      )}

      <style>{`
        [contenteditable]:empty:before {
          content: attr(data-placeholder);
          color: #9ca3af;
          pointer-events: none;
        }
        [contenteditable] h1 {
          font-size: 2em;
          font-weight: bold;
          margin: 0.5em 0;
        }
        [contenteditable] h2 {
          font-size: 1.5em;
          font-weight: bold;
          margin: 0.5em 0;
        }
        [contenteditable] pre {
          background: rgba(0, 0, 0, 0.1);
          padding: 0.5em;
          border-radius: 4px;
          font-family: monospace;
          overflow-x: auto;
        }
        [contenteditable] blockquote {
          border-left: 4px solid #3b82f6;
          padding-left: 1em;
          margin: 0.5em 0;
          font-style: italic;
        }
        [contenteditable] ul, [contenteditable] ol {
          margin: 0.5em 0;
          padding-left: 2em;
        }
        [contenteditable] a {
          color: #3b82f6;
          text-decoration: underline;
        }
      `}</style>
    </div>
  );
}