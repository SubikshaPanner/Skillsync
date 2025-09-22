// AI Insights Service - Backend Integration for Personalized Recommendations
import { studentDataset } from '../data/studentDataset';
import { aiModelEngine } from '../ml/aiModelConfig';
import { api } from '../api/aiInsightsApi';

export interface StudentActivity {
  id: string;
  userId: string;
  category: 'coding' | 'aptitude' | 'study' | 'reading';
  duration: number; // in minutes
  difficulty: 'easy' | 'medium' | 'hard';
  topic: string;
  score?: number;
  timestamp: Date;
  mood?: 'focused' | 'distracted' | 'tired' | 'energetic';
  environment?: 'home' | 'library' | 'classroom';
}

export interface AIInsight {
  id: string;
  type: 'strength' | 'improvement' | 'pattern' | 'prediction' | 'recommendation';
  category: string;
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high';
  actionRequired: boolean;
  confidence: number; // 0-1
  data: any;
  timestamp: Date;
}

export interface PersonalizedRecommendation {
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

export interface PerformanceMetrics {
  totalHours: number;
  weeklyTrend: number;
  categoryBreakdown: {
    coding: number;
    aptitude: number;
    study: number;
    reading: number;
  };
  peakPerformanceTime: string;
  consistencyScore: number;
  improvementRate: number;
}

// Mock Dataset - In production, this would come from a database
const mockStudentDataset: StudentActivity[] = [
  // Coding activities
  { id: '1', userId: 'user1', category: 'coding', duration: 120, difficulty: 'medium', topic: 'React Hooks', score: 85, timestamp: new Date('2024-01-15T09:00:00'), mood: 'focused', environment: 'home' },
  { id: '2', userId: 'user1', category: 'coding', duration: 90, difficulty: 'hard', topic: 'Algorithms', score: 72, timestamp: new Date('2024-01-15T14:00:00'), mood: 'tired', environment: 'library' },
  { id: '3', userId: 'user1', category: 'coding', duration: 150, difficulty: 'easy', topic: 'CSS Styling', score: 95, timestamp: new Date('2024-01-16T10:00:00'), mood: 'energetic', environment: 'home' },
  { id: '4', userId: 'user1', category: 'coding', duration: 180, difficulty: 'medium', topic: 'TypeScript', score: 78, timestamp: new Date('2024-01-17T11:00:00'), mood: 'focused', environment: 'home' },
  
  // Aptitude activities
  { id: '5', userId: 'user1', category: 'aptitude', duration: 60, difficulty: 'medium', topic: 'Quantitative Aptitude', score: 65, timestamp: new Date('2024-01-15T16:00:00'), mood: 'distracted', environment: 'library' },
  { id: '6', userId: 'user1', category: 'aptitude', duration: 45, difficulty: 'hard', topic: 'Logical Reasoning', score: 58, timestamp: new Date('2024-01-16T15:00:00'), mood: 'tired', environment: 'home' },
  
  // Study activities
  { id: '7', userId: 'user1', category: 'study', duration: 90, difficulty: 'medium', topic: 'Data Structures', score: 82, timestamp: new Date('2024-01-15T19:00:00'), mood: 'focused', environment: 'home' },
  { id: '8', userId: 'user1', category: 'study', duration: 120, difficulty: 'easy', topic: 'Database Concepts', score: 88, timestamp: new Date('2024-01-17T20:00:00'), mood: 'energetic', environment: 'home' },
  
  // Reading activities
  { id: '9', userId: 'user1', category: 'reading', duration: 30, difficulty: 'easy', topic: 'Tech Articles', score: 90, timestamp: new Date('2024-01-16T21:00:00'), mood: 'focused', environment: 'home' },
  { id: '10', userId: 'user1', category: 'reading', duration: 45, difficulty: 'medium', topic: 'Programming Books', score: 75, timestamp: new Date('2024-01-18T22:00:00'), mood: 'tired', environment: 'home' },
];

// AI Model Simulation - In production, this would be a trained ML model
class AIModel {
  private activities: StudentActivity[] = [];

  constructor(activities: StudentActivity[]) {
    this.activities = activities;
  }

