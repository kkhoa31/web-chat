# UI-Kit Design System Documentation

## 📁 Cấu Trúc Thư Mục UI-Kit

```
ui-kit/UI Kit for Chat Web App/
├── src/
│   ├── App.tsx                 # Main App với state management
│   ├── index.css              # Tailwind CSS với OKLCH color system
│   ├── main.tsx               # Entry point
│   │
│   ├── components/            # UI Components
│   │   ├── ui/               # Shadcn/UI Base Components (54 files)
│   │   │   ├── button.tsx
│   │   │   ├── avatar.tsx
│   │   │   ├── badge.tsx
│   │   │   ├── sheet.tsx
│   │   │   ├── dropdown-menu.tsx
│   │   │   └── ...
│   │   │
│   │   ├── HomeView.tsx       # Landing page với carousel
│   │   ├── ChatArea.tsx       # Main chat interface
│   │   ├── ChatSidebar.tsx    # Chat list với tabs và search
│   │   ├── ContactsView.tsx   # Contacts management
│   │   ├── SearchView.tsx     # Global search interface
│   │   ├── InviteCodeView.tsx # Auth: Invite code step
│   │   ├── LoginView.tsx      # Auth: Login form
│   │   ├── RegisterView.tsx   # Auth: Registration form
│   │   ├── SettingsDialog.tsx # App settings modal
│   │   └── ...
│   │
│   ├── lib/
│   │   ├── contexts/
│   │   │   ├── ThemeContext.tsx    # Dark/Light theme
│   │   │   └── LanguageContext.tsx # i18n support
│   │   ├── mockData.ts        # Sample data
│   │   └── translations.ts    # Translation strings
│   │
│   └── guidelines/
       └── Guidelines.md       # (Empty - design guidelines)
```

## 🎨 Design System Overview

### **Architecture Pattern**
- **State-based Navigation**: Single App.tsx với conditional rendering
- **No React Router**: UI switching through `activeView` state
- **Responsive Design**: Mobile-first với lg: breakpoints
- **Component Composition**: Shadcn/UI base + custom chat components

## 🌈 Color System (OKLCH)

### **Primary Colors**
```css
/* Blue (Primary Brand) */
--color-blue-50: oklch(.97 .014 254.604);
--color-blue-100: oklch(.932 .032 255.585);
--color-blue-500: oklch(.623 .214 259.815);  # Main brand color
--color-blue-600: oklch(.546 .245 262.881);  # Active states
--color-blue-950: oklch(.282 .091 267.935);  # Dark accents

/* Gray (Neutral) */
--color-gray-50: oklch(.985 .002 247.839);   # Light backgrounds
--color-gray-100: oklch(.967 .003 264.542);  # Card backgrounds
--color-gray-400: oklch(.707 .022 261.325);  # Text secondary
--color-gray-900: oklch(.21 .034 264.665);   # Text primary

/* Red (Notifications/Alerts) */
--color-red-500: oklch(.637 .237 25.331);    # Error states
--color-red-600: oklch(.577 .245 27.325);    # Error hover

/* Green (Success/Online Status) */
--color-green-500: oklch(.723 .219 149.579); # Success states
--color-green-600: oklch(.627 .194 149.214); # Online indicators
```

## 📱 Layout Architecture

### **Desktop Layout (lg:)**
```
┌─────────────────────────────────────────────────────────┐
│                    Mobile Header (lg:hidden)             │
├──────┬──────────────────────────────────────────────────┤
│ Side │                                                  │
│ bar  │                Main Content                      │
│ 20px │                <Outlet />                        │
│      │                                                  │
│ Nav  │                                                  │
│ Icons│                                                  │
│      │                                                  │
├──────┴──────────────────────────────────────────────────┤
│               Bottom Navigation (lg:hidden)              │
└─────────────────────────────────────────────────────────┘
```

### **Mobile Layout (< lg)**
```
┌─────────────────────────────────────────────────────────┐
│ [≡] Logo + Title                    [🔔] [👤]          │ Header
├─────────────────────────────────────────────────────────┤
│                                                         │
│                                                         │
│                Main Content                             │
│                                                         │
│                                                         │
├─────────────────────────────────────────────────────────┤
│  🏠     💬      👥      🔍                              │ Bottom Nav
│ Home  Messages Contacts Search                          │
└─────────────────────────────────────────────────────────┘
```

