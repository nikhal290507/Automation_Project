import { Suspense } from 'react';
import { Outlet, useLocation, Navigate } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import Toaster from './Toaster';
import { useApp } from '../store/AppContext';
import MobileNav from './MobileNav';
import { PageLoader } from './Common';

const APP_NAME = import.meta.env.VITE_APP_NAME || 'AutoFlow';

const titles: Record<string, string> = {
  '/dashboard': 'Dashboard',
  '/inbox': 'Inbox',
  '/calendar': 'Calendar',
  '/automations': 'Automations',
  '/focus': 'Focus Mode',
  '/tasks': 'Tasks',
  '/activity': 'Activity',
  '/settings': 'Settings',
};

export default function DashboardLayout() {
  const { user } = useApp();
  const location = useLocation();

  if (!user || !user.loggedIn) return <Navigate to="/" replace />;

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-slate-950">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 pb-16 md:pb-0">
        <Topbar title={titles[location.pathname] || APP_NAME} />
        <main className="flex-1 p-4 md:p-6 max-w-[1400px] w-full mx-auto">
          {/* Keeps sidebar/topbar on screen while a lazy page chunk loads */}
          <Suspense fallback={<PageLoader />}>
            <Outlet />
          </Suspense>
        </main>
      </div>
      <MobileNav />
      <Toaster />
    </div>
  );
}
