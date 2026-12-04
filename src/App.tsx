import { lazy, Suspense } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './store/AppContext';
import DashboardLayout from './components/DashboardLayout';
import { PageLoader } from './components/Common';

// Code splitting: each page is loaded only when its route is first visited,
// so the initial bundle stays small. Vite emits a separate chunk per page.
const Login = lazy(() => import('./pages/Login'));
const RoleSelect = lazy(() => import('./pages/RoleSelect'));
const ConnectApps = lazy(() => import('./pages/ConnectApps'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Inbox = lazy(() => import('./pages/Inbox'));
const CalendarPage = lazy(() => import('./pages/Calendar'));
const Automations = lazy(() => import('./pages/Automations'));
const Focus = lazy(() => import('./pages/Focus'));
const Tasks = lazy(() => import('./pages/Tasks'));
const ActivityPage = lazy(() => import('./pages/ActivityPage'));
const Settings = lazy(() => import('./pages/Settings'));

export default function App() {
  return (
    <AppProvider>
      <HashRouter>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/role" element={<RoleSelect />} />
            <Route path="/connect" element={<ConnectApps />} />
            <Route element={<DashboardLayout />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/inbox" element={<Inbox />} />
              <Route path="/calendar" element={<CalendarPage />} />
              <Route path="/automations" element={<Automations />} />
              <Route path="/focus" element={<Focus />} />
              <Route path="/tasks" element={<Tasks />} />
              <Route path="/activity" element={<ActivityPage />} />
              <Route path="/settings" element={<Settings />} />
            </Route>
          </Routes>
        </Suspense>
      </HashRouter>
    </AppProvider>
  );
}
