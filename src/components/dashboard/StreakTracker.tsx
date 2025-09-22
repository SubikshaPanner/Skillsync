import React, { useState } from 'react';
import { Calendar, Flame, Trophy, Target, TrendingUp, Award } from 'lucide-react';

interface StreakDay {
  date: string;
  completed: boolean;
  tasksCount: number;
  categories: string[];
}

const StreakTracker: React.FC = () => {
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());
  const [selectedYear] = useState(new Date().getFullYear());

  // Mock data for streak tracking
  const streakData: StreakDay[] = [
    { date: '2025-01-01', completed: true, tasksCount: 5, categories: ['Coding', 'Study'] },
    { date: '2025-01-02', completed: true, tasksCount: 4, categories: ['Coding', 'Aptitude'] },
    { date: '2025-01-03', completed: true, tasksCount: 6, categories: ['Study', 'Reading'] },
    { date: '2025-01-04', completed: true, tasksCount: 3, categories: ['Coding'] },
    { date: '2025-01-05', completed: true, tasksCount: 7, categories: ['Coding', 'Study', 'Project'] },
    { date: '2025-01-06', completed: true, tasksCount: 4, categories: ['Aptitude', 'Reading'] },
    { date: '2025-01-07', completed: true, tasksCount: 5, categories: ['Coding', 'Study'] },
    { date: '2025-01-08', completed: false, tasksCount: 0, categories: [] },
    { date: '2025-01-09', completed: true, tasksCount: 6, categories: ['Coding', 'Study', 'Project'] },
    { date: '2025-01-10', completed: true, tasksCount: 4, categories: ['Study', 'Reading'] },
  ];

  const currentStreak = 7;
  const bestStreak = 15;
  const totalDays = streakData.filter(day => day.completed).length;
  const weeklyGoal = 7;
  const monthlyGoal = 25;

  // Generate calendar days
  const generateCalendarDays = () => {
    const firstDay = new Date(selectedYear, selectedMonth, 1);
    const lastDay = new Date(selectedYear, selectedMonth + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];

    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }

    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const dateString = `${selectedYear}-${String(selectedMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      const dayData = streakData.find(d => d.date === dateString);
      days.push({
        day,
        date: dateString,
        data: dayData
      });
    }

    return days;
  };

  const calendarDays = generateCalendarDays();
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const achievements = [
    { id: 1, title: 'First Streak', description: 'Complete your first 3-day streak', icon: '🌱', earned: true },
    { id: 2, title: 'Week Warrior', description: 'Maintain a 7-day streak', icon: '💪', earned: true },
    { id: 3, title: 'Coding Master', description: 'Complete 50 coding tasks', icon: '💻', earned: true },
    { id: 4, title: 'Study Champion', description: 'Study for 100+ hours', icon: '📚', earned: false },
    { id: 5, title: 'Consistency King', description: 'Maintain a 30-day streak', icon: '👑', earned: false },
    { id: 6, title: 'Goal Crusher', description: 'Exceed weekly goals 4 times', icon: '🎯', earned: false },
  ];

  const leaderboard = [
    { rank: 1, name: 'Alex Chen', streak: 23, avatar: '👨‍💻' },
    { rank: 2, name: 'Sarah Kim', streak: 19, avatar: '👩‍🎓' },
    { rank: 3, name: 'You', streak: 7, avatar: '🧑‍💼', isUser: true },
    { rank: 4, name: 'Mike Johnson', streak: 12, avatar: '👨‍🔬' },
    { rank: 5, name: 'Emma Davis', streak: 9, avatar: '👩‍💻' },
  ];

  return (
    <div className="space-y-6">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-gradient-to-r from-orange-400 to-red-500 rounded-3xl p-6 text-white hover:shadow-xl transition-all duration-300">
          <div className="flex items-center justify-between mb-4">
            <Flame className="h-8 w-8" />
            <span className="text-3xl">🔥</span>
          </div>
          <h3 className="text-lg font-semibold mb-1">Current Streak</h3>
          <p className="text-3xl font-bold">{currentStreak} days</p>
        </div>

        <div className="bg-gradient-to-r from-purple-400 to-pink-500 rounded-3xl p-6 text-white hover:shadow-xl transition-all duration-300">
          <div className="flex items-center justify-between mb-4">
            <Trophy className="h-8 w-8" />
            <span className="text-3xl">🏆</span>
          </div>
          <h3 className="text-lg font-semibold mb-1">Best Streak</h3>
          <p className="text-3xl font-bold">{bestStreak} days</p>
        </div>

        <div className="bg-gradient-to-r from-blue-400 to-purple-500 rounded-3xl p-6 text-white hover:shadow-xl transition-all duration-300">
          <div className="flex items-center justify-between mb-4">
            <Target className="h-8 w-8" />
            <span className="text-3xl">📊</span>
          </div>
          <h3 className="text-lg font-semibold mb-1">This Month</h3>
          <p className="text-3xl font-bold">{totalDays}/{monthlyGoal}</p>
        </div>

        <div className="bg-gradient-to-r from-green-400 to-blue-500 rounded-3xl p-6 text-white hover:shadow-xl transition-all duration-300">
          <div className="flex items-center justify-between mb-4">
            <TrendingUp className="h-8 w-8" />
            <span className="text-3xl">📈</span>
          </div>
          <h3 className="text-lg font-semibold mb-1">Success Rate</h3>
          <p className="text-3xl font-bold">78%</p>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Calendar */}
        <div className="xl:col-span-2 bg-white/80 backdrop-blur-sm rounded-3xl p-6 border border-pink-100">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <Calendar className="h-8 w-8 text-pink-500" />
              <h2 className="text-2xl font-bold text-gray-800">Streak Calendar</h2>
            </div>
            <select
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(parseInt(e.target.value))}
              className="px-4 py-2 border border-pink-200 rounded-xl focus:border-pink-400 focus:ring-2 focus:ring-pink-100 outline-none"
            >
              {monthNames.map((month, index) => (
                <option key={index} value={index}>{month} {selectedYear}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-7 gap-2 mb-4">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <div key={day} className="text-center font-medium text-gray-500 py-2">
                {day}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-2">
            {calendarDays.map((day, index) => (
              <div
                key={index}
                className={`aspect-square flex items-center justify-center rounded-2xl text-sm font-medium relative group transition-all duration-300 ${
                  day === null
                    ? ''
                    : day.data?.completed
                    ? 'bg-gradient-to-r from-orange-400 to-red-500 text-white shadow-lg hover:shadow-xl hover:scale-105'
                    : day.date === new Date().toISOString().split('T')[0]
                    ? 'bg-gradient-to-r from-pink-200 to-purple-200 text-gray-800 border-2 border-pink-400'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {day && (
                  <>
                    <span>{day.day}</span>
                    {day.data?.completed && (
                      <div className="absolute -top-1 -right-1 text-xs">🔥</div>
                    )}
                    
                    {day.data && (
                      <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 bg-black text-white text-xs rounded-lg px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap z-10">
                        {day.data.completed ? (
                          <div>
                            <p>✅ {day.data.tasksCount} tasks completed</p>
                            <p>{day.data.categories.join(', ')}</p>
                          </div>
                        ) : (
                          <p>No tasks completed</p>
                        )}
                      </div>
                    )}
                  </>
                )}
              </div>
            ))}
          </div>

          <div className="mt-6 flex items-center justify-center space-x-8 text-sm">
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-gradient-to-r from-orange-400 to-red-500 rounded-full"></div>
              <span className="text-gray-600">Completed</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-gray-200 rounded-full"></div>
              <span className="text-gray-600">Missed</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-gradient-to-r from-pink-200 to-purple-200 border-2 border-pink-400 rounded-full"></div>
              <span className="text-gray-600">Today</span>
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          {/* Achievements */}
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 border border-purple-100">
            <div className="flex items-center space-x-3 mb-4">
              <Award className="h-6 w-6 text-purple-500" />
              <h3 className="text-xl font-bold text-gray-800">Achievements</h3>
            </div>
            
            <div className="space-y-3">
              {achievements.map(achievement => (
                <div
                  key={achievement.id}
                  className={`p-3 rounded-2xl transition-all duration-300 ${
                    achievement.earned
                      ? 'bg-gradient-to-r from-green-50 to-blue-50 border border-green-200'
                      : 'bg-gray-50 border border-gray-200'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <span className={`text-2xl ${achievement.earned ? '' : 'grayscale'}`}>
                      {achievement.icon}
                    </span>
                    <div className="flex-1">
                      <h4 className={`font-medium text-sm ${achievement.earned ? 'text-gray-800' : 'text-gray-500'}`}>
                        {achievement.title}
                      </h4>
                      <p className={`text-xs ${achievement.earned ? 'text-gray-600' : 'text-gray-400'}`}>
                        {achievement.description}
                      </p>
                    </div>
                    {achievement.earned && (
                      <div className="text-green-500 text-xs">✓</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Leaderboard */}
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 border border-blue-100">
            <div className="flex items-center space-x-3 mb-4">
              <Trophy className="h-6 w-6 text-blue-500" />
              <h3 className="text-xl font-bold text-gray-800">Leaderboard</h3>
            </div>
            
            <div className="space-y-3">
              {leaderboard.map(user => (
                <div
                  key={user.rank}
                  className={`flex items-center space-x-3 p-3 rounded-2xl transition-all duration-300 ${
                    user.isUser
                      ? 'bg-gradient-to-r from-pink-50 to-purple-50 border border-pink-200'
                      : 'hover:bg-gray-50'
                  }`}
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                    user.rank <= 3
                      ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white'
                      : 'bg-gray-200 text-gray-600'
                  }`}>
                    {user.rank}
                  </div>
                  <span className="text-xl">{user.avatar}</span>
                  <div className="flex-1">
                    <h4 className={`font-medium text-sm ${user.isUser ? 'text-pink-600' : 'text-gray-800'}`}>
                      {user.name}
                    </h4>
                  </div>
                  <div className="flex items-center space-x-1">
                    <span className="text-sm font-bold text-gray-800">{user.streak}</span>
                    <span className="text-xs">🔥</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StreakTracker;