import React, { useState } from 'react';
import { Bell, Search, LogOut, Settings, Moon, Sun } from 'lucide-react';

interface TopBarProps {
  user: { name: string; email: string };
  onLogout: () => void;
}

const TopBar: React.FC<TopBarProps> = ({ user, onLogout }) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const notifications = [
    { id: 1, message: "Great job! You've maintained a 7-day streak 🔥", time: "2 min ago", type: "success" },
    { id: 2, message: "Reminder: Complete your afternoon coding practice", time: "1 hour ago", type: "reminder" },
    { id: 3, message: "AI Suggestion: Focus more on Data Structures this week", time: "3 hours ago", type: "ai" },
  ];

  return (
    <div className="bg-white/80 backdrop-blur-md border-b border-pink-100 px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Search Bar */}
        <div className="flex-1 max-w-md">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search tasks, insights, or platforms..."
              className="w-full pl-10 pr-4 py-2 bg-white/50 border border-pink-100 rounded-2xl focus:border-pink-300 focus:ring-2 focus:ring-pink-100 transition-all duration-200 outline-none"
            />
          </div>
        </div>

        {/* Right Side Actions */}
        <div className="flex items-center space-x-4">
          {/* Theme Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 text-gray-600 hover:text-pink-500 hover:bg-pink-50 rounded-xl transition-all duration-200"
          >
            {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-2 text-gray-600 hover:text-pink-500 hover:bg-pink-50 rounded-xl transition-all duration-200 relative"
            >
              <Bell className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse"></span>
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-2xl border border-pink-100 z-50">
                <div className="p-4 border-b border-pink-100">
                  <h3 className="font-semibold text-gray-800">Notifications</h3>
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {notifications.map((notification) => (
                    <div key={notification.id} className="p-4 border-b border-pink-50 hover:bg-pink-50 transition-colors duration-200">
                      <p className="text-sm text-gray-800 mb-1">{notification.message}</p>
                      <p className="text-xs text-gray-500">{notification.time}</p>
                    </div>
                  ))}
                </div>
                <div className="p-4">
                  <button className="w-full text-center text-pink-500 hover:text-pink-600 text-sm font-medium">
                    View all notifications
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Profile Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowProfile(!showProfile)}
              className="flex items-center space-x-3 p-2 hover:bg-pink-50 rounded-2xl transition-all duration-200"
            >
              <div className="w-8 h-8 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full flex items-center justify-center">
                <span className="text-white font-semibold text-sm">
                  {user.name.charAt(0).toUpperCase()}
                </span>
              </div>
              <div className="hidden md:block text-left">
                <p className="text-sm font-medium text-gray-800 capitalize">{user.name}</p>
                <p className="text-xs text-gray-500">Student</p>
              </div>
            </button>

            {showProfile && (
              <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-2xl border border-pink-100 z-50">
                <div className="p-4 border-b border-pink-100">
                  <p className="font-semibold text-gray-800 capitalize">{user.name}</p>
                  <p className="text-sm text-gray-500">{user.email}</p>
                </div>
                <div className="py-2">
                  <button className="w-full px-4 py-2 text-left text-gray-700 hover:bg-pink-50 flex items-center space-x-3 transition-colors duration-200">
                    <Settings className="h-4 w-4" />
                    <span>Settings</span>
                  </button>
                  <button
                    onClick={onLogout}
                    className="w-full px-4 py-2 text-left text-red-600 hover:bg-red-50 flex items-center space-x-3 transition-colors duration-200"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Logout</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopBar;