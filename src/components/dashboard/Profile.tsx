import React, { useState } from 'react';
import { User, Mail, Calendar, Target, Settings, Bell, Shield, Palette, Camera, Award } from 'lucide-react';

interface ProfileProps {
  user: { name: string; email: string };
  userRole: 'student' | 'faculty' | null;
}

const Profile: React.FC<ProfileProps> = ({ user, userRole }) => {
  const [activeTab, setActiveTab] = useState('profile');
  const [profileData, setProfileData] = useState({
    name: user.name,
    email: user.email,
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
    bio: 'Passionate computer science student preparing for software engineering interviews',
    goal: 'Software Engineer at FAANG',
    joinDate: '2024-01-15',
    avatar: null as string | null
  });

  const [preferences, setPreferences] = useState({
    notifications: true,
    emailUpdates: true,
    darkMode: false,
    language: 'English',
    timezone: 'PST'
  });

  const stats = [
    { label: 'Total Tasks', value: '156', icon: '📝', color: 'from-blue-400 to-blue-600' },
    { label: 'Current Streak', value: '7 days', icon: '🔥', color: 'from-orange-400 to-red-500' },
    { label: 'Hours Studied', value: '89', icon: '📚', color: 'from-green-400 to-green-600' },
    { label: 'Achievements', value: '12', icon: '🏆', color: 'from-purple-400 to-purple-600' },
  ];

  const achievements = [
    { title: 'First Week', description: 'Completed your first week', icon: '🌱', earned: true, date: '2024-01-22' },
    { title: 'Streak Master', description: '7-day streak achieved', icon: '🔥', earned: true, date: '2024-01-28' },
    { title: 'Coding Warrior', description: '50 problems solved', icon: '⚔️', earned: true, date: '2024-02-05' },
    { title: 'Study Champion', description: '100 hours studied', icon: '📚', earned: false, date: null },
    { title: 'Goal Crusher', description: 'Achieved monthly goal', icon: '🎯', earned: true, date: '2024-01-31' },
    { title: 'Consistency King', description: '30-day streak', icon: '👑', earned: false, date: null },
  ];

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setProfileData({ ...profileData, avatar: e.target?.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const renderProfileTab = () => (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Profile Info */}
      <div className="lg:col-span-2 space-y-6">
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 border border-pink-100">
          <h3 className="text-xl font-bold text-gray-800 mb-6">Personal Information</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
              <input
                type="text"
                value={profileData.name}
                onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                className="w-full px-4 py-3 border border-pink-200 rounded-2xl focus:border-pink-400 focus:ring-2 focus:ring-pink-100 outline-none"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <input
                type="email"
                value={profileData.email}
                onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                className="w-full px-4 py-3 border border-pink-200 rounded-2xl focus:border-pink-400 focus:ring-2 focus:ring-pink-100 outline-none"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
              <input
                type="tel"
                value={profileData.phone}
                onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                className="w-full px-4 py-3 border border-pink-200 rounded-2xl focus:border-pink-400 focus:ring-2 focus:ring-pink-100 outline-none"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
              <input
                type="text"
                value={profileData.location}
                onChange={(e) => setProfileData({ ...profileData, location: e.target.value })}
                className="w-full px-4 py-3 border border-pink-200 rounded-2xl focus:border-pink-400 focus:ring-2 focus:ring-pink-100 outline-none"
              />
            </div>
          </div>
          
          <div className="mt-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">Bio</label>
            <textarea
              value={profileData.bio}
              onChange={(e) => setProfileData({ ...profileData, bio: e.target.value })}
              rows={3}
              className="w-full px-4 py-3 border border-pink-200 rounded-2xl focus:border-pink-400 focus:ring-2 focus:ring-pink-100 outline-none resize-none"
            />
          </div>
          
          <div className="mt-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">Current Goal</label>
            <input
              type="text"
              value={profileData.goal}
              onChange={(e) => setProfileData({ ...profileData, goal: e.target.value })}
              className="w-full px-4 py-3 border border-pink-200 rounded-2xl focus:border-pink-400 focus:ring-2 focus:ring-pink-100 outline-none"
            />
          </div>
          
          <div className="mt-6 flex justify-end">
            <button className="px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-2xl hover:shadow-lg transition-all duration-300">
              Save Changes
            </button>
          </div>
        </div>

        {/* Statistics */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 border border-purple-100">
          <h3 className="text-xl font-bold text-gray-800 mb-6">Your Statistics</h3>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((stat, index) => (
              <div key={index} className={`p-4 rounded-2xl bg-gradient-to-r ${stat.color} text-white text-center`}>
                <div className="text-2xl mb-2">{stat.icon}</div>
                <div className="text-2xl font-bold">{stat.value}</div>
                <div className="text-sm opacity-90">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Profile Card */}
      <div className="space-y-6">
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 border border-blue-100">
          <div className="text-center">
            <div className="relative inline-block mb-4">
              {profileData.avatar ? (
                <img
                  src={profileData.avatar}
                  alt="Profile"
                  className="w-24 h-24 rounded-3xl object-cover"
                />
              ) : (
                <div className="w-24 h-24 bg-gradient-to-r from-pink-400 to-purple-400 rounded-3xl flex items-center justify-center text-white text-3xl font-bold">
                  {profileData.name.charAt(0).toUpperCase()}
                </div>
              )}
              <label className="absolute -bottom-2 -right-2 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center cursor-pointer hover:bg-blue-600 transition-colors">
                <Camera className="h-4 w-4 text-white" />
                <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
              </label>
            </div>
            
            <h3 className="text-xl font-bold text-gray-800 capitalize">{profileData.name}</h3>
            <p className="text-gray-600 mb-2">{userRole}</p>
            <p className="text-sm text-gray-500 mb-4">{profileData.location}</p>
            
            <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-2xl p-4 border border-pink-200">
              <div className="flex items-center space-x-2 mb-2">
                <Target className="h-4 w-4 text-pink-500" />
                <span className="text-sm font-medium text-gray-700">Current Goal</span>
              </div>
              <p className="text-sm text-gray-600">{profileData.goal}</p>
            </div>
            
            <div className="mt-4 text-sm text-gray-500 flex items-center justify-center space-x-2">
              <Calendar className="h-4 w-4" />
              <span>Joined {new Date(profileData.joinDate).toLocaleDateString()}</span>
            </div>
          </div>
        </div>

        {/* Achievements Preview */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 border border-yellow-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-gray-800">Recent Achievements</h3>
            <Award className="h-5 w-5 text-yellow-500" />
          </div>
          
          <div className="space-y-3">
            {achievements.filter(a => a.earned).slice(0, 3).map((achievement, index) => (
              <div key={index} className="flex items-center space-x-3 p-2 rounded-xl bg-yellow-50 border border-yellow-200">
                <span className="text-lg">{achievement.icon}</span>
                <div className="flex-1">
                  <h4 className="text-sm font-medium text-gray-800">{achievement.title}</h4>
                  <p className="text-xs text-gray-600">{achievement.description}</p>
                </div>
              </div>
            ))}
          </div>
          
          <button
            onClick={() => setActiveTab('achievements')}
            className="w-full mt-4 p-2 text-yellow-600 hover:text-yellow-700 text-sm font-medium border border-yellow-200 rounded-xl hover:bg-yellow-50 transition-all duration-200"
          >
            View All Achievements
          </button>
        </div>
      </div>
    </div>
  );

  const renderAchievementsTab = () => (
    <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 border border-purple-100">
      <div className="flex items-center space-x-3 mb-6">
        <Award className="h-8 w-8 text-purple-500" />
        <h2 className="text-2xl font-bold text-gray-800">Achievements</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {achievements.map((achievement, index) => (
          <div
            key={index}
            className={`p-6 rounded-3xl border-2 transition-all duration-300 ${
              achievement.earned
                ? 'border-green-200 bg-green-50 hover:shadow-lg'
                : 'border-gray-200 bg-gray-50 opacity-60'
            }`}
          >
            <div className="text-center">
              <div className={`text-4xl mb-4 ${achievement.earned ? '' : 'grayscale'}`}>
                {achievement.icon}
              </div>
              <h3 className={`font-bold mb-2 ${achievement.earned ? 'text-gray-800' : 'text-gray-500'}`}>
                {achievement.title}
              </h3>
              <p className={`text-sm mb-4 ${achievement.earned ? 'text-gray-600' : 'text-gray-400'}`}>
                {achievement.description}
              </p>
              {achievement.earned && achievement.date && (
                <div className="flex items-center justify-center space-x-2 text-xs text-green-600">
                  <Calendar className="h-3 w-3" />
                  <span>Earned {new Date(achievement.date).toLocaleDateString()}</span>
                </div>
              )}
              {!achievement.earned && (
                <div className="text-xs text-gray-500">🔒 Locked</div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderSettingsTab = () => (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 border border-blue-100">
        <div className="flex items-center space-x-3 mb-6">
          <Bell className="h-6 w-6 text-blue-500" />
          <h3 className="text-xl font-bold text-gray-800">Notifications</h3>
        </div>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-gray-800">Push Notifications</h4>
              <p className="text-sm text-gray-600">Receive alerts for tasks and reminders</p>
            </div>
            <input
              type="checkbox"
              checked={preferences.notifications}
              onChange={(e) => setPreferences({ ...preferences, notifications: e.target.checked })}
              className="rounded border-gray-300 text-blue-500 focus:ring-blue-500"
            />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-gray-800">Email Updates</h4>
              <p className="text-sm text-gray-600">Weekly progress reports and insights</p>
            </div>
            <input
              type="checkbox"
              checked={preferences.emailUpdates}
              onChange={(e) => setPreferences({ ...preferences, emailUpdates: e.target.checked })}
              className="rounded border-gray-300 text-blue-500 focus:ring-blue-500"
            />
          </div>
        </div>
      </div>
      
      <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 border border-green-100">
        <div className="flex items-center space-x-3 mb-6">
          <Palette className="h-6 w-6 text-green-500" />
          <h3 className="text-xl font-bold text-gray-800">Preferences</h3>
        </div>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Language</label>
            <select
              value={preferences.language}
              onChange={(e) => setPreferences({ ...preferences, language: e.target.value })}
              className="w-full px-4 py-2 border border-green-200 rounded-xl focus:border-green-400 outline-none"
            >
              <option>English</option>
              <option>Spanish</option>
              <option>French</option>
              <option>German</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Timezone</label>
            <select
              value={preferences.timezone}
              onChange={(e) => setPreferences({ ...preferences, timezone: e.target.value })}
              className="w-full px-4 py-2 border border-green-200 rounded-xl focus:border-green-400 outline-none"
            >
              <option>PST</option>
              <option>EST</option>
              <option>GMT</option>
              <option>IST</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'achievements', label: 'Achievements', icon: Award },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="space-y-6">
      {/* Tab Navigation */}
      <div className="flex space-x-1 bg-white/80 backdrop-blur-sm rounded-2xl p-1 border border-pink-100 w-fit">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-6 py-3 rounded-xl transition-all duration-300 ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white shadow-lg'
                  : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
              }`}
            >
              <Icon className="h-5 w-5" />
              <span className="font-medium">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <div>
        {activeTab === 'profile' && renderProfileTab()}
        {activeTab === 'achievements' && renderAchievementsTab()}
        {activeTab === 'settings' && renderSettingsTab()}
      </div>
    </div>
  );
};

export default Profile;