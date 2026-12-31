import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.jsx';
import { ToastProvider } from './context/ToastContext.jsx';
import ErrorBoundary from './components/ErrorBoundary.jsx';
import { PageLoader } from './components/Skeleton.jsx';

import DashboardLayout from './layouts/DashboardLayout.jsx';
import AuthLayout from './layouts/AuthLayout.jsx';

// Route-level code splitting (keeps heavy Leaflet & Transformers.js/WASM out of initial bundle)
const DashboardPage = lazy(() => import('./pages/DashboardPage.jsx'));
const ReportIssuePage = lazy(() => import('./pages/ReportIssuePage.jsx'));
const AllIssuesPage = lazy(() => import('./pages/AllIssuesPage.jsx'));
const IssueDetailPage = lazy(() => import('./pages/IssueDetailPage.jsx'));
const NearbyIssuesPage = lazy(() => import('./pages/NearbyIssuesPage.jsx'));
const MyReportsPage = lazy(() => import('./pages/MyReportsPage.jsx'));
const DepartmentOverviewPage = lazy(() => import('./pages/DepartmentOverviewPage.jsx'));
const SuperAdminPage = lazy(() => import('./pages/SuperAdminPage.jsx'));
const ProfilePage = lazy(() => import('./pages/ProfilePage.jsx'));
const LoginPage = lazy(() => import('./pages/LoginPage.jsx'));
const SignupPage = lazy(() => import('./pages/SignupPage.jsx'));

export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <AuthProvider>
          <ToastProvider>
            <Suspense fallback={<PageLoader label="Loading CivicConnect..." />}>
              <Routes>
                {/* Auth Routes */}
                <Route element={<AuthLayout />}>
                  <Route path="/login" element={<LoginPage />} />
                  <Route path="/signup" element={<SignupPage />} />
                </Route>

                {/* Dashboard / Main Platform Routes */}
                <Route element={<DashboardLayout />}>
                  <Route path="/" element={<Navigate to="/dashboard" replace />} />
                  <Route path="/dashboard" element={<DashboardPage />} />
                  <Route path="/report" element={<ReportIssuePage />} />
                  <Route path="/issues" element={<AllIssuesPage />} />
                  <Route path="/issues/:id" element={<IssueDetailPage />} />
                  <Route path="/map" element={<NearbyIssuesPage />} />
                  <Route path="/my-reports" element={<MyReportsPage />} />

                  {/* Department Admin Routes */}
                  <Route path="/department-overview" element={<DepartmentOverviewPage />} />
                  <Route path="/manage-issues" element={<DepartmentOverviewPage />} />

                  {/* Super Admin Routes */}
                  <Route path="/admin/departments" element={<SuperAdminPage />} />
                  <Route path="/admin/users" element={<SuperAdminPage />} />
                  <Route path="/admin/analytics" element={<SuperAdminPage />} />

                  {/* Profile & Settings */}
                  <Route path="/profile" element={<ProfilePage />} />
                </Route>

                {/* Catch-all redirect */}
                <Route path="*" element={<Navigate to="/dashboard" replace />} />
              </Routes>
            </Suspense>
          </ToastProvider>
        </AuthProvider>
      </BrowserRouter>
    </ErrorBoundary>
  );
}
