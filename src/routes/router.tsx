import {
  createBrowserRouter,
  Navigate,
  Outlet,
  useLocation,
} from 'react-router-dom';

import MainLayout from '../components/layout/MainLayout';
import About from '../pages/About';
import Home from '../pages/Home';
import NotFound from '../pages/NotFound';

function RequireAuth() {
  const location = useLocation();
  const token = localStorage.getItem('token');

  if (!token) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <Outlet />;
}

const router = createBrowserRouter([
  {
    path: '/',
    element: <Home />,
  },
  {
    path: '/about',
    element: <About />,
  },
  {
    element: <RequireAuth />,
    children: [
      {
        element: <MainLayout />,
        children: [
          // {
          //   path: '/dashboard',
          //   element: <Dashboard />,
          // }
        ],
      },
    ],
  },
  {
    path: '*', // Catch-all — shows when no route matches
    element: <NotFound />,
  },
]);

export default router;
