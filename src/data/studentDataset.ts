// Student Dataset Management System
// This file manages the student activity dataset used for training and inference

export interface StudentProfile {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'faculty';
  joinDate: Date;
  preferences: {
    studyGoals: string[];
    targetHoursPerWeek: number;
    preferredSubjects: string[];
    studyTime: string;
    difficultyPreference: 'easy' | 'medium' | 'hard';
  };
  performance: {
    totalStudyHours: number;
    averageScore: number;
    consistencyScore: number;
    improvementRate: number;
  };
}

export interface StudySession {
  id: string;
  userId: string;
  startTime: Date;
  endTime: Date;
  duration: number; // in minutes
  category: 'coding' | 'aptitude' | 'study' | 'reading';
  topic: string;
  difficulty: 'easy' | 'medium' | 'hard';
  score?: number;
  notes?: string;
  environment: 'home' | 'library' | 'classroom' | 'online';
  mood: 'focused' | 'distracted' | 'tired' | 'energetic';
  distractions: string[];
  breaks: number;
}

export interface Goal {
  id: string;
  userId: string;
  title: string;
  description: string;
  category: string;
  targetValue: number;
  currentValue: number;
  unit: string;
  deadline: Date;
  status: 'active' | 'completed' | 'paused' | 'failed';
  createdAt: Date;
  updatedAt: Date;
}

// Comprehensive Student Dataset
export class StudentDataset {
  private students: Map<string, StudentProfile> = new Map();
  private sessions: Map<string, StudySession[]> = new Map();
  private goals: Map<string, Goal[]> = new Map();

  constructor() {
    this.initializeMockData();
  }

  // Initialize with mock data for demonstration
  private initializeMockData(): void {
    // Mock student profiles
    const mockStudents: StudentProfile[] = [
      {
        id: 'user1',
        name: 'Alex Johnson',
        email: 'alex.johnson@email.com',
        role: 'student',
        joinDate: new Date('2024-01-01'),
        preferences: {
          studyGoals: ['Coding', 'Data Structures', 'Algorithms'],
          targetHoursPerWeek: 25,
          preferredSubjects: ['Programming', 'Mathematics'],
          studyTime: 'morning',
          difficultyPreference: 'medium'
        },
        performance: {
          totalStudyHours: 45.5,
          averageScore: 82.3,
          consistencyScore: 85,
          improvementRate: 12.5
        }
      },
      {
        id: 'user2',
        name: 'Sarah Chen',
        email: 'sarah.chen@email.com',
        role: 'student',
        joinDate: new Date('2024-01-05'),
        preferences: {
          studyGoals: ['Aptitude', 'Logical Reasoning'],
          targetHoursPerWeek: 20,
          preferredSubjects: ['Quantitative Aptitude', 'Verbal Reasoning'],
          studyTime: 'evening',
          difficultyPreference: 'hard'
        },
        performance: {
          totalStudyHours: 32.0,
          averageScore: 78.9,
          consistencyScore: 72,
          improvementRate: 8.3
        }
      }
    ];

    // Mock study sessions
    const mockSessions: StudySession[] = [
      {
        id: 'session1',
        userId: 'user1',
        startTime: new Date('2024-01-15T09:00:00'),
        endTime: new Date('2024-01-15T11:00:00'),
        duration: 120,
        category: 'coding',
        topic: 'React Hooks',
        difficulty: 'medium',
        score: 85,
        notes: 'Good understanding of useState and useEffect',
        environment: 'home',
        mood: 'focused',
        distractions: [],
        breaks: 1
      },
      {
        id: 'session2',
        userId: 'user1',
        startTime: new Date('2024-01-15T14:00:00'),
        endTime: new Date('2024-01-15T15:30:00'),
        duration: 90,
        category: 'aptitude',
        topic: 'Quantitative Aptitude',
        difficulty: 'hard',
        score: 72,
        notes: 'Struggled with probability problems',
        environment: 'library',
        mood: 'tired',
        distractions: ['noise'],
        breaks: 2
      },
      {
        id: 'session3',
        userId: 'user1',
        startTime: new Date('2024-01-16T10:00:00'),
        endTime: new Date('2024-01-16T12:30:00'),
        duration: 150,
        category: 'coding',
        topic: 'TypeScript',
        difficulty: 'medium',
        score: 78,
        notes: 'Learning type definitions',
        environment: 'home',
        mood: 'energetic',
        distractions: [],
        breaks: 1
      },
      {
        id: 'session4',
        userId: 'user2',
        startTime: new Date('2024-01-15T19:00:00'),
        endTime: new Date('2024-01-15T21:00:00'),
        duration: 120,
        category: 'aptitude',
        topic: 'Logical Reasoning',
        difficulty: 'hard',
        score: 68,
        notes: 'Need more practice with syllogisms',
        environment: 'home',
        mood: 'focused',
        distractions: [],
        breaks: 1
      }
    ];

    // Mock goals
    const mockGoals: Goal[] = [
      {
        id: 'goal1',
        userId: 'user1',
        title: 'Complete React Course',
        description: 'Finish the complete React development course',
        category: 'coding',
        targetValue: 40,
        currentValue: 25,
        unit: 'hours',
        deadline: new Date('2024-02-15'),
        status: 'active',
        createdAt: new Date('2024-01-01'),
        updatedAt: new Date('2024-01-15')
      },
      {
        id: 'goal2',
        userId: 'user1',
        title: 'Improve Aptitude Scores',
        description: 'Achieve 80+ in aptitude mock tests',
        category: 'aptitude',
        targetValue: 80,
        currentValue: 72,
        unit: 'score',
        deadline: new Date('2024-03-01'),
        status: 'active',
        createdAt: new Date('2024-01-01'),
        updatedAt: new Date('2024-01-15')
      }
    ];

    // Populate datasets
    mockStudents.forEach(student => {
      this.students.set(student.id, student);
      this.sessions.set(student.id, mockSessions.filter(s => s.userId === student.id));
      this.goals.set(student.id, mockGoals.filter(g => g.userId === student.id));
    });
  }

