import React, { useState, useEffect } from 'react';
import { Brain, TrendingUp, Target, AlertCircle, Lightbulb, BarChart3, PieChart, Calendar, Loader2, RefreshCw } from 'lucide-react';
import { useUserData } from '../../hooks/useUserData';

interface AIInsight {
  id: string;
  type: 'strength' | 'improvement' | 'pattern' | 'prediction' | 'recommendation';
  category: string;
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high';
  actionRequired: boolean;
  confidence: number;
  data: any;
  timestamp: Date;
}

interface PersonalizedRecommendation {
  id: string;
  title: string;
  description: string;
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
  impact: 'low' | 'medium' | 'high';
  timeRequired: string;
  successProbability: number;
  reason: string;
  relatedActivities: string[];
}

const AIInsights: React.FC = () => {
  const { getPerformanceMetrics, getWeeklyTrends, activities, userProfile } = useUserData();
  const [selectedTimeframe, setSelectedTimeframe] = useState<'week' | 'month' | 'quarter'>('week');
  const [insights, setInsights] = useState<AIInsight[]>([]);
  const [recommendations, setRecommendations] = useState<PersonalizedRecommendation[]>([]);
  const [performanceMetrics, setPerformanceMetrics] = useState<any>(null);
  const [weeklyTrends, setWeeklyTrends] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadAIData();
  }, [selectedTimeframe, activities]);

  const loadAIData = () => {
    setLoading(true);
    
    try {
      // Get real-time performance metrics
      const metrics = getPerformanceMetrics(selectedTimeframe);
      setPerformanceMetrics(metrics);

      // Get weekly trends
      const trends = getWeeklyTrends();
      setWeeklyTrends(trends);

      // Generate AI insights based on real data
      const aiInsights = generateAIInsights(metrics, trends);
      setInsights(aiInsights);

      // Generate recommendations
      const aiRecommendations = generateRecommendations(metrics);
      setRecommendations(aiRecommendations);
    } catch (err) {
      console.error('Error loading AI data:', err);
    } finally {
      setLoading(false);
    }
  };

  const generateAIInsights = (metrics: any, trends: any[]): AIInsight[] => {
    const insights: AIInsight[] = [];

    if (!metrics || metrics.totalHours === 0) {
      insights.push({
        id: 'welcome',
        type: 'recommendation',
        category: 'general',
        title: 'Welcome to SkillSync!',
        description: 'Start tracking your learning activities to get personalized AI insights and recommendations.',
        priority: 'medium',
        actionRequired: true,
        confidence: 0.9,
        data: {},
        timestamp: new Date()
      });
      return insights;
    }

    // Strength insight
    const strongestCategory = Object.keys(metrics.categoryBreakdown).reduce((a, b) =>
      metrics.categoryBreakdown[a] > metrics.categoryBreakdown[b] ? a : b
    );

    if (metrics.categoryBreakdown[strongestCategory] > 2) {
      insights.push({
        id: 'strength',
        type: 'strength',
        category: strongestCategory,
        title: `Strong Performance in ${strongestCategory.charAt(0).toUpperCase() + strongestCategory.slice(1)}`,
        description: `You've spent ${metrics.categoryBreakdown[strongestCategory].toFixed(1)} hours on ${strongestCategory} this ${selectedTimeframe}. Keep up the excellent work!`,
        priority: 'low',
        actionRequired: false,
        confidence: 0.9,
        data: { category: strongestCategory, hours: metrics.categoryBreakdown[strongestCategory] },
        timestamp: new Date()
      });
    }

    // Improvement insight
    const weakestCategory = Object.keys(metrics.categoryBreakdown).reduce((a, b) =>
      metrics.categoryBreakdown[a] < metrics.categoryBreakdown[b] ? a : b
    );

    if (metrics.categoryBreakdown[weakestCategory] < 1) {
      insights.push({
        id: 'improvement',
        type: 'improvement',
        category: weakestCategory,
        title: `${weakestCategory.charAt(0).toUpperCase() + weakestCategory.slice(1)} Needs Attention`,
        description: `You've spent only ${metrics.categoryBreakdown[weakestCategory].toFixed(1)} hours on ${weakestCategory}. Consider adding more ${weakestCategory} practice to your routine.`,
        priority: 'high',
        actionRequired: true,
        confidence: 0.85,
        data: { category: weakestCategory, currentHours: metrics.categoryBreakdown[weakestCategory] },
        timestamp: new Date()
      });
    }

    // Pattern insight
    if (metrics.consistencyScore > 70) {
      insights.push({
        id: 'consistency',
        type: 'pattern',
        category: 'consistency',
        title: 'Excellent Study Consistency',
        description: `Your consistency score is ${metrics.consistencyScore.toFixed(0)}%. You're building great study habits!`,
        priority: 'low',
        actionRequired: false,
        confidence: 0.8,
        data: { consistencyScore: metrics.consistencyScore },
        timestamp: new Date()
      });
    } else if (metrics.consistencyScore < 40) {
      insights.push({
        id: 'consistency-improvement',
        type: 'improvement',
        category: 'consistency',
        title: 'Improve Study Consistency',
        description: `Your consistency score is ${metrics.consistencyScore.toFixed(0)}%. Try to study daily, even if for shorter periods.`,
        priority: 'medium',
        actionRequired: true,
        confidence: 0.75,
        data: { consistencyScore: metrics.consistencyScore },
        timestamp: new Date()
      });
    }

    // Peak performance time insight
    if (metrics.peakPerformanceTime) {
      insights.push({
        id: 'peak-time',
        type: 'pattern',
        category: 'timing',
        title: 'Peak Performance Time Detected',
        description: `Your best performance occurs around ${metrics.peakPerformanceTime}. Schedule challenging topics during this time.`,
        priority: 'medium',
        actionRequired: false,
        confidence: 0.7,
        data: { peakTime: metrics.peakPerformanceTime },
        timestamp: new Date()
      });
    }

    // Goal prediction
    if (userProfile?.targetHoursPerWeek) {
      const weeklyProgress = metrics.totalHours;
      const targetProgress = userProfile.targetHoursPerWeek;
      const progressPercentage = (weeklyProgress / targetProgress) * 100;

      if (progressPercentage >= 100) {
        insights.push({
          id: 'goal-achieved',
          type: 'prediction',
          category: 'goals',
          title: 'Weekly Goal Achieved! 🎉',
          description: `Congratulations! You've exceeded your weekly target of ${targetProgress} hours with ${weeklyProgress.toFixed(1)} hours.`,
          priority: 'low',
          actionRequired: false,
          confidence: 0.95,
          data: { progress: progressPercentage, target: targetProgress },
          timestamp: new Date()
        });
      } else if (progressPercentage >= 80) {
        insights.push({
          id: 'goal-close',
          type: 'prediction',
          category: 'goals',
          title: 'Close to Weekly Goal',
          description: `You're ${progressPercentage.toFixed(0)}% towards your weekly goal. Just ${(targetProgress - weeklyProgress).toFixed(1)} more hours to go!`,
          priority: 'medium',
          actionRequired: false,
          confidence: 0.8,
          data: { progress: progressPercentage, target: targetProgress },
          timestamp: new Date()
        });
      } else if (progressPercentage < 50) {
        insights.push({
          id: 'goal-behind',
          type: 'improvement',
          category: 'goals',
          title: 'Behind Weekly Goal',
          description: `You're ${progressPercentage.toFixed(0)}% towards your weekly goal. Consider increasing study time to meet your target.`,
          priority: 'high',
          actionRequired: true,
          confidence: 0.85,
          data: { progress: progressPercentage, target: targetProgress },
          timestamp: new Date()
        });
      }
    }

    return insights;
  };

  const generateRecommendations = (metrics: any): PersonalizedRecommendation[] => {
    const recommendations: PersonalizedRecommendation[] = [];

    if (!metrics || metrics.totalHours === 0) {
      recommendations.push({
        id: 'start-tracking',
        title: 'Start Your Learning Journey',
        description: 'Begin by tracking your first study session to unlock personalized recommendations.',
        category: 'general',
        difficulty: 'easy',
        impact: 'high',
        timeRequired: '5 min',
        successProbability: 1.0,
        reason: 'No activity data available yet',
        relatedActivities: ['Activity tracking', 'Goal setting']
      });
      return recommendations;
    }

    // Weak area recommendations
    Object.entries(metrics.categoryBreakdown).forEach(([category, hours]) => {
      if (hours < 1) {
        recommendations.push({
          id: `boost-${category}`,
          title: `Increase ${category.charAt(0).toUpperCase() + category.slice(1)} Practice`,
          description: `Add 30 minutes of ${category} practice to your daily routine`,
          category,
          difficulty: 'easy',
          impact: 'high',
          timeRequired: '30 min/day',
          successProbability: 0.8,
          reason: `Only ${hours.toFixed(1)} hours spent on ${category} this ${selectedTimeframe}`,
          relatedActivities: getRelatedActivities(category)
        });
      }
    });

    // Consistency improvement
    if (metrics.consistencyScore < 60) {
      recommendations.push({
        id: 'consistency-boost',
        title: 'Build Daily Study Habits',
        description: 'Aim for daily study sessions, even if shorter, to improve consistency',
        category: 'habits',
        difficulty: 'medium',
        impact: 'high',
        timeRequired: '15-30 min/day',
        successProbability: 0.7,
        reason: `Current consistency score: ${metrics.consistencyScore.toFixed(0)}%`,
        relatedActivities: ['Daily tracking', 'Habit building', 'Time management']
      });
    }

    // Optimal timing
    if (metrics.peakPerformanceTime) {
      recommendations.push({
        id: 'timing-optimization',
        title: 'Optimize Study Schedule',
        description: `Schedule your most challenging topics around ${metrics.peakPerformanceTime} for better focus`,
        category: 'scheduling',
        difficulty: 'medium',
        impact: 'medium',
        timeRequired: 'Flexible',
        successProbability: 0.8,
        reason: `Peak performance detected at ${metrics.peakPerformanceTime}`,
        relatedActivities: ['Time blocking', 'Priority scheduling', 'Energy management']
      });
    }

    return recommendations;
  };

  const getRelatedActivities = (category: string): string[] => {
    const activityMap: Record<string, string[]> = {
      coding: ['LeetCode', 'HackerRank', 'Project building', 'Code reviews', 'Algorithm practice'],
      aptitude: ['Mock tests', 'Practice papers', 'Time management', 'Speed drills', 'Question banks'],
      study: ['Note taking', 'Concept mapping', 'Group study', 'Flashcards', 'Summarization'],
      reading: ['Tech blogs', 'Documentation', 'Books', 'Articles', 'Research papers']
    };
    return activityMap[category] || [];
  };

  const getInsightIcon = (type: string) => {
    switch (type) {
      case 'strength': return '💪';
      case 'improvement': return '📈';
      case 'pattern': return '🕐';
      case 'prediction': return '🎯';
      case 'recommendation': return '💡';
      default: return '🧠';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'border-red-200 bg-red-50';
      case 'medium': return 'border-yellow-200 bg-yellow-50';
      default: return 'border-green-200 bg-green-50';
    }
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'high': return <AlertCircle className="h-4 w-4 text-red-500" />;
      case 'medium': return <Target className="h-4 w-4 text-yellow-500" />;
      default: return <TrendingUp className="h-4 w-4 text-green-500" />;
    }
  };

  if (!userProfile) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <Brain className="h-12 w-12 text-purple-500 mx-auto mb-4" />
          <p className="text-gray-600 mb-4">Please complete your profile setup to get personalized AI insights</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Brain className="h-8 w-8 text-purple-500" />
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
              AI Insights
            </h1>
            <p className="text-gray-600">Real-time personalized analysis and recommendations</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <button
            onClick={loadAIData}
            disabled={loading}
            className="p-2 hover:bg-gray-100 rounded-xl transition-colors disabled:opacity-50"
            title="Refresh insights"
          >
            <RefreshCw className={`h-5 w-5 text-gray-600 ${loading ? 'animate-spin' : ''}`} />
          </button>
          
          <select
            value={selectedTimeframe}
            onChange={(e) => setSelectedTimeframe(e.target.value as 'week' | 'month' | 'quarter')}
            className="px-4 py-2 border border-purple-200 rounded-xl focus:border-purple-400 focus:ring-2 focus:ring-purple-100 outline-none"
          >
            <option value="week">This Week</option>
            <option value="month">This Month</option>
            <option value="quarter">This Quarter</option>
          </select>
        </div>
      </div>

      {/* Performance Overview */}
      {performanceMetrics && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl p-4 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm">Total Hours</p>
                <p className="text-2xl font-bold">{performanceMetrics.totalHours.toFixed(1)}h</p>
              </div>
              <Calendar className="h-8 w-8 text-blue-200" />
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-2xl p-4 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm">Improvement</p>
                <p className="text-2xl font-bold">{performanceMetrics.improvementRate.toFixed(1)}%</p>
              </div>
              <TrendingUp className="h-8 w-8 text-green-200" />
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-2xl p-4 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100 text-sm">Peak Time</p>
                <p className="text-2xl font-bold">{performanceMetrics.peakPerformanceTime}</p>
              </div>
              <Target className="h-8 w-8 text-purple-200" />
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-2xl p-4 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-orange-100 text-sm">Consistency</p>
                <p className="text-2xl font-bold">{performanceMetrics.consistencyScore}%</p>
              </div>
              <BarChart3 className="h-8 w-8 text-orange-200" />
            </div>
          </div>
        </div>
      )}

      {/* AI Insights Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {insights.map((insight, index) => (
          <div
            key={insight.id}
            className={`rounded-3xl p-6 border-2 ${getPriorityColor(insight.priority)} hover:shadow-lg transition-all duration-300 relative`}
          >
            <div className="flex items-start space-x-4">
              <div className="text-3xl">{getInsightIcon(insight.type)}</div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-bold text-gray-800">{insight.title}</h3>
                  <div className="flex items-center space-x-2">
                    {getPriorityIcon(insight.priority)}
                    <span className="text-xs text-gray-500">{(insight.confidence * 100).toFixed(0)}%</span>
                  </div>
                </div>
                <p className="text-gray-600 text-sm mb-3 leading-relaxed">
                  {insight.description}
                </p>
                {insight.actionRequired && (
                  <button className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-sm rounded-xl hover:shadow-md transition-all duration-200">
                    Take Action
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Weekly Activity Chart */}
        <div className="xl:col-span-2 bg-white/80 backdrop-blur-sm rounded-3xl p-6 border border-purple-100">
          <div className="flex items-center space-x-3 mb-6">
            <BarChart3 className="h-6 w-6 text-purple-500" />
            <h3 className="text-xl font-bold text-gray-800">Weekly Activity Analysis</h3>
          </div>

          <div className="space-y-4">
            {weeklyTrends.map((day, index) => {
              const totalHours = day.coding + day.study + day.aptitude + day.reading;
              const maxHours = Math.max(...weeklyTrends.map(d => d.coding + d.study + d.aptitude + d.reading));
              
              return (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-gray-700 w-12">{day.day}</span>
                    <div className="flex-1 mx-4 bg-gray-200 rounded-full h-6 relative overflow-hidden">
                      <div 
                        className="absolute top-0 left-0 h-full bg-blue-500 rounded-l-full"
                        style={{ width: `${(day.coding / maxHours) * 100}%` }}
                      ></div>
                      <div 
                        className="absolute top-0 h-full bg-purple-500"
                        style={{ 
                          left: `${(day.coding / maxHours) * 100}%`,
                          width: `${(day.study / maxHours) * 100}%` 
                        }}
                      ></div>
                      <div 
                        className="absolute top-0 h-full bg-red-500"
                        style={{ 
                          left: `${((day.coding + day.study) / maxHours) * 100}%`,
                          width: `${(day.aptitude / maxHours) * 100}%` 
                        }}
                      ></div>
                      <div 
                        className="absolute top-0 h-full bg-green-500 rounded-r-full"
                        style={{ 
                          left: `${((day.coding + day.study + day.aptitude) / maxHours) * 100}%`,
                          width: `${(day.reading / maxHours) * 100}%` 
                        }}
                      ></div>
                    </div>
                    <span className="text-sm text-gray-600 w-16 text-right">
                      {totalHours.toFixed(1)}h
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-6 flex flex-wrap gap-4 justify-center">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              <span className="text-sm text-gray-600">Coding</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
              <span className="text-sm text-gray-600">Study</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <span className="text-sm text-gray-600">Aptitude</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-sm text-gray-600">Reading</span>
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          {/* Category Breakdown */}
          {performanceMetrics && (
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 border border-blue-100">
              <div className="flex items-center space-x-3 mb-4">
                <PieChart className="h-6 w-6 text-blue-500" />
                <h3 className="text-xl font-bold text-gray-800">Category Analysis</h3>
              </div>

              <div className="space-y-4">
                {Object.entries(performanceMetrics.categoryBreakdown).map(([category, hours], index) => {
                  const percentage = (hours / performanceMetrics.totalHours) * 100;
                  const colors = ['blue', 'purple', 'red', 'green'];
                  const color = colors[index] || 'gray';
                  
                  return (
                    <div key={category} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-gray-700 capitalize">{category}</span>
                        <div className="flex items-center space-x-2">
                          <span className="text-sm text-gray-600">{hours.toFixed(1)}h</span>
                          <span className="text-xs text-gray-500">{percentage.toFixed(0)}%</span>
                        </div>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full bg-${color}-500 transition-all duration-500`}
                          style={{ width: `${percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* AI Recommendations */}
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 border border-green-100">
            <div className="flex items-center space-x-3 mb-4">
              <Lightbulb className="h-6 w-6 text-green-500" />
              <h3 className="text-xl font-bold text-gray-800">AI Recommendations</h3>
            </div>

            <div className="space-y-4">
              {recommendations.map((recommendation, index) => (
                <div key={recommendation.id} className="p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl border border-green-200">
                  <h4 className="font-medium text-gray-800 mb-2">{recommendation.title}</h4>
                  <p className="text-sm text-gray-600 mb-3">{recommendation.description}</p>
                  
                  <div className="flex justify-between items-center mb-2">
                    <div className="flex space-x-2">
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        recommendation.difficulty === 'easy' ? 'bg-green-100 text-green-600' :
                        recommendation.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-600' :
                        'bg-red-100 text-red-600'
                      }`}>
                        {recommendation.difficulty}
                      </span>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        recommendation.impact === 'high' ? 'bg-red-100 text-red-600' :
                        recommendation.impact === 'medium' ? 'bg-yellow-100 text-yellow-600' :
                        'bg-green-100 text-green-600'
                      }`}>
                        {recommendation.impact} Impact
                      </span>
                    </div>
                    <span className="text-xs text-gray-500">{recommendation.timeRequired}</span>
                  </div>
                  
                  <div className="text-xs text-gray-500 mb-2">
                    Success Probability: {(recommendation.successProbability * 100).toFixed(0)}%
                  </div>
                  
                  <div className="text-xs text-gray-600">
                    <strong>Reason:</strong> {recommendation.reason}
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

export default AIInsights;