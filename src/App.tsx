import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth, AuthProvider } from './contexts/AuthContext';
import { LoginForm } from './components/Auth/LoginForm';
import { Layout } from './components/Layout/Layout';
import { AdminDashboard } from './components/Dashboard/AdminDashboard';
import { MentorDashboard } from './components/Dashboard/MentorDashboard';
import { MenteeDashboard } from './components/Dashboard/MenteeDashboard';
import { MentorDirectory } from './components/MentorDirectory/MentorDirectory';
import { ProfilePage } from './components/Profile/ProfilePage';
import { AnalyticsPage } from './components/Admin/AnalyticsPage';
import { UserManagementPage } from './components/Admin/UserManagementPage';
import { ProjectManagementPage } from './components/Admin/ProjectManagementPage';
import { MyMentees } from './components/Mentor/MyMentees';
import { MyReviews } from './components/Mentor/MyReviews';
import { MentorProjects } from './components/Mentor/MentorProjects';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!user) {
    return <LoginForm />;
  }

  return <Layout>{children}</Layout>;
}

function DashboardRoute() {
  const { user } = useAuth();
  
  if (!user) return null;
  
  if (user.role === 'admin') return <AdminDashboard />;
  if (user.role === 'mentor') return <MentorDashboard />;
  return <MenteeDashboard />;
}

function AppContent() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<LoginForm />} />
        
        {/* Protected Routes */}
        <Route path="/" element={<ProtectedRoute><Navigate to="/dashboard" replace /></ProtectedRoute>} />
        <Route path="/dashboard" element={<ProtectedRoute><DashboardRoute /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
        <Route path="/mentors" element={<ProtectedRoute><MentorDirectory /></ProtectedRoute>} />
        
        {/* Admin Routes */}
        <Route path="/analytics" element={<ProtectedRoute><AnalyticsPage /></ProtectedRoute>} />
        <Route path="/users" element={<ProtectedRoute><UserManagementPage /></ProtectedRoute>} />
        <Route path="/projects" element={<ProtectedRoute><ProjectManagementPage /></ProtectedRoute>} />
        
        {/* Mentor Routes */}
        <Route path="/mentees" element={<ProtectedRoute><MyMentees /></ProtectedRoute>} />
        <Route path="/reviews" element={<ProtectedRoute><MyReviews /></ProtectedRoute>} />
        <Route path="/mentor-projects" element={<ProtectedRoute><MentorProjects /></ProtectedRoute>} />
        
        {/* Placeholder Routes */}
        <Route path="/sessions" element={
          <ProtectedRoute>
            <div className="bg-white rounded-xl p-8 border border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">My Sessions</h2>
              <p className="text-gray-600">Session management interface coming soon...</p>
            </div>
          </ProtectedRoute>
        } />
        
        <Route path="/feedback" element={
          <ProtectedRoute>
            <div className="bg-white rounded-xl p-8 border border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Feedback</h2>
              <p className="text-gray-600">Feedback management interface coming soon...</p>
            </div>
          </ProtectedRoute>
        } />
        
        <Route path="/settings" element={
          <ProtectedRoute>
            <div className="bg-white rounded-xl p-8 border border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Settings</h2>
              <p className="text-gray-600">Settings and preferences interface coming soon...</p>
            </div>
          </ProtectedRoute>
        } />
        
        {/* Catch all route */}
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </Router>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;