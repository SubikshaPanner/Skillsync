import React, { useState } from 'react';
import { ExternalLink, Code, Trophy, TrendingUp, Plus, Target, Calendar } from 'lucide-react';

interface Platform {
  id: string;
  name: string;
  logo: string;
  url: string;
  color: string;
  solvedProblems: number;
  totalProblems: number;
  ranking: string;
  recentActivity: string;
}

const CodingPlatforms: React.FC = () => {
  const [platforms, setPlatforms] = useState<Platform[]>([
    {
      id: 'leetcode',
      name: 'LeetCode',
      logo: '💻',
      url: 'https://leetcode.com',
      color: 'from-orange-400 to-yellow-500',
      solvedProblems: 145,
      totalProblems: 2500,
      ranking: 'Guardian',
      recentActivity: '2 problems solved today'
    },
    {
      id: 'hackerrank',
      name: 'HackerRank',
      logo: '🏆',
      url: 'https://hackerrank.com',
      color: 'from-green-400 to-blue-500',
      solvedProblems: 89,
      totalProblems: 1200,
      ranking: '5 Star',
      recentActivity: 'Contest participated yesterday'
    },
    {
      id: 'codechef',
      name: 'CodeChef',
      logo: '👨‍🍳',
      url: 'https://codechef.com',
      color: 'from-purple-400 to-pink-500',
      solvedProblems: 67,
      totalProblems: 3000,
      ranking: '4 Star',
      recentActivity: '1 problem solved this week'
    },
    {
      id: 'codeforces',
      name: 'Codeforces',
      logo: '⚔️',
      url: 'https://codeforces.com',
      color: 'from-red-400 to-pink-500',
      solvedProblems: 234,
      totalProblems: 5000,
      ranking: 'Specialist',
      recentActivity: 'Round 918 participated'
    },
    {
      id: 'atcoder',
      name: 'AtCoder',
      logo: '🎯',
      url: 'https://atcoder.jp',
      color: 'from-blue-400 to-purple-500',
      solvedProblems: 45,
      totalProblems: 2000,
      ranking: 'Brown',
      recentActivity: 'No recent activity'
    },
    {
      id: 'geeksforgeeks',
      name: 'GeeksforGeeks',
      logo: '📚',
      url: 'https://geeksforgeeks.org',
      color: 'from-green-500 to-teal-500',
      solvedProblems: 123,
      totalProblems: 1500,
      ranking: 'Expert',
      recentActivity: 'Article read today'
    }
  ]);

  const [showAddPlatform, setShowAddPlatform] = useState(false);

  const totalSolved = platforms.reduce((sum, platform) => sum + platform.solvedProblems, 0);
  const avgProgress = platforms.reduce((sum, platform) => 
    sum + (platform.solvedProblems / platform.totalProblems), 0
  ) / platforms.length * 100;

  const weeklyGoals = [
    { platform: 'LeetCode', target: 7, completed: 5 },
    { platform: 'HackerRank', target: 3, completed: 2 },
    { platform: 'CodeChef', target: 2, completed: 1 },
  ];

  const upcomingContests = [
    { platform: 'Codeforces', name: 'Round 920 (Div. 2)', date: 'Today, 8:30 PM', difficulty: 'Div. 2' },
    { platform: 'LeetCode', name: 'Weekly Contest 380', date: 'Sunday, 8:00 AM', difficulty: 'All levels' },
    { platform: 'CodeChef', name: 'Long Challenge', date: 'Jan 15, 3:00 PM', difficulty: 'Division 3' },
  ];

  return (
    <div className="space-y-6">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 border border-blue-100 hover:shadow-lg transition-all duration-300">
          <div className="flex items-center space-x-3 mb-2">
            <Code className="h-8 w-8 text-blue-500" />
            <h3 className="text-lg font-semibold text-gray-800">Problems Solved</h3>
          </div>
          <p className="text-3xl font-bold text-gray-800">{totalSolved}</p>
          <p className="text-sm text-gray-500">Across all platforms</p>
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 border border-green-100 hover:shadow-lg transition-all duration-300">
          <div className="flex items-center space-x-3 mb-2">
            <TrendingUp className="h-8 w-8 text-green-500" />
            <h3 className="text-lg font-semibold text-gray-800">Avg Progress</h3>
          </div>
          <p className="text-3xl font-bold text-gray-800">{avgProgress.toFixed(1)}%</p>
          <p className="text-sm text-gray-500">Completion rate</p>
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 border border-purple-100 hover:shadow-lg transition-all duration-300">
          <div className="flex items-center space-x-3 mb-2">
            <Trophy className="h-8 w-8 text-purple-500" />
            <h3 className="text-lg font-semibold text-gray-800">Best Ranking</h3>
          </div>
          <p className="text-2xl font-bold text-gray-800">Guardian</p>
          <p className="text-sm text-gray-500">LeetCode</p>
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 border border-orange-100 hover:shadow-lg transition-all duration-300">
          <div className="flex items-center space-x-3 mb-2">
            <Calendar className="h-8 w-8 text-orange-500" />
            <h3 className="text-lg font-semibold text-gray-800">This Week</h3>
          </div>
          <p className="text-3xl font-bold text-gray-800">23</p>
          <p className="text-sm text-gray-500">Problems solved</p>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Platforms Grid */}
        <div className="xl:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-800">Coding Platforms</h2>
            <button
              onClick={() => setShowAddPlatform(true)}
              className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-xl hover:shadow-lg transition-all duration-300"
            >
              <Plus className="h-4 w-4" />
              <span>Add Platform</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {platforms.map((platform) => (
              <div
                key={platform.id}
                className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 border border-pink-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className={`w-12 h-12 bg-gradient-to-r ${platform.color} rounded-2xl flex items-center justify-center text-white text-xl`}>
                      {platform.logo}
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-800">{platform.name}</h3>
                      <p className="text-sm text-gray-500">{platform.ranking}</p>
                    </div>
                  </div>
                  <a
                    href={platform.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 text-gray-400 hover:text-pink-500 hover:bg-pink-50 rounded-xl transition-all duration-200"
                  >
                    <ExternalLink className="h-5 w-5" />
                  </a>
                </div>

                <div className="mb-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-gray-600">Problems Solved</span>
                    <span className="text-sm font-bold text-gray-800">
                      {platform.solvedProblems}/{platform.totalProblems}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`bg-gradient-to-r ${platform.color} h-2 rounded-full transition-all duration-500`}
                      style={{ width: `${(platform.solvedProblems / platform.totalProblems) * 100}%` }}
                    ></div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-xs text-gray-600">{platform.recentActivity}</span>
                  </div>
                  <button className={`px-3 py-1 bg-gradient-to-r ${platform.color} text-white text-xs rounded-full hover:shadow-md transition-all duration-200`}>
                    Practice
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          {/* Weekly Goals */}
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 border border-green-100">
            <div className="flex items-center space-x-3 mb-4">
              <Target className="h-6 w-6 text-green-500" />
              <h3 className="text-xl font-bold text-gray-800">Weekly Goals</h3>
            </div>

            <div className="space-y-4">
              {weeklyGoals.map((goal, index) => (
                <div key={index}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700">{goal.platform}</span>
                    <span className="text-sm text-gray-600">{goal.completed}/{goal.target}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-green-400 to-blue-500 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${(goal.completed / goal.target) * 100}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 p-3 bg-green-50 rounded-2xl border border-green-200">
              <div className="flex items-center space-x-2">
                <span className="text-green-500 text-sm">🎯</span>
                <span className="text-sm text-green-700">8/12 weekly goals completed</span>
              </div>
            </div>
          </div>

          {/* Upcoming Contests */}
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 border border-purple-100">
            <div className="flex items-center space-x-3 mb-4">
              <Calendar className="h-6 w-6 text-purple-500" />
              <h3 className="text-xl font-bold text-gray-800">Upcoming Contests</h3>
            </div>

            <div className="space-y-3">
              {upcomingContests.map((contest, index) => (
                <div
                  key={index}
                  className="p-3 rounded-2xl border border-purple-100 hover:bg-purple-50 transition-all duration-200"
                >
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-gradient-to-r from-purple-400 to-pink-500 rounded-lg flex items-center justify-center">
                      <span className="text-white text-xs font-bold">C</span>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-sm text-gray-800">{contest.name}</h4>
                      <p className="text-xs text-gray-600 mb-1">{contest.platform}</p>
                      <p className="text-xs text-gray-500">{contest.date}</p>
                      <span className="inline-block px-2 py-1 bg-purple-100 text-purple-600 text-xs rounded-full mt-1">
                        {contest.difficulty}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button className="w-full mt-4 p-2 text-purple-500 hover:text-purple-600 text-sm font-medium border border-purple-200 rounded-xl hover:bg-purple-50 transition-all duration-200">
              View All Contests
            </button>
          </div>

          {/* Quick Actions */}
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 border border-pink-100">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Quick Actions</h3>
            
            <div className="space-y-3">
              <button className="w-full p-3 text-left bg-gradient-to-r from-pink-50 to-purple-50 border border-pink-200 rounded-2xl hover:shadow-md transition-all duration-200">
                <span className="text-sm font-medium text-gray-800">🎯 Set Weekly Goals</span>
                <p className="text-xs text-gray-600 mt-1">Define your practice targets</p>
              </button>
              
              <button className="w-full p-3 text-left bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-2xl hover:shadow-md transition-all duration-200">
                <span className="text-sm font-medium text-gray-800">📊 View Analytics</span>
                <p className="text-xs text-gray-600 mt-1">Track your progress over time</p>
              </button>
              
              <button className="w-full p-3 text-left bg-gradient-to-r from-green-50 to-blue-50 border border-green-200 rounded-2xl hover:shadow-md transition-all duration-200">
                <span className="text-sm font-medium text-gray-800">🏆 Join Contest</span>
                <p className="text-xs text-gray-600 mt-1">Participate in live competitions</p>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CodingPlatforms;