  // Get student profile
  getStudentProfile(userId: string): StudentProfile | undefined {
    return this.students.get(userId);
  }

  // Get study sessions for a user
  getStudySessions(userId: string, timeframe?: 'week' | 'month' | 'quarter'): StudySession[] {
    const sessions = this.sessions.get(userId) || [];
    
    if (!timeframe) return sessions;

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

    return sessions.filter(session => session.startTime >= cutoff);
  }

  // Get goals for a user
  getUserGoals(userId: string): Goal[] {
    return this.goals.get(userId) || [];
  }

  // Add new study session
  addStudySession(session: Omit<StudySession, 'id'>): string {
    const sessionId = `session_${Date.now()}`;
    const newSession: StudySession = {
      ...session,
      id: sessionId
    };

    const userSessions = this.sessions.get(session.userId) || [];
    userSessions.push(newSession);
    this.sessions.set(session.userId, userSessions);

    // Update student performance metrics
    this.updateStudentPerformance(session.userId);

    return sessionId;
  }

  // Update student performance metrics
  private updateStudentPerformance(userId: string): void {
    const student = this.students.get(userId);
    const sessions = this.sessions.get(userId) || [];

    if (!student) return;

    const totalHours = sessions.reduce((sum, session) => sum + (session.duration / 60), 0);
    const averageScore = sessions
      .filter(s => s.score !== undefined)
      .reduce((sum, session) => sum + (session.score || 0), 0) / sessions.filter(s => s.score !== undefined).length;

    // Calculate consistency score based on study frequency
    const studyDays = new Set(sessions.map(s => s.startTime.toDateString())).size;
    const daysSinceJoin = Math.max(1, Math.floor((Date.now() - student.joinDate.getTime()) / (1000 * 60 * 60 * 24)));
    const consistencyScore = Math.min(100, (studyDays / daysSinceJoin) * 100);

    student.performance = {
      totalStudyHours: totalHours,
      averageScore: averageScore || 0,
      consistencyScore,
      improvementRate: student.performance.improvementRate // Keep existing or calculate new
    };

    this.students.set(userId, student);
  }

