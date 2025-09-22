// Real-time User Data Management Hook
import { useState, useEffect, useCallback } from 'react';

export interface UserActivity {
  id: string;
  category: 'coding' | 'aptitude' | 'study' | 'reading';
  topic: string;
  duration: number; // in minutes
  difficulty: 'easy' | 'medium' | 'hard';
  score?: number;
  notes?: string;
  mood: 'focused' | 'distracted' | 'tired' | 'energetic';
  environment: 'home' | 'library' | 'classroom' | 'online';
  timestamp: Date;
}

export interface UserGoals {
  id: string;
  title: string;
  category: string;
  targetValue: number;
  currentValue: number;
  unit: string;
  deadline: Date;
  status: 'active' | 'completed' | 'paused';
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  studyGoals: string[];
  targetHoursPerWeek: number;
  preferredSubjects: string[];
  studyTime: string;
  difficultyPreference: 'easy' | 'medium' | 'hard';
}

const STORAGE_KEYS = {
  USER_PROFILE: 'skillSync_userProfile',
  USER_ACTIVITIES: 'skillSync_userActivities',
  USER_GOALS: 'skillSync_userGoals',
};

export const useUserData = () => {
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [activities, setActivities] = useState<UserActivity[]>([]);
  const [goals, setGoals] = useState<UserGoals[]>([]);
  const [loading, setLoading] = useState(true);

  // Load data from localStorage on mount
  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = useCallback(() => {
    try {
      const savedProfile = localStorage.getItem(STORAGE_KEYS.USER_PROFILE);
      const savedActivities = localStorage.getItem(STORAGE_KEYS.USER_ACTIVITIES);
      const savedGoals = localStorage.getItem(STORAGE_KEYS.USER_GOALS);

      if (savedProfile) {
        setUserProfile(JSON.parse(savedProfile));
      }

      if (savedActivities) {
        const parsedActivities = JSON.parse(savedActivities).map((activity: any) => ({
          ...activity,
          timestamp: new Date(activity.timestamp)
        }));
        setActivities(parsedActivities);
      }

      if (savedGoals) {
        const parsedGoals = JSON.parse(savedGoals).map((goal: any) => ({
          ...goal,
          deadline: new Date(goal.deadline)
        }));
        setGoals(parsedGoals);
      }
    } catch (error) {
      console.error('Error loading user data:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  // Save data to localStorage
  const saveToStorage = useCallback((key: string, data: any) => {
    try {
      localStorage.setItem(key, JSON.stringify(data));
    } catch (error) {
      console.error('Error saving to storage:', error);
    }
  }, []);

  // Update user profile
  const updateProfile = useCallback((profile: UserProfile) => {
    setUserProfile(profile);
    saveToStorage(STORAGE_KEYS.USER_PROFILE, profile);
  }, [saveToStorage]);

  // Add new activity
  const addActivity = useCallback((activity: Omit<UserActivity, 'id' | 'timestamp'>) => {
    const newActivity: UserActivity = {
      ...activity,
      id: `activity_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      timestamp: new Date()
    };

    const updatedActivities = [...activities, newActivity];
    setActivities(updatedActivities);
    saveToStorage(STORAGE_KEYS.USER_ACTIVITIES, updatedActivities);

    // Update related goals
    updateRelatedGoals(newActivity);

    return newActivity.id;
  }, [activities, saveToStorage]);

  // Update related goals when activity is added
  const updateRelatedGoals = useCallback((activity: UserActivity) => {
    const updatedGoals = goals.map(goal => {
      if (goal.category === activity.category && goal.status === 'active') {
        const newCurrentValue = goal.currentValue + (activity.duration / 60); // Convert minutes to hours
        return {
          ...goal,
          currentValue: Math.min(newCurrentValue, goal.targetValue),
          status: newCurrentValue >= goal.targetValue ? 'completed' : 'active'
        };
      }
      return goal;
    });

    if (JSON.stringify(updatedGoals) !== JSON.stringify(goals)) {
      setGoals(updatedGoals);
      saveToStorage(STORAGE_KEYS.USER_GOALS, updatedGoals);
    }
  }, [goals, saveToStorage]);

  // Add new goal
  const addGoal = useCallback((goal: Omit<UserGoals, 'id'>) => {
    const newGoal: UserGoals = {
      ...goal,
      id: `goal_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    };

    const updatedGoals = [...goals, newGoal];
    setGoals(updatedGoals);
    saveToStorage(STORAGE_KEYS.USER_GOALS, updatedGoals);

    return newGoal.id;
  }, [goals, saveToStorage]);

  // Update goal
  const updateGoal = useCallback((goalId: string, updates: Partial<UserGoals>) => {
    const updatedGoals = goals.map(goal => 
      goal.id === goalId ? { ...goal, ...updates } : goal
    );
    setGoals(updatedGoals);
    saveToStorage(STORAGE_KEYS.USER_GOALS, updatedGoals);
  }, [goals, saveToStorage]);

  // Delete activity
  const deleteActivity = useCallback((activityId: string) => {
    const updatedActivities = activities.filter(activity => activity.id !== activityId);
    setActivities(updatedActivities);
    saveToStorage(STORAGE_KEYS.USER_ACTIVITIES, updatedActivities);
  }, [activities, saveToStorage]);

  // Delete goal
  const deleteGoal = useCallback((goalId: string) => {
    const updatedGoals = goals.filter(goal => goal.id !== goalId);
    setGoals(updatedGoals);
    saveToStorage(STORAGE_KEYS.USER_GOALS, updatedGoals);
  }, [goals, saveToStorage]);

  // Get activities for a specific timeframe
  const getActivitiesForTimeframe = useCallback((timeframe: 'week' | 'month' | 'quarter') => {
    const now = new Date();
    const cutoff = new Date();

    switch (timeframe) {
      case 'week':
        cutoff.setDate(now.getDate() - 7);
        break;
      case 'month':
        cutoff.setMonth(now.getMonth() - 1);
        break;
      case 'quarter':
        cutoff.setMonth(now.getMonth() - 3);
        break;
    }

    return activities.filter(activity => activity.timestamp >= cutoff);
  }, [activities]);

  // Get performance metrics
  const getPerformanceMetrics = useCallback((timeframe: 'week' | 'month' | 'quarter' = 'week') => {
    const timeframeActivities = getActivitiesForTimeframe(timeframe);
    
    const categoryBreakdown = timeframeActivities.reduce((acc, activity) => {
      acc[activity.category] = (acc[activity.category] || 0) + (activity.duration / 60);
      return acc;
    }, {} as Record<string, number>);

    const totalHours = Object.values(categoryBreakdown).reduce((sum, hours) => sum + hours, 0);
    
    const avgSessionLength = timeframeActivities.length > 0 
      ? timeframeActivities.reduce((sum, activity) => sum + activity.duration, 0) / timeframeActivities.length / 60
      : 0;

    const scoredActivities = timeframeActivities.filter(activity => activity.score !== undefined);
    const averageScore = scoredActivities.length > 0
      ? scoredActivities.reduce((sum, activity) => sum + (activity.score || 0), 0) / scoredActivities.length
      : 0;

    // Calculate consistency score
    const studyDays = new Set(timeframeActivities.map(activity => 
      activity.timestamp.toDateString()
    )).size;
    const totalDays = timeframe === 'week' ? 7 : timeframe === 'month' ? 30 : 90;
    const consistencyScore = Math.min(100, (studyDays / totalDays) * 100);

    // Find peak performance time
    const hourPerformance = timeframeActivities.reduce((acc, activity) => {
      const hour = activity.timestamp.getHours();
      acc[hour] = (acc[hour] || 0) + (activity.score || 0);
      return acc;
    }, {} as Record<number, number>);

    const peakHour = Object.keys(hourPerformance).length > 0
      ? Object.keys(hourPerformance).reduce((a, b) => 
          hourPerformance[parseInt(a)] > hourPerformance[parseInt(b)] ? a : b
        )
      : '12';

    // Calculate improvement rate (compare with previous period)
    const previousPeriodActivities = getActivitiesForTimeframe(timeframe === 'week' ? 'month' : 'quarter');
    const previousAvgScore = previousPeriodActivities.filter(a => a.score).length > 0
      ? previousPeriodActivities.filter(a => a.score).reduce((sum, a) => sum + (a.score || 0), 0) / previousPeriodActivities.filter(a => a.score).length
      : averageScore;
    
    const improvementRate = previousAvgScore > 0 ? ((averageScore - previousAvgScore) / previousAvgScore) * 100 : 0;

    return {
      totalHours,
      categoryBreakdown,
      avgSessionLength,
      averageScore,
      consistencyScore,
      peakPerformanceTime: `${peakHour}:00`,
      improvementRate,
      totalSessions: timeframeActivities.length
    };
  }, [activities, getActivitiesForTimeframe]);

  // Get weekly trends
  const getWeeklyTrends = useCallback(() => {
    const weekActivities = getActivitiesForTimeframe('week');
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    
    return days.map((day, index) => {
      const dayOfWeek = index === 0 ? 1 : index; // Monday = 1
      const dayActivities = weekActivities.filter(activity => {
        const activityDay = activity.timestamp.getDay();
        return activityDay === dayOfWeek;
      });

      const categoryTotals = dayActivities.reduce((acc, activity) => {
        acc[activity.category] = (acc[activity.category] || 0) + (activity.duration / 60);
        return acc;
      }, {} as Record<string, number>);

      return {
        day,
        coding: categoryTotals.coding || 0,
        aptitude: categoryTotals.aptitude || 0,
        study: categoryTotals.study || 0,
        reading: categoryTotals.reading || 0,
      };
    });
  }, [getActivitiesForTimeframe]);

  // Clear all data (for testing/reset)
  const clearAllData = useCallback(() => {
    localStorage.removeItem(STORAGE_KEYS.USER_PROFILE);
    localStorage.removeItem(STORAGE_KEYS.USER_ACTIVITIES);
    localStorage.removeItem(STORAGE_KEYS.USER_GOALS);
    setUserProfile(null);
    setActivities([]);
    setGoals([]);
  }, []);

  return {
    // State
    userProfile,
    activities,
    goals,
    loading,

    // Actions
    updateProfile,
    addActivity,
    addGoal,
    updateGoal,
    deleteActivity,
    deleteGoal,
    clearAllData,

    // Computed data
    getActivitiesForTimeframe,
    getPerformanceMetrics,
    getWeeklyTrends,
  };
};

