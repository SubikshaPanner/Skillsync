import React, { useState } from 'react';
import Sidebar from './dashboard/Sidebar';
import DailyTracker from './dashboard/DailyTracker';
import StreakTracker from './dashboard/StreakTracker';
import CodingPlatforms from './dashboard/CodingPlatforms';
import AIInsights from './dashboard/AIInsights';
import Profile from './dashboard/Profile';
import TopBar from './dashboard/TopBar';

interface DashboardProps {
  user: { name: string; email: string };
  userRole: 'student' | 'faculty' | null;
  onLogout: () => void;
}

type DashboardSection = 'home' | 'daily-tracker' | 'streak' | 'coding' | 'ai-insights' | 'profile';

const Dashboard: React.FC<DashboardProps> = ({ user, userRole, onLogout }) => {
  const [activeSection, setActiveSection] = useState<DashboardSection>('home');

  const renderContent = () => {
    switch (activeSection) {
      case 'daily-tracker':
        return <DailyTracker />;
      case 'streak':
        return <StreakTracker />;
      case 'coding':
        return <CodingPlatforms />;
      case 'ai-insights':
        return <AIInsights />;
      case 'profile':
        return <Profile user={user} userRole={userRole} />;
      default:
        return <DailyTracker />;
    }
  };

  return (
    <div className="flex h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
      <Sidebar 
        activeSection={activeSection} 
        setActiveSection={setActiveSection}
        userRole={userRole}
      />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopBar user={user} onLogout={onLogout} />
        
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;