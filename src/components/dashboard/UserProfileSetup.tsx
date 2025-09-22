import React, { useState } from 'react';
import { User, Target, Clock, BookOpen, Save, Check } from 'lucide-react';
import { useUserData } from '../../hooks/useUserData';

interface UserProfileSetupProps {
  onComplete?: () => void;
}

const UserProfileSetup: React.FC<UserProfileSetupProps> = ({ onComplete }) => {
  const { updateProfile, userProfile } = useUserData();
  const [currentStep, setCurrentStep] = useState(1);
  const [isComplete, setIsComplete] = useState(false);

  const [profileData, setProfileData] = useState({
    name: userProfile?.name || '',
    email: userProfile?.email || '',
    studyGoals: userProfile?.studyGoals || [],
    targetHoursPerWeek: userProfile?.targetHoursPerWeek || 20,
    preferredSubjects: userProfile?.preferredSubjects || [],
    studyTime: userProfile?.studyTime || 'morning',
    difficultyPreference: userProfile?.difficultyPreference || 'medium'
  });

  const studyGoalOptions = [
    'Coding & Programming',
    'Data Structures & Algorithms',
    'Quantitative Aptitude',
    'Logical Reasoning',
    'Verbal Ability',
    'Computer Science Fundamentals',
    'Mathematics',
    'Problem Solving',
    'Technical Interview Prep',
    'Academic Studies'
  ];

  const subjectOptions = [
    'Programming',
    'Mathematics',
    'Data Science',
    'Web Development',
    'Mobile Development',
    'Database Management',
    'System Design',
    'Computer Networks',
    'Operating Systems',
    'Software Engineering'
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      await updateProfile({
        id: userProfile?.id || 'user1',
        ...profileData
      });
      
      setIsComplete(true);
      setTimeout(() => {
        if (onComplete) onComplete();
      }, 2000);
    } catch (error) {
      console.error('Error updating profile:', error);
      alert('Failed to save profile. Please try again.');
    }
  };

  const toggleArrayItem = (array: string[], item: string, setter: (value: string[]) => void) => {
    if (array.includes(item)) {
      setter(array.filter(i => i !== item));
    } else {
      setter([...array, item]);
    }
  };

  if (isComplete) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl p-8 max-w-md w-full text-center shadow-xl">
          <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check className="h-10 w-10 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Profile Setup Complete!</h2>
          <p className="text-gray-600 mb-6">
            Your personalized learning journey starts now. Let's begin tracking your progress!
          </p>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div className="bg-gradient-to-r from-green-500 to-green-600 h-2 rounded-full animate-pulse"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl p-8 max-w-2xl w-full shadow-xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <User className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent mb-2">
            Welcome to SkillSync!
          </h1>
          <p className="text-gray-600">Let's personalize your learning experience</p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-gray-500 mb-2">
            <span>Step {currentStep} of 3</span>
            <span>{Math.round((currentStep / 3) * 100)}% Complete</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-pink-500 to-purple-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${(currentStep / 3) * 100}%` }}
            ></div>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Step 1: Basic Information */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Basic Information</h2>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                <input
                  type="text"
                  value={profileData.name}
                  onChange={(e) => setProfileData(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="Enter your full name"
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:border-pink-400 focus:ring-2 focus:ring-pink-100 outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  value={profileData.email}
                  onChange={(e) => setProfileData(prev => ({ ...prev, email: e.target.value }))}
                  placeholder="Enter your email"
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:border-pink-400 focus:ring-2 focus:ring-pink-100 outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Target Hours Per Week</label>
                <div className="flex items-center space-x-3">
                  <Clock className="h-5 w-5 text-gray-400" />
                  <input
                    type="number"
                    value={profileData.targetHoursPerWeek}
                    onChange={(e) => setProfileData(prev => ({ ...prev, targetHoursPerWeek: parseInt(e.target.value) }))}
                    min="1"
                    max="100"
                    className="flex-1 px-4 py-3 border border-gray-200 rounded-xl focus:border-pink-400 focus:ring-2 focus:ring-pink-100 outline-none"
                  />
                  <span className="text-gray-500">hours</span>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Study Goals */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Study Goals</h2>
              <p className="text-gray-600 mb-4">Select your primary learning objectives</p>
              
              <div className="grid grid-cols-2 gap-3">
                {studyGoalOptions.map((goal) => (
                  <button
                    key={goal}
                    type="button"
                    onClick={() => toggleArrayItem(profileData.studyGoals, goal, (value) => setProfileData(prev => ({ ...prev, studyGoals: value })))}
                    className={`p-3 rounded-xl border-2 transition-all duration-200 text-left ${
                      profileData.studyGoals.includes(goal)
                        ? 'border-pink-400 bg-pink-50 text-pink-700'
                        : 'border-gray-200 hover:border-gray-300 text-gray-700'
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      <Target className="h-4 w-4" />
                      <span className="text-sm font-medium">{goal}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 3: Preferences */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Learning Preferences</h2>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Preferred Subjects</label>
                <div className="grid grid-cols-2 gap-3">
                  {subjectOptions.map((subject) => (
                    <button
                      key={subject}
                      type="button"
                      onClick={() => toggleArrayItem(profileData.preferredSubjects, subject, (value) => setProfileData(prev => ({ ...prev, preferredSubjects: value })))}
                      className={`p-3 rounded-xl border-2 transition-all duration-200 text-left ${
                        profileData.preferredSubjects.includes(subject)
                          ? 'border-purple-400 bg-purple-50 text-purple-700'
                          : 'border-gray-200 hover:border-gray-300 text-gray-700'
                      }`}
                    >
                      <div className="flex items-center space-x-2">
                        <BookOpen className="h-4 w-4" />
                        <span className="text-sm font-medium">{subject}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Study Time</label>
                  <select
                    value={profileData.studyTime}
                    onChange={(e) => setProfileData(prev => ({ ...prev, studyTime: e.target.value }))}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:border-pink-400 focus:ring-2 focus:ring-pink-100 outline-none"
                  >
                    <option value="morning">Morning (6AM - 12PM)</option>
                    <option value="afternoon">Afternoon (12PM - 6PM)</option>
                    <option value="evening">Evening (6PM - 12AM)</option>
                    <option value="night">Night (12AM - 6AM)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Difficulty Preference</label>
                  <select
                    value={profileData.difficultyPreference}
                    onChange={(e) => setProfileData(prev => ({ ...prev, difficultyPreference: e.target.value as any }))}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:border-pink-400 focus:ring-2 focus:ring-pink-100 outline-none"
                  >
                    <option value="easy">Easy - Build confidence</option>
                    <option value="medium">Medium - Balanced challenge</option>
                    <option value="hard">Hard - Maximum growth</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-8">
            {currentStep > 1 ? (
              <button
                type="button"
                onClick={() => setCurrentStep(prev => prev - 1)}
                className="px-6 py-3 border border-gray-200 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors"
              >
                Previous
              </button>
            ) : (
              <div></div>
            )}

            {currentStep < 3 ? (
              <button
                type="button"
                onClick={() => setCurrentStep(prev => prev + 1)}
                className="px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-xl hover:shadow-lg transition-all duration-200"
              >
                Next
              </button>
            ) : (
              <button
                type="submit"
                className="px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-xl hover:shadow-lg transition-all duration-200 flex items-center space-x-2"
              >
                <Save className="h-5 w-5" />
                <span>Complete Setup</span>
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default UserProfileSetup;

