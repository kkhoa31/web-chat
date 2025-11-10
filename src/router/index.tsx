import { createBrowserRouter, Navigate } from 'react-router-dom'
import { lazy, Suspense, type ComponentType } from 'react'

// Layouts
import MainLayout from '~/components/layouts/MainLayout'
import AuthLayout from '~/components/layouts/AuthLayout'

// Route guards
import ProtectedRoute from '~/components/ProtectedRoute'
import PublicRoute from '~/components/PublicRoute'

// Direct imports for critical routes
import NotFound from '~/components/NotFound'
import { HomeView } from '~/components/HomeView'

// Loading component
const LoadingFallback = () => (
  <div className="flex h-screen items-center justify-center bg-gray-50 dark:bg-gray-950">
    <div className="flex flex-col items-center gap-4">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-blue-600 border-t-transparent"></div>
      <p className="text-sm text-gray-600 dark:text-gray-400">Loading...</p>
    </div>
  </div>
)

// Lazy load features
const Login = lazy(() => import('~/features/auth/pages/Login'))
const InviteCode = lazy(() => import('~/features/auth/pages/InviteCode'))
const Register = lazy(() => import('~/features/auth/pages/Register'))

// Dashboard features
const Dashboard = lazy(() => import('~/features/dashboard'))
const ChatView = lazy(() => import('~/features/chat'))
const ContactsView = lazy(() => import('~/features/contacts'))
const FriendsView = lazy(() => import('~/features/friends'))
const GroupsView = lazy(() => import('~/features/groups'))
const CalendarView = lazy(() => import('~/features/calendar'))
const SettingsView = lazy(() => import('~/features/settings'))

// Wrapper
const LazyComponent = ({ Component }: { Component: ComponentType }) => (
  <Suspense fallback={<LoadingFallback />}>
    <Component />
  </Suspense>
)

export const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <PublicRoute>
        <HomeView onGetStarted={() => window.location.href = '/auth/invite'} />
      </PublicRoute>
    ),
  },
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
  {
    path: '/app',
    element: (
      <ProtectedRoute>
        <MainLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <Navigate to="/app/chat" replace />,
      },
      {
        path: 'dashboard',
        element: <LazyComponent Component={Dashboard} />,
      },
      {
        path: 'chat',
        element: <LazyComponent Component={ChatView} />,
        children: [
          {
            path: ':chatId',
            element: <LazyComponent Component={ChatView} />,
          },
        ],
      },
      {
        path: 'contacts',
        element: <LazyComponent Component={ContactsView} />,
      },
      {
        path: 'friends',
        element: <LazyComponent Component={FriendsView} />,
        children: [
          {
            path: 'requests',
            element: <LazyComponent Component={FriendsView} />,
          },
        ],
      },
      {
        path: 'groups',
        element: <LazyComponent Component={GroupsView} />,
      },
      {
        path: 'calendar',
        element: <LazyComponent Component={CalendarView} />,
      },
      {
        path: 'settings',
        element: <LazyComponent Component={SettingsView} />,
      },
    ],
  },
  {
    path: '/dashboard',
    element: <Navigate to="/app/dashboard" replace />,
  },
  {
    path: '*',
    element: <NotFound />,
  },
])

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
    DASHBOARD: '/app/dashboard',
    CHAT: '/app/chat',
    CHAT_WITH_ID: (id: string) => `/app/chat/${id}`,
    CONTACTS: '/app/contacts',
    FRIENDS: '/app/friends',
    FRIEND_REQUESTS: '/app/friends/requests',
    GROUPS: '/app/groups',
    CALENDAR: '/app/calendar',
    SETTINGS: '/app/settings',
  },
} as const

export type AppRoutes = typeof ROUTES
