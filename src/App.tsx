import React, { useState } from 'react';
import LandingPage from './components/LandingPage';
import LoginPage from './components/LoginPage';
import Dashboard from './components/Dashboard';

type Page = 'landing' | 'login' | 'dashboard';
type UserRole = 'student' | 'faculty' | null;

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('landing');
  const [userRole, setUserRole] = useState<UserRole>(null);
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);

  const navigateToPage = (page: Page) => {
    setCurrentPage(page);
  };

  const handleLogin = (email: string, password: string, role: UserRole) => {
    // Simulate login
    setUser({ name: email.split('@')[0], email });
    setUserRole(role);
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    setUserRole(null);
    setCurrentPage('landing');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
      {currentPage === 'landing' && (
        <LandingPage onNavigate={navigateToPage} />
      )}
      {currentPage === 'login' && (
        <LoginPage onLogin={handleLogin} onNavigate={navigateToPage} />
      )}
      {currentPage === 'dashboard' && user && (
        <Dashboard 
          user={user} 
          userRole={userRole} 
          onLogout={handleLogout}
        />
      )}
    </div>
  );
}

export default App;