  // Analyze performance patterns
  analyzePerformance(): PerformanceMetrics {
    const totalMinutes = this.activities.reduce((sum, activity) => sum + activity.duration, 0);
    const totalHours = totalMinutes / 60;

    // Calculate category breakdown
    const categoryBreakdown = this.activities.reduce((acc, activity) => {
      acc[activity.category] = (acc[activity.category] || 0) + (activity.duration / 60);
      return acc;
    }, {} as Record<string, number>);

    // Find peak performance time
    const hourPerformance = this.activities.reduce((acc, activity) => {
      const hour = activity.timestamp.getHours();
      acc[hour] = (acc[hour] || 0) + (activity.score || 0);
      return acc;
    }, {} as Record<number, number>);

    const peakHour = Object.keys(hourPerformance).reduce((a, b) => 
      hourPerformance[parseInt(a)] > hourPerformance[parseInt(b)] ? a : b
    );

    // Calculate consistency score
    const dailyActivity = this.activities.reduce((acc, activity) => {
      const day = activity.timestamp.toDateString();
      acc[day] = (acc[day] || 0) + activity.duration;
      return acc;
    }, {} as Record<string, number>);

    const consistencyScore = Math.min(100, Object.keys(dailyActivity).length * 20);

    // Calculate improvement rate
    const recentActivities = this.activities.filter(a => 
      a.timestamp > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
    );
    const olderActivities = this.activities.filter(a => 
      a.timestamp <= new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
    );

    const recentAvgScore = recentActivities.reduce((sum, a) => sum + (a.score || 0), 0) / recentActivities.length;
    const olderAvgScore = olderActivities.reduce((sum, a) => sum + (a.score || 0), 0) / olderActivities.length;
    const improvementRate = ((recentAvgScore - olderAvgScore) / olderAvgScore) * 100;

    return {
      totalHours,
      weeklyTrend: improvementRate,
      categoryBreakdown: {
        coding: categoryBreakdown.coding || 0,
        aptitude: categoryBreakdown.aptitude || 0,
        study: categoryBreakdown.study || 0,
        reading: categoryBreakdown.reading || 0,
      },
      peakPerformanceTime: `${peakHour}:00`,
      consistencyScore,
      improvementRate,
    };
  }

  // Generate personalized insights
  generateInsights(): AIInsight[] {
    const metrics = this.analyzePerformance();
    const insights: AIInsight[] = [];

    // Strength insight
    const strongestCategory = Object.keys(metrics.categoryBreakdown).reduce((a, b) =>
      metrics.categoryBreakdown[a as keyof typeof metrics.categoryBreakdown] > 
      metrics.categoryBreakdown[b as keyof typeof metrics.categoryBreakdown] ? a : b
    );

    insights.push({
      id: '1',
      type: 'strength',
      category: strongestCategory,
      title: `Strong Performance in ${strongestCategory.charAt(0).toUpperCase() + strongestCategory.slice(1)}`,
      description: `You've spent ${metrics.categoryBreakdown[strongestCategory as keyof typeof metrics.categoryBreakdown].toFixed(1)} hours on ${strongestCategory} this week. Your improvement rate is ${metrics.improvementRate.toFixed(1)}%.`,
      priority: 'low',
      actionRequired: false,
      confidence: 0.9,
      data: { category: strongestCategory, hours: metrics.categoryBreakdown[strongestCategory as keyof typeof metrics.categoryBreakdown] },
      timestamp: new Date(),
    });

    // Improvement insight
    const weakestCategory = Object.keys(metrics.categoryBreakdown).reduce((a, b) =>
      metrics.categoryBreakdown[a as keyof typeof metrics.categoryBreakdown] < 
      metrics.categoryBreakdown[b as keyof typeof metrics.categoryBreakdown] ? a : b
    );

    if (metrics.categoryBreakdown[weakestCategory as keyof typeof metrics.categoryBreakdown] < 2) {
      insights.push({
        id: '2',
        type: 'improvement',
        category: weakestCategory,
        title: `${weakestCategory.charAt(0).toUpperCase() + weakestCategory.slice(1)} Skills Need Attention`,
        description: `You've spent only ${metrics.categoryBreakdown[weakestCategory as keyof typeof metrics.categoryBreakdown].toFixed(1)} hours on ${weakestCategory} this week. AI recommends increasing to 1 hour daily for balanced preparation.`,
        priority: 'high',
        actionRequired: true,
        confidence: 0.85,
        data: { category: weakestCategory, currentHours: metrics.categoryBreakdown[weakestCategory as keyof typeof metrics.categoryBreakdown] },
        timestamp: new Date(),
      });
    }

    // Pattern insight
    insights.push({
      id: '3',
      type: 'pattern',
      category: 'performance',
      title: 'Peak Performance Time Detected',
      description: `Your concentration is highest around ${metrics.peakPerformanceTime}. Consider scheduling complex topics during this time.`,
      priority: 'medium',
      actionRequired: false,
      confidence: 0.75,
      data: { peakTime: metrics.peakPerformanceTime },
      timestamp: new Date(),
    });

    // Prediction insight
    const weeklyGoal = 20; // hours per week
    const currentProgress = metrics.totalHours;
    const daysRemaining = 7 - new Date().getDay();
    const projectedCompletion = currentProgress + (metrics.weeklyTrend / 100 * currentProgress * daysRemaining / 7);

    insights.push({
      id: '4',
      type: 'prediction',
      category: 'goals',
      title: 'Goal Achievement Forecast',
      description: `At your current pace, you'll achieve ${projectedCompletion > weeklyGoal ? 'exceed' : 'reach'} your weekly target. ${projectedCompletion > weeklyGoal ? 'Great progress!' : 'Keep up the momentum!'}`,
      priority: 'low',
      actionRequired: false,
      confidence: 0.7,
      data: { projected: projectedCompletion, goal: weeklyGoal },
      timestamp: new Date(),
    });

    return insights;
  }