## 🧩 Component Hierarchy

### **App.tsx State Management**
```tsx
type ViewType = 'home' | 'messages' | 'contacts' | 'search';
type AuthFlowType = 'inviteCode' | 'login' | 'register';

// Main states
const [isLoggedIn, setIsLoggedIn] = useState(false);
const [authFlow, setAuthFlow] = useState<AuthFlowType>('inviteCode');
const [activeView, setActiveView] = useState<ViewType>('home');
const [activeChatId, setActiveChatId] = useState('2');
```

### **Conditional Rendering Pattern**
```tsx
{/* Navigation based on authentication */}
{!isLoggedIn ? (
  // Auth Flow
  {authFlow === 'inviteCode' && <InviteCodeView />}
  {authFlow === 'login' && <LoginView />}
  {authFlow === 'register' && <RegisterView />}
) : (
  // Main App
  {activeView === 'home' && <HomeView />}
  {activeView === 'messages' && <ChatArea />}
  {activeView === 'contacts' && <ContactsView />}
  {activeView === 'search' && <SearchView />}
)}
```

## 🎯 Navigation System

### **Desktop Sidebar (20px width)**
```tsx
<div className="hidden lg:flex lg:w-20 bg-white dark:bg-gray-900 border-r">
  {/* Logo */}
  <div className="w-10 h-10 bg-blue-500 rounded-lg">
    <MessageCircle className="w-6 h-6 text-white" />
  </div>
  
  {/* Navigation Icons with Active States */}
  <Button className={activeView === 'home' ? 'bg-blue-50' : ''}>
    <Home className="w-5 h-5" />
  </Button>
  {/* Badge notifications */}
  <Badge className="absolute -top-1 -right-1 bg-blue-600">12</Badge>
</div>
```

### **Mobile Navigation**
- **Header**: Hamburger menu + logo + notifications + user avatar
- **Bottom Tabs**: 4 main tabs với icons và labels
- **Sheet Menu**: Slide-out navigation từ trái

### **Active State Indicators**
- **Desktop**: `bg-blue-50 dark:bg-blue-950` backgrounds
- **Mobile**: Blue text color `text-blue-600`
- **Icons**: Color change khi active
- **Badges**: Red notification badges với numbers

## 📋 Core Components

### **1. HomeView.tsx** (Landing Page)
- **Features**: Carousel với animated illustrations
- **Illustrations**: Real-time messages, group collaboration, etc.
- **CTA Button**: "Get Started" để chuyển đến messages
- **Design**: Hero section với feature showcase

### **2. ChatArea.tsx** (Main Chat Interface)
- **Layout**: ChatSidebar + Message Area + Info Panel
- **Features**: Message input với emoji picker, file upload
- **Responsive**: Sidebar collapse trên mobile
- **Components**: ChatMessage, ChatInput, MediaPreview

### **3. ChatSidebar.tsx** (Chat List)
- **Tabs**: All, Groups, Direct Messages
- **Search**: Real-time filter
- **Badges**: Unread count indicators
- **Features**: Pin chats, archive, filter options

### **4. ContactsView.tsx** (Contacts Management)
- **Sections**: Friends, Groups, Directory
- **Actions**: Add friend, create group, search
- **Cards**: UserCard với status indicators

### **5. SearchView.tsx** (Global Search)
- **Scope**: Messages, files, people
- **Filters**: By type, date, sender
- **Results**: Grouped by category

## 🎨 UI Patterns & Conventions

### **Button Variants**
```tsx
// Primary actions
<Button className="bg-blue-600 hover:bg-blue-700">

// Ghost buttons for navigation
<Button variant="ghost" size="icon">

// Active state buttons
<Button className="bg-blue-50 dark:bg-blue-950 text-blue-600">
```

### **Avatar System**
```tsx
<Avatar className="w-8 h-8">
  <AvatarImage src={user.avatar} />
  <AvatarFallback className="bg-blue-100 text-blue-600">
    {user.name.charAt(0)}
  </AvatarFallback>
</Avatar>
```

### **Badge System**
```tsx
// Notification badges
<Badge className="bg-red-600 text-white absolute -top-1 -right-1">
  {count}
</Badge>

// Status badges
<Badge className="bg-green-500">Online</Badge>
<Badge className="bg-gray-400">Offline</Badge>
```

