import React, { useState, useEffect } from 'react';
import { useUserData } from '../../hooks/useUserData';
import UserProfileSetup from './UserProfileSetup';
import ActivityTracker from './ActivityTracker';
import AIInsights from './AIInsights';
import { Brain, Target, Clock, TrendingUp, Activity, CheckCircle } from 'lucide-react';

const RealTimeDashboard: React.FC = () => {
  const { userProfile, activities, getPerformanceMetrics, getWeeklyTrends, loading } = useUserData();
  const [showProfileSetup, setShowProfileSetup] = useState(false);
  const [lastRefresh, setLastRefresh] = useState(new Date());

  useEffect(() => {
    if (!userProfile && !loading) {
      setShowProfileSetup(true);
    }
  }, [userProfile, loading]);

  const handleProfileComplete = () => {
    setShowProfileSetup(false);
  };

  const handleActivityAdded = () => {
    setLastRefresh(new Date());
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
            <Brain className="h-8 w-8 text-white" />
          </div>
          <p className="text-gray-600">Loading your personalized dashboard...</p>
        </div>
      </div>
    );
  }

  if (showProfileSetup) {
    return <UserProfileSetup onComplete={handleProfileComplete} />;
  }

  const metrics = getPerformanceMetrics('week');
  const trends = getWeeklyTrends();
  const recentActivities = activities.slice(-5).reverse();

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50">
      {/* Header Stats */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-pink-100 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
                Welcome back, {userProfile?.name?.split(' ')[0] || 'Student'}! 👋
              </h1>
              <p className="text-gray-600">Track your progress and achieve your learning goals</p>
            </div>
            <div className="text-right text-sm text-gray-500">
              <p>Last updated: {lastRefresh.toLocaleTimeString()}</p>
              <p>{activities.length} activities logged</p>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl p-4 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm">Total Hours</p>
                  <p className="text-2xl font-bold">{metrics?.totalHours?.toFixed(1) || '0.0'}h</p>
                </div>
                <Clock className="h-8 w-8 text-blue-200" />
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-2xl p-4 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100 text-sm">Consistency</p>
                  <p className="text-2xl font-bold">{metrics?.consistencyScore?.toFixed(0) || '0'}%</p>
                </div>
                <Target className="h-8 w-8 text-green-200" />
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-2xl p-4 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-100 text-sm">Peak Time</p>
                  <p className="text-2xl font-bold">{metrics?.peakPerformanceTime || '--:--'}</p>
                </div>
                <TrendingUp className="h-8 w-8 text-purple-200" />
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-2xl p-4 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-orange-100 text-sm">This Week</p>
                  <p className="text-2xl font-bold">{recentActivities.length}</p>
                </div>
                <Activity className="h-8 w-8 text-orange-200" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto p-6">
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Recent Activities */}
          <div className="xl:col-span-1">
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 border border-pink-100">
              <div className="flex items-center space-x-3 mb-6">
                <Activity className="h-6 w-6 text-pink-500" />
                <h3 className="text-xl font-bold text-gray-800">Recent Activities</h3>
              </div>

              {recentActivities.length === 0 ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-gradient-to-r from-gray-200 to-gray-300 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Activity className="h-8 w-8 text-gray-500" />
                  </div>
                  <p className="text-gray-600 mb-4">No activities yet</p>
                  <p className="text-sm text-gray-500">Start tracking your learning to see your progress here</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {recentActivities.map((activity) => (
                    <div key={activity.id} className="flex items-center space-x-3 p-3 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl">
                      <div className="w-10 h-10 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full flex items-center justify-center">
                        <span className="text-white text-sm font-bold">
                          {activity.category.charAt(0).toUpperCase()}
                        </span>
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-gray-800">{activity.topic}</p>
                        <p className="text-sm text-gray-600">
                          {activity.duration} min • {activity.difficulty} • {activity.mood}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-800">
                          {activity.timestamp.toLocaleDateString()}
                        </p>
                        <p className="text-xs text-gray-500">
                          {activity.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Goals Progress */}
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 border border-pink-100 mt-6">
              <div className="flex items-center space-x-3 mb-6">
                <CheckCircle className="h-6 w-6 text-green-500" />
                <h3 className="text-xl font-bold text-gray-800">Weekly Goal</h3>
              </div>

              {userProfile?.targetHoursPerWeek ? (
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700">Progress</span>
                    <span className="text-sm text-gray-600">
                      {metrics?.totalHours?.toFixed(1) || '0.0'} / {userProfile.targetHoursPerWeek} hours
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className="bg-gradient-to-r from-pink-500 to-purple-500 h-3 rounded-full transition-all duration-500"
                      style={{
                        width: `${Math.min(100, ((metrics?.totalHours || 0) / userProfile.targetHoursPerWeek) * 100)}%`
                      }}
                    ></div>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    {((metrics?.totalHours || 0) / userProfile.targetHoursPerWeek * 100).toFixed(0)}% complete
                  </p>
                </div>
              ) : (
                <div className="text-center py-4">
                  <p className="text-gray-600 text-sm">Set your weekly goal in profile settings</p>
                </div>
              )}
            </div>
          </div>

          {/* AI Insights */}
          <div className="xl:col-span-2">
            <AIInsights />
          </div>
        </div>
      </div>

      {/* Activity Tracker */}
      <ActivityTracker onActivityAdded={handleActivityAdded} />
    </div>
  );
};

export default RealTimeDashboard;

