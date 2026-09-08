import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { RootLayout } from '../layouts/RootLayout';
import { ProtectedRoute } from './ProtectedRoute';

import { LoginPage } from '../pages/auth/LoginPage';
import { RegisterPage } from '../pages/auth/RegisterPage';
import { ForgotPasswordPage } from '../pages/auth/ForgotPasswordPage';
import { ProblemListPage } from '../pages/problems/ProblemListPage';
import { ProblemDetailPage } from '../pages/problems/ProblemDetailPage';
import { DashboardPage } from '../pages/dashboard/DashboardPage';
import { LeaderboardPage } from '../pages/leaderboard/LeaderboardPage';
import { ProfilePage } from '../pages/profile/ProfilePage';
import { AdminDashboardPage } from '../pages/admin/AdminDashboardPage';
import { ContestListPage } from '../pages/contests/ContestListPage';
import { ContestDetailPage } from '../pages/contests/ContestDetailPage';
import { NotFoundPage } from '../pages/NotFoundPage';

import { CertificateVerifyPage } from '../pages/certificate/CertificateVerifyPage';
import { LandingPage } from '../pages/landing/LandingPage';

export const AppRoutes: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<RootLayout />}>
        {/* Default Landing Page as Root */}
        <Route index element={<LandingPage />} />

        {/* Pre-Login Interactive Showcase Routes */}
        <Route path="welcome" element={<LandingPage />} />
        <Route path="landing" element={<LandingPage />} />

        {/* Public Auth Routes */}
        <Route path="login" element={<LoginPage />} />
        <Route path="register" element={<RegisterPage />} />
        <Route path="forgot-password" element={<ForgotPasswordPage />} />

        {/* Problem Routes */}
        <Route path="problems" element={<ProblemListPage />} />
        <Route path="problems/:id" element={<ProblemDetailPage />} />

        {/* Contest Routes */}
        <Route path="contests" element={<ContestListPage />} />
        <Route
          path="contests/:id"
          element={
            <ProtectedRoute>
              <ContestDetailPage />
            </ProtectedRoute>
          }
        />

        {/* Public Leaderboard Route */}
        <Route path="leaderboard" element={<LeaderboardPage />} />

        {/* Certificate Verification Routes */}
        <Route path="certificate" element={<CertificateVerifyPage />} />
        <Route path="certificate/verify/:certId" element={<CertificateVerifyPage />} />

        {/* Protected Dashboard & User Routes */}
        <Route
          path="dashboard"
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="profile"
          element={
            <ProtectedRoute>
              <ProfilePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="admin"
          element={
            <ProtectedRoute requireAdmin={true}>
              <AdminDashboardPage />
            </ProtectedRoute>
          }
        />

        {/* 404 Fallback */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
};