### **Sheet/Modal Pattern**
```tsx
<Sheet open={showMobile} onOpenChange={setShowMobile}>
  <SheetContent side="left" className="w-64 p-0">
    <VisuallyHidden.Root>
      <SheetTitle>Navigation</SheetTitle>
    </VisuallyHidden.Root>
    {/* Content */}
  </SheetContent>
</Sheet>
```

## 🌓 Dark Mode Support

### **Theme Implementation**
- **Context**: ThemeContext với localStorage persistence
- **Classes**: `dark:` prefixed utilities
- **Colors**: OKLCH system supports both light/dark
- **Toggle**: ThemeLanguageSwitcher component

### **Dark Mode Colors**
```css
.dark {
  --background: oklch(.145 0 0);           # Dark background
  --foreground: oklch(.985 0 0);           # Light text
  --border: oklch(.269 0 0);               # Dark borders
}
```

## 🌍 Internationalization

### **Language Support**
- **Context**: LanguageContext
- **Files**: translations.ts với key-value pairs
- **Components**: ThemeLanguageSwitcher
- **Usage**: `t('key')` function throughout components

## 📊 Data Management

### **Mock Data Structure**
```tsx
// mockData.ts
const conversations = [
  {
    id: string,
    name: string,
    lastMessage: string,
    timestamp: string,
    unreadCount: number,
    status: 'online' | 'offline' | 'away',
    avatar: string,
    badges: Array<'question' | 'help-wanted'>
  }
]
```

## 🎭 Animation & Transitions

### **Micro-interactions**
- **Hover Effects**: Button color transitions
- **Active States**: Scale and color changes
- **Sheet Animations**: Slide-in/out với Tailwind transitions
- **Loading States**: Skeleton components

### **CSS Classes Used**
```css
.transition-all.duration-300    # Smooth transitions
.hover:bg-blue-700             # Hover states
.active:scale-95               # Click feedback
.animate-pulse                 # Loading states
```

## 📐 Spacing & Typography

### **Spacing System (Tailwind)**
- **Padding**: p-2 (8px), p-4 (16px), p-6 (24px)
- **Gaps**: gap-2, gap-3, gap-4 for flex layouts
- **Margins**: mb-3, mt-4 for vertical rhythm

### **Typography Hierarchy**
```tsx
// Headers
<h1 className="text-lg dark:text-white">              # 18px
<h2 className="mb-3">                                 # 16px default
<h3 className="dark:text-white">                      # Section titles

// Body text
<p className="text-gray-600 dark:text-gray-400">      # Secondary text
<span className="text-xs text-gray-400">              # Timestamps
```

## 🔧 Development Patterns

### **File Naming Convention**
- **PascalCase**: Components (HomeView.tsx, ChatArea.tsx)
- **camelCase**: Utilities (mockData.ts, translations.ts)
- **kebab-case**: UI components (dropdown-menu.tsx)

### **Import Structure**
```tsx
import React, { useState } from 'react';           # React imports
import { Button } from './ui/button';              # UI components
import { MessageCircle, Home } from 'lucide-react'; # Icons
```

### **Component Structure Pattern**
```tsx
// 1. Imports
// 2. Interface definitions
// 3. Component function
// 4. JSX return with clear sections
// 5. Export default
```

## 🚀 Performance Optimizations

### **Rendering Strategy**
- **Conditional Rendering**: Chỉ render active view
- **Lazy Loading**: Không có lazy loading (tất cả load sẵn)
- **State Management**: Local state với useState
- **No External State**: Không dùng Redux/Zustand

### **Bundle Size**
- **Shadcn/UI**: Tree-shaking friendly components
- **Lucide Icons**: Selective imports
- **Tailwind CSS**: PurgeCSS removes unused styles

---

## 📝 Kết Luận

UI-Kit này thiết kế theo pattern **Single Page Application** với:
- **State-based navigation** thay vì routing
- **Component composition** với Shadcn/UI
- **OKLCH color system** cho màu sắc đồng nhất
- **Mobile-first responsive design**
- **Dark mode support** built-in
- **Clean component hierarchy** dễ maintain

Pattern này rất phù hợp cho chat applications vì:
- **Real-time updates** dễ quản lý với state
- **Fast navigation** không cần reload
- **Consistent UI** across all views
- **Smooth animations** giữa các states