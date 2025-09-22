import React, { useState, useEffect } from 'react';
import { Clock, BookOpen, Code, Brain, Target, Save, Plus, X, Calendar } from 'lucide-react';
import { useUserData } from '../../hooks/useUserData';

interface ActivityTrackerProps {
  onActivityAdded?: () => void;
}

const ActivityTracker: React.FC<ActivityTrackerProps> = ({ onActivityAdded }) => {
  const { addActivity, userProfile } = useUserData();
  const [isOpen, setIsOpen] = useState(false);
  const [isTracking, setIsTracking] = useState(false);
  const [startTime, setStartTime] = useState<Date | null>(null);
  const [elapsedTime, setElapsedTime] = useState(0);

  const [formData, setFormData] = useState({
    category: 'coding' as 'coding' | 'aptitude' | 'study' | 'reading',
    topic: '',
    difficulty: 'medium' as 'easy' | 'medium' | 'hard',
    score: '',
    notes: '',
    mood: 'focused' as 'focused' | 'distracted' | 'tired' | 'energetic',
    environment: 'home' as 'home' | 'library' | 'classroom' | 'online',
    duration: 0
  });

  // Timer for real-time tracking
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isTracking && startTime) {
      interval = setInterval(() => {
        const now = new Date();
        const diff = Math.floor((now.getTime() - startTime.getTime()) / 1000);
        setElapsedTime(diff);
        setFormData(prev => ({ ...prev, duration: diff }));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTracking, startTime]);

  const startTracking = () => {
    setIsTracking(true);
    setStartTime(new Date());
    setElapsedTime(0);
  };

  const stopTracking = () => {
    setIsTracking(false);
    setStartTime(null);
  };

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.duration < 1) {
      alert('Please track at least 1 minute of activity');
      return;
    }

    try {
      await addActivity({
        category: formData.category,
        topic: formData.topic,
        difficulty: formData.difficulty,
        score: formData.score ? parseInt(formData.score) : undefined,
        notes: formData.notes,
        mood: formData.mood,
        environment: formData.environment,
        duration: formData.duration
      });

      // Reset form
      setFormData({
        category: 'coding',
        topic: '',
        difficulty: 'medium',
        score: '',
        notes: '',
        mood: 'focused',
        environment: 'home',
        duration: 0
      });
      setIsOpen(false);
      stopTracking();
      
      if (onActivityAdded) {
        onActivityAdded();
      }

      alert('Activity logged successfully! 🎉');
    } catch (error) {
      console.error('Error adding activity:', error);
      alert('Failed to log activity. Please try again.');
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'coding': return <Code className="h-5 w-5" />;
      case 'aptitude': return <Target className="h-5 w-5" />;
      case 'study': return <BookOpen className="h-5 w-5" />;
      case 'reading': return <Brain className="h-5 w-5" />;
      default: return <Clock className="h-5 w-5" />;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'coding': return 'from-blue-500 to-blue-600';
      case 'aptitude': return 'from-purple-500 to-purple-600';
      case 'study': return 'from-green-500 to-green-600';
      case 'reading': return 'from-orange-500 to-orange-600';
      default: return 'from-gray-500 to-gray-600';
    }
  };

  return (
    <>
      {/* Floating Action Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 w-16 h-16 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center text-white z-50"
      >
        <Plus className="h-8 w-8" />
      </button>

      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
                Track Your Activity
              </h2>
              <button
                onClick={() => {
                  setIsOpen(false);
                  stopTracking();
                }}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Timer Section */}
              <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl p-6">
                <div className="text-center">
                  <div className="text-4xl font-mono font-bold text-gray-800 mb-2">
                    {formatTime(elapsedTime)}
                  </div>
                  <div className="flex justify-center space-x-4">
                    {!isTracking ? (
                      <button
                        type="button"
                        onClick={startTracking}
                        className="px-6 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl hover:shadow-lg transition-all duration-200 flex items-center space-x-2"
                      >
                        <Clock className="h-5 w-5" />
                        <span>Start Tracking</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={stopTracking}
                        className="px-6 py-3 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-xl hover:shadow-lg transition-all duration-200 flex items-center space-x-2"
                      >
                        <X className="h-5 w-5" />
                        <span>Stop</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Category Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Activity Category</label>
                <div className="grid grid-cols-2 gap-3">
                  {['coding', 'aptitude', 'study', 'reading'].map((category) => (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, category: category as any }))}
                      className={`p-4 rounded-2xl border-2 transition-all duration-200 flex items-center space-x-3 ${
                        formData.category === category
                          ? `border-transparent bg-gradient-to-r ${getCategoryColor(category)} text-white shadow-lg`
                          : 'border-gray-200 hover:border-gray-300 bg-white'
                      }`}
                    >
                      {getCategoryIcon(category)}
                      <span className="font-medium capitalize">{category}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Topic */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Topic/Subject</label>
                <input
                  type="text"
                  value={formData.topic}
                  onChange={(e) => setFormData(prev => ({ ...prev, topic: e.target.value }))}
                  placeholder="e.g., React Hooks, Algebra, Data Structures..."
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:border-pink-400 focus:ring-2 focus:ring-pink-100 outline-none"
                  required
                />
              </div>

              {/* Difficulty and Score */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Difficulty</label>
                  <select
                    value={formData.difficulty}
                    onChange={(e) => setFormData(prev => ({ ...prev, difficulty: e.target.value as any }))}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:border-pink-400 focus:ring-2 focus:ring-pink-100 outline-none"
                  >
                    <option value="easy">Easy</option>
                    <option value="medium">Medium</option>
                    <option value="hard">Hard</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Score (Optional)</label>
                  <input
                    type="number"
                    value={formData.score}
                    onChange={(e) => setFormData(prev => ({ ...prev, score: e.target.value }))}
                    placeholder="0-100"
                    min="0"
                    max="100"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:border-pink-400 focus:ring-2 focus:ring-pink-100 outline-none"
                  />
                </div>
              </div>

              {/* Mood and Environment */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Mood</label>
                  <select
                    value={formData.mood}
                    onChange={(e) => setFormData(prev => ({ ...prev, mood: e.target.value as any }))}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:border-pink-400 focus:ring-2 focus:ring-pink-100 outline-none"
                  >
                    <option value="focused">Focused</option>
                    <option value="energetic">Energetic</option>
                    <option value="distracted">Distracted</option>
                    <option value="tired">Tired</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Environment</label>
                  <select
                    value={formData.environment}
                    onChange={(e) => setFormData(prev => ({ ...prev, environment: e.target.value as any }))}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:border-pink-400 focus:ring-2 focus:ring-pink-100 outline-none"
                  >
                    <option value="home">Home</option>
                    <option value="library">Library</option>
                    <option value="classroom">Classroom</option>
                    <option value="online">Online</option>
                  </select>
                </div>
              </div>

              {/* Notes */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Notes (Optional)</label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
                  placeholder="Any additional notes about your study session..."
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:border-pink-400 focus:ring-2 focus:ring-pink-100 outline-none resize-none"
                />
              </div>

              {/* Submit Button */}
              <div className="flex justify-end space-x-4">
                <button
                  type="button"
                  onClick={() => {
                    setIsOpen(false);
                    stopTracking();
                  }}
                  className="px-6 py-3 border border-gray-200 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={formData.duration < 1}
                  className="px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-xl hover:shadow-lg transition-all duration-200 flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Save className="h-5 w-5" />
                  <span>Log Activity</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default ActivityTracker;

