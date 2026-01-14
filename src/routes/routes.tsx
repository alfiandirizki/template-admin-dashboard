import SidebarPage from '@/pages/SidebarPages'
import { createBrowserRouter, redirect } from 'react-router-dom'
import ErrorBoundary from '@/components/ErrorBoundary'
import DashboardPage from '@/pages/DashboardPages'
import RecordListPage from '@/pages/RecordListPages'
import InteruptAnalysisPages from '@/pages/InteruptAnalysis'
import { LoginPages } from '@/pages/LoginPages'

const router = createBrowserRouter([
  {
    path: '/login',
    element: <LoginPages />,
    errorElement: <ErrorBoundary />,

    handle: { breadcrumb: 'Login' },
  },
  {
    path: '/',
    element: <SidebarPage />,
    errorElement: <ErrorBoundary />,

    loader: () => ({ breadcrumb: 'CDR' }),
    children: [
      {
        index: true,
        loader: () => redirect('/dashboard'),
      },

      {
        path: 'dashboard',
        element: <DashboardPage />,
        loader: () => ({ breadcrumb: 'Dashboard' }),
      },
      {
        path: 'records',
        loader: () => ({ breadcrumb: 'Records' }),
        children: [
          {
            index: true,
            element: <RecordListPage />,
          },
        ],
      },
      {
        path: 'interupt',
        element: <InteruptAnalysisPages />,
        loader: () => ({ breadcrumb: 'Interupt Analysis' }),
      },
    ],
  },
])

export default router
