import { createBrowserRouter } from 'react-router-dom';
import Home from '../pages/Home';
import Login from '../pages/Login';
import Signup from '../pages/Signup';
import Dashboard from '../pages/Dashboard';
import Analytics from '../pages/Analytics';
import Campaigns from '../pages/Campaigns';
import Transactions from '../pages/Transactions';
import Settings from '../pages/Settings';
import PageWrapper from '../components/layout/PageWrapper';
import ProtectedRoute from '../components/ProtectedRoute';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Home />,
  },
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/signup',
    element: <Signup />,
  },
  {
    path: '/dashboard',
    element: (
      <ProtectedRoute>
        <PageWrapper>
          <Dashboard />
        </PageWrapper>
      </ProtectedRoute>
    ),
  },
  {
    path: '/analytics',
    element: (
      <ProtectedRoute>
        <PageWrapper>
          <Analytics />
        </PageWrapper>
      </ProtectedRoute>
    ),
  },
  {
    path: '/campaigns',
    element: (
      <ProtectedRoute>
        <PageWrapper>
          <Campaigns />
        </PageWrapper>
      </ProtectedRoute>
    ),
  },
  {
    path: '/transactions',
    element: (
      <ProtectedRoute>
        <PageWrapper>
          <Transactions />
        </PageWrapper>
      </ProtectedRoute>
    ),
  },
  {
    path: '/settings',
    element: (
      <ProtectedRoute>
        <PageWrapper>
          <Settings />
        </PageWrapper>
      </ProtectedRoute>
    ),
  },
]);
