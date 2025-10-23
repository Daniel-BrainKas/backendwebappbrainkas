import React from 'react';
import { createHashRouter, RouterProvider, Outlet } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import LoadingPage from './pages/LoadingPage';
import LanguagePage from './pages/LanguagePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import PinPage from './pages/PinPage';
import DashboardAIPage from './pages/DashboardAIPage';
import SettingsPage from './pages/SettingsPage';
import ProtectedRoute from './components/layout/ProtectedRoute';

// The RootLayout provides the Auth context and a consistent UI shell.
// It's rendered by the router, so any hooks used within it or its children
// (like useNavigate in AuthProvider) will have access to the router context.
const RootLayout = () => {
  return (
    <AuthProvider>
      <div className="max-w-md mx-auto h-screen bg-background font-sans">
        <Outlet /> {/* Child routes will be rendered here */}
      </div>
    </AuthProvider>
  );
};

// Refactored to a more standard routing structure.
// The root layout is now explicitly at the '/' path, and child routes are relative.
// This resolves the context issue with `useNavigate`.
const router = createHashRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { 
        index: true, // This makes LoadingPage the default component for the '/' path
        element: <LoadingPage /> 
      },
      { 
        path: 'choose-language', 
        element: <LanguagePage /> 
      },
      { 
        path: 'login', 
        element: <LoginPage /> 
      },
      { 
        path: 'register', 
        element: <RegisterPage /> 
      },
      {
        path: 'pin',
        element: (
          <ProtectedRoute unlockRequired={false}>
            <PinPage />
          </ProtectedRoute>
        ),
      },
      {
        path: 'dashboard',
        element: (
          <ProtectedRoute>
            <DashboardAIPage />
          </ProtectedRoute>
        ),
      },
      {
        path: 'settings',
        element: (
          <ProtectedRoute>
            <SettingsPage />
          </ProtectedRoute>
        ),
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;