  // Generate personalized recommendations
  generateRecommendations(): PersonalizedRecommendation[] {
    const metrics = this.analyzePerformance();
    const recommendations: PersonalizedRecommendation[] = [];

    // Identify weak areas and suggest improvements
    Object.entries(metrics.categoryBreakdown).forEach(([category, hours]) => {
      if (hours < 2) {
        recommendations.push({
          id: `rec-${category}`,
          title: `Increase ${category.charAt(0).toUpperCase() + category.slice(1)} Practice`,
          description: `Schedule 30 minutes of ${category} practice daily to improve your skills`,
          category,
          difficulty: 'easy',
          impact: 'high',
          timeRequired: '30 min/day',
          successProbability: 0.8,
          reason: `You've only spent ${hours.toFixed(1)} hours on ${category} this week`,
          relatedActivities: this.getRelatedActivities(category),
        });
      }
    });

    // Suggest optimal study times
    recommendations.push({
      id: 'rec-timing',
      title: 'Optimize Study Schedule',
      description: `Schedule your most challenging tasks around ${metrics.peakPerformanceTime} for better focus`,
      category: 'scheduling',
      difficulty: 'medium',
      impact: 'medium',
      timeRequired: 'Flexible',
      successProbability: 0.7,
      reason: `Your peak performance time is ${metrics.peakPerformanceTime}`,
      relatedActivities: ['Time blocking', 'Priority scheduling'],
    });

    // Consistency improvement
    if (metrics.consistencyScore < 80) {
      recommendations.push({
        id: 'rec-consistency',
        title: 'Improve Study Consistency',
        description: 'Aim for daily practice sessions, even if shorter, to build better habits',
        category: 'habits',
        difficulty: 'medium',
        impact: 'high',
        timeRequired: '15-30 min/day',
        successProbability: 0.9,
        reason: `Your consistency score is ${metrics.consistencyScore}%`,
        relatedActivities: ['Daily tracking', 'Habit building'],
      });
    }

    return recommendations;
  }

  private getRelatedActivities(category: string): string[] {
    const activityMap: Record<string, string[]> = {
      coding: ['LeetCode', 'HackerRank', 'Project building', 'Code reviews'],
      aptitude: ['Mock tests', 'Practice papers', 'Time management', 'Speed drills'],
      study: ['Note taking', 'Concept mapping', 'Group study', 'Flashcards'],
      reading: ['Tech blogs', 'Documentation', 'Books', 'Articles'],
    };
    return activityMap[category] || [];
  }
}

// Enhanced Service class for AI Insights with Backend Integration
export class AIInsightsService {
  private userId: string;

  constructor(userId: string) {
    this.userId = userId;
  }

  async getPersonalizedInsights(): Promise<AIInsight[]> {
    try {
      // Get student data from dataset
      const studentProfile = studentDataset.getStudentProfile(this.userId);
      const studySessions = studentDataset.getStudySessions(this.userId, 'week');
      
      if (!studentProfile || studySessions.length === 0) {
        return [];
      }

      // Generate feature vector for AI model
      const stats = studentDataset.getAggregatedStats(this.userId, 'week');
      const featureVector = {
        userId: this.userId,
        totalHours: stats.totalHours,
        categoryBreakdown: stats.categoryBreakdown,
        peakPerformanceTime: stats.peakPerformanceTime,
        consistencyScore: studentProfile.performance.consistencyScore,
        improvementRate: studentProfile.performance.improvementRate,
        avgScore: stats.averageScore,
        activities: studySessions
      };

      // Use AI model to generate insights
      const aiInsights = await aiModelEngine.generateInsights(
        aiModelEngine.generateFeatureVector(featureVector)
      );

      // Convert to our format
      return aiInsights.map((insight, index) => ({
        id: `insight-${index}`,
        type: insight.type,
        category: insight.category,
        title: insight.title,
        description: insight.description,
        priority: insight.priority,
        actionRequired: insight.priority === 'high',
        confidence: insight.confidence,
        data: { category: insight.category },
        timestamp: new Date()
      }));
    } catch (error) {
      console.error('Error generating insights:', error);
      return [];
    }
  }