  // Get aggregated statistics
  getAggregatedStats(userId: string, timeframe: 'week' | 'month' | 'quarter' = 'week') {
    const sessions = this.getStudySessions(userId, timeframe);
    
    const categoryBreakdown = sessions.reduce((acc, session) => {
      acc[session.category] = (acc[session.category] || 0) + (session.duration / 60);
      return acc;
    }, {} as Record<string, number>);

    const totalHours = Object.values(categoryBreakdown).reduce((sum, hours) => sum + hours, 0);
    
    const avgSessionLength = sessions.length > 0 
      ? sessions.reduce((sum, session) => sum + session.duration, 0) / sessions.length / 60
      : 0;

    const moodDistribution = sessions.reduce((acc, session) => {
      acc[session.mood] = (acc[session.mood] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const environmentDistribution = sessions.reduce((acc, session) => {
      acc[session.environment] = (acc[session.environment] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    // Find peak performance time
    const hourPerformance = sessions.reduce((acc, session) => {
      const hour = session.startTime.getHours();
      acc[hour] = (acc[hour] || 0) + (session.score || 0);
      return acc;
    }, {} as Record<number, number>);

    const peakHour = Object.keys(hourPerformance).length > 0
      ? Object.keys(hourPerformance).reduce((a, b) => 
          hourPerformance[parseInt(a)] > hourPerformance[parseInt(b)] ? a : b
        )
      : '12';

    return {
      totalHours,
      categoryBreakdown,
      avgSessionLength,
      moodDistribution,
      environmentDistribution,
      peakPerformanceTime: `${peakHour}:00`,
      totalSessions: sessions.length,
      averageScore: sessions.filter(s => s.score).reduce((sum, s) => sum + (s.score || 0), 0) / sessions.filter(s => s.score).length || 0
    };
  }

  // Export data for ML training
  exportTrainingData(): any[] {
    const trainingData = [];
    
    for (const [userId, sessions] of this.sessions) {
      const stats = this.getAggregatedStats(userId, 'month');
      const student = this.getStudentProfile(userId);
      
      if (student) {
        trainingData.push({
          userId,
          features: {
            totalStudyHours: stats.totalHours,
            avgSessionLength: stats.avgSessionLength,
            studyConsistency: student.performance.consistencyScore / 100,
            peakPerformanceHour: parseInt(stats.peakPerformanceTime.split(':')[0]),
            codingHours: stats.categoryBreakdown.coding || 0,
            aptitudeHours: stats.categoryBreakdown.aptitude || 0,
            studyHours: stats.categoryBreakdown.study || 0,
            readingHours: stats.categoryBreakdown.reading || 0,
            avgScore: stats.averageScore,
            improvementRate: student.performance.improvementRate / 100,
            moodDistribution: stats.moodDistribution,
            environmentPreference: stats.environmentDistribution,
            targetHoursPerWeek: student.preferences.targetHoursPerWeek,
            difficultyPreference: student.preferences.difficultyPreference
          },
          sessions: sessions.map(s => ({
            category: s.category,
            duration: s.duration,
            difficulty: s.difficulty,
            score: s.score,
            mood: s.mood,
            environment: s.environment,
            hour: s.startTime.getHours()
          }))
        });
      }
    }
    
    return trainingData;
  }

  // Get dataset metrics
  getDatasetMetrics(): any {
    const totalStudents = this.students.size;
    const totalSessions = Array.from(this.sessions.values()).reduce((sum, sessions) => sum + sessions.length, 0);
    const totalHours = Array.from(this.sessions.values())
      .flat()
      .reduce((sum, session) => sum + (session.duration / 60), 0);

    return {
      totalStudents,
      totalSessions,
      totalStudyHours: totalHours,
      averageSessionsPerStudent: totalStudents > 0 ? totalSessions / totalStudents : 0,
      averageHoursPerStudent: totalStudents > 0 ? totalHours / totalStudents : 0,
      lastUpdated: new Date()
    };
  }
}

// Export singleton instance
export const studentDataset = new StudentDataset();

