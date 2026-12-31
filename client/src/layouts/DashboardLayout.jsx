import React, { useState, useEffect, Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import { FiWifiOff } from 'react-icons/fi';
import Sidebar from '../components/Sidebar.jsx';
import Navbar from '../components/Navbar.jsx';
import ErrorBoundary from '../components/ErrorBoundary.jsx';
import { PageLoader } from '../components/Skeleton.jsx';

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isOnline, setIsOnline] = useState(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return (
    <div className="dashboard-layout">
      {sidebarOpen && (
        <div
          className="sidebar-backdrop"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close sidebar overlay"
        />
      )}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="main-content">
        <Navbar onToggleSidebar={() => setSidebarOpen((prev) => !prev)} />
        {!isOnline && (
          <div className="offline-banner" role="alert">
            <FiWifiOff size={14} />
            <span>You are currently offline. Some live data and actions may be unavailable.</span>
          </div>
        )}
        <main style={{ flex: 1 }}>
          <ErrorBoundary>
            <Suspense fallback={<PageLoader label="Loading page..." />}>
              <Outlet />
            </Suspense>
          </ErrorBoundary>
        </main>
      </div>
    </div>
  );
}