  async getPersonalizedRecommendations(): Promise<PersonalizedRecommendation[]> {
    try {
      // Get student data
      const studentProfile = studentDataset.getStudentProfile(this.userId);
      const studySessions = studentDataset.getStudySessions(this.userId, 'week');
      
      if (!studentProfile) {
        return [];
      }

      // Generate feature vector
      const stats = studentDataset.getAggregatedStats(this.userId, 'week');
      const featureVector = {
        userId: this.userId,
        totalHours: stats.totalHours,
        categoryBreakdown: stats.categoryBreakdown,
        peakPerformanceTime: stats.peakPerformanceTime,
        consistencyScore: studentProfile.performance.consistencyScore,
        improvementRate: studentProfile.performance.improvementRate,
        avgScore: stats.averageScore,
        activities: studySessions
      };

      // Use AI model to generate recommendations
      const aiRecommendations = await aiModelEngine.generateRecommendations(
        aiModelEngine.generateFeatureVector(featureVector)
      );

      return aiRecommendations;
    } catch (error) {
      console.error('Error generating recommendations:', error);
      return [];
    }
  }

  async getPerformanceMetrics(): Promise<PerformanceMetrics> {
    try {
      const studentProfile = studentDataset.getStudentProfile(this.userId);
      const stats = studentDataset.getAggregatedStats(this.userId, 'week');
      
      if (!studentProfile) {
        throw new Error('Student profile not found');
      }

      return {
        totalHours: stats.totalHours,
        weeklyTrend: studentProfile.performance.improvementRate,
        categoryBreakdown: stats.categoryBreakdown,
        peakPerformanceTime: stats.peakPerformanceTime,
        consistencyScore: studentProfile.performance.consistencyScore,
        improvementRate: studentProfile.performance.improvementRate
      };
    } catch (error) {
      console.error('Error getting performance metrics:', error);
      throw error;
    }
  }

  async getWeeklyTrends(): Promise<any[]> {
    try {
      const studySessions = studentDataset.getStudySessions(this.userId, 'week');
      
      // Generate weekly trends based on actual data
      const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
      const trends = days.map((day, index) => {
        const dayOfWeek = index === 0 ? 1 : index; // Monday = 1
        const daySessions = studySessions.filter(session => {
          const sessionDay = session.startTime.getDay();
          return sessionDay === dayOfWeek;
        });

        const categoryTotals = daySessions.reduce((acc, session) => {
          acc[session.category] = (acc[session.category] || 0) + (session.duration / 60);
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

      return trends;
    } catch (error) {
      console.error('Error getting weekly trends:', error);
      return [];
    }
  }

  // Submit new activity data
  async submitActivity(activity: Omit<StudentActivity, 'id' | 'timestamp'>): Promise<string> {
    try {
      const sessionId = studentDataset.addStudySession({
        id: '',
        userId: this.userId,
        startTime: new Date(),
        endTime: new Date(Date.now() + activity.duration * 60000),
        duration: activity.duration,
        category: activity.category,
        topic: activity.topic,
        difficulty: activity.difficulty,
        score: activity.score,
        notes: '',
        environment: activity.environment || 'home',
        mood: activity.mood || 'focused',
        distractions: [],
        breaks: 0
      });

      return sessionId;
    } catch (error) {
      console.error('Error submitting activity:', error);
      throw error;
    }
  }

  // Get model performance metrics
  async getModelMetrics(): Promise<any> {
    return aiModelEngine.getModelMetrics();
  }

  // Submit feedback for model improvement
  async submitFeedback(insightId: string, feedback: {
    helpful: boolean;
    accuracy: number;
    comments?: string;
  }): Promise<void> {
    try {
      await api.submitFeedback(this.userId, insightId, feedback);
    } catch (error) {
      console.error('Error submitting feedback:', error);
      throw error;
    }
  }
}

// Export singleton instance
export const aiInsightsService = new AIInsightsService('user1');
