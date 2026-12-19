
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import { AuthProvider, useAuth } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';

import InterviewLobby from './pages/InterviewLobby';
import CompanySelection from './pages/CompanySelection';
import AIInterviewRoom from './pages/AIInterviewRoom';
import CodingProblems from './pages/CodingProblems';

import EmotionDetection from './pages/EmotionDetection';
import ResumeUpload from './pages/ResumeUpload';
import ResumeAnalysis from './pages/ResumeAnalysis';
import ConfidenceAnalysis from './pages/ConfidenceAnalysis';
import Roadmap from './pages/Roadmap';
import JobMatching from './pages/JobMatching';

import SkillGapAnalyzer from './pages/SkillGapAnalyzer';

function AppRoutes() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-screen gap-3 text-gray-500">
        <div className="w-6 h-6 border-2 border-purple-500/30 border-t-purple-500 rounded-full loader-spin" />
        <span>Loading InterviewX AI...</span>
      </div>
    );
  }

  return (
    <Routes>
      {/* Authentication */}
      <Route
        path="/"
        element={user ? <Navigate to="/dashboard" replace /> : <Login />}
      />

      <Route
        path="/register"
        element={user ? <Navigate to="/dashboard" replace /> : <Register />}
      />

      {/* Main Dashboard */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      {/* Interview Modules */}
      <Route
        path="/ai-interview"
        element={
          <ProtectedRoute>
            <InterviewLobby />
          </ProtectedRoute>
        }
      />

      <Route
        path="/ai-interview/:roundType"
        element={
          <ProtectedRoute>
            <AIInterviewRoom />
          </ProtectedRoute>
        }
      />

      <Route
        path="/company-prep"
        element={
          <ProtectedRoute>
            <CompanySelection />
          </ProtectedRoute>
        }
      />

      {/* Coding */}
      <Route
        path="/coding"
        element={
          <ProtectedRoute>
            <CodingProblems />
          </ProtectedRoute>
        }
      />

      {/* Resume */}
      <Route
        path="/resume"
        element={
          <ProtectedRoute>
            <ResumeUpload />
          </ProtectedRoute>
        }
      />

      <Route
        path="/resume/:id/analysis"
        element={
          <ProtectedRoute>
            <ResumeAnalysis />
          </ProtectedRoute>
        }
      />

      {/* AI Analysis */}
      <Route
        path="/emotion"
        element={
          <ProtectedRoute>
            <EmotionDetection />
          </ProtectedRoute>
        }
      />

      <Route
        path="/confidence"
        element={
          <ProtectedRoute>
            <ConfidenceAnalysis />
          </ProtectedRoute>
        }
      />

      {/* Career Development */}
      <Route
        path="/roadmap"
        element={
          <ProtectedRoute>
            <Roadmap />
          </ProtectedRoute>
        }
      />

      <Route
        path="/job-matching"
        element={
          <ProtectedRoute>
            <JobMatching />
          </ProtectedRoute>
        }
      />

      {/* Our New Feature */}
      <Route
        path="/skill-gap"
        element={
          <ProtectedRoute>
            <SkillGapAnalyzer />
          </ProtectedRoute>
        }
      />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}
