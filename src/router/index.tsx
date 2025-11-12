import { createBrowserRouter, Navigate } from 'react-router-dom'
import { lazy, Suspense, type ComponentType } from 'react'

// Layouts
import { MainLayout } from '../components/layouts/MainLayout'
import { AuthLayout } from '../components/layouts/AuthLayout'
import { ChatProvider } from '../lib/contexts/ChatContext'

// Route guards
import ProtectedRoute from '../components/ProtectedRoute'
import PublicRoute from '../components/PublicRoute'

// Direct imports for critical routes
import NotFound from '../components/NotFound'
import { HomeView } from '../components/HomeView'
import { ContactsView } from '../components/ContactsView'
import { SearchView } from '../components/SearchView'

// Lazy load auth components
const Login = lazy(() => import('../features/auth/pages/Login'))
const InviteCode = lazy(() => import('../features/auth/pages/InviteCode'))
const Register = lazy(() => import('../features/auth/pages/Register'))

// Lazy load main app pages
const Chat = lazy(() => import('../features/chat/pages/Chat'))

// Loading component
const LoadingFallback = () => (
  <div className="flex h-screen items-center justify-center bg-gray-50 dark:bg-gray-950">
    <div className="flex flex-col items-center gap-4">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-blue-600 border-t-transparent"></div>
      <p className="text-sm text-gray-600 dark:text-gray-400">Loading...</p>
    </div>
  </div>
)

// Wrapper
const LazyComponent = ({ Component }: { Component: ComponentType }) => (
  <Suspense fallback={<LoadingFallback />}>
    <Component />
  </Suspense>
)

// UI-Kit inspired simple 4-view router
export const router = createBrowserRouter([
  // Redirect root to auth for unauthenticated users
  {
    path: '/',
    element: <Navigate to="/auth/invite" replace />,
  },
  
  // Auth routes
  {
    path: '/auth',
    element: (
      <PublicRoute>
        <AuthLayout />
      </PublicRoute>
    ),
    children: [
      {
        index: true,
        element: <Navigate to="/auth/invite" replace />,
      },
      {
        path: 'invite',
        element: <LazyComponent Component={InviteCode} />,
      },
      {
        path: 'login',
        element: <LazyComponent Component={Login} />,
      },
      {
        path: 'register',
        element: <LazyComponent Component={Register} />,
      },
    ],
  },
  
  // Main app - simplified to match ui-kit's 4 views
  {
    path: '/app',
    element: (
      <ProtectedRoute>
        <ChatProvider>
          <MainLayout />
        </ChatProvider>
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <Navigate to="/app/home" replace />,
      },
      {
        path: 'home',
        element: <HomeView onGetStarted={() => {}} />,
      },
      {
        path: 'messages', 
        element: <LazyComponent Component={Chat} />,
      },
      {
        path: 'chat',
        element: <Navigate to="/app/messages" replace />,
      },
      {
        path: 'contacts',
        element: <ContactsView />,
      },
      {
        path: 'search',
        element: <SearchView />,
      },
    ],
  },
  
  // Catch all
  {
    path: '*',
    element: <NotFound />,
  },
])

// Simplified routes to match ui-kit pattern
export const ROUTES = {
  HOME: '/',
  AUTH: {
    BASE: '/auth',
    INVITE: '/auth/invite', 
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
  },
  APP: {
    BASE: '/app',
    HOME: '/app/home',        // ui-kit: home view
    MESSAGES: '/app/messages', // ui-kit: messages view
    CONTACTS: '/app/contacts', // ui-kit: contacts view  
    SEARCH: '/app/search',     // ui-kit: search view
  },
} as const

export type AppRoutes = typeof ROUTES
