import React from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { AdminAuthProvider } from './context/AdminAuthContext';
import { LanguageProvider } from './context/LanguageContext';
import { ProfilesProvider } from './context/ProfilesContext';
import { AdminQuickAccess } from './components/AdminQuickAccess';
import { Navbar } from './components/Navbar';
import { HomePage } from './pages/HomePage';
import { FeedPage } from './pages/FeedPage';
import { AdminPage } from './pages/AdminPage';

const AnimatedRoutes: React.FC = () => {
  const location = useLocation();
  return (
    <AnimatePresence initial={false}>
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<HomePage />} />
        <Route path="/profiles" element={<FeedPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
};

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <AdminAuthProvider>
          <ProfilesProvider>
            <BrowserRouter>
              <div className="min-h-screen bg-[#FFF8EF] text-[#2D1419]">
                <Navbar />
                <AnimatedRoutes />
                <AdminQuickAccess />
              </div>
            </BrowserRouter>
          </ProfilesProvider>
        </AdminAuthProvider>
      </LanguageProvider>
    </MotionConfig>
  );
}

export default App;
