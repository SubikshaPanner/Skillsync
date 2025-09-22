import React, { useState } from 'react';
import { Plus, Clock, Bell, BellOff, CheckCircle, Circle, Target, Calendar, TrendingUp } from 'lucide-react';

interface Task {
  id: string;
  name: string;
  category: string;
  duration: number;
  completed: boolean;
  hasAlarm: boolean;
  alarmTime?: string;
}

interface TimeSegment {
  id: 'morning' | 'afternoon' | 'night';
  label: string;
  time: string;
  icon: string;
  gradient: string;
  tasks: Task[];
}

const DailyTracker: React.FC = () => {
  const [segments, setSegments] = useState<TimeSegment[]>([
    {
      id: 'morning',
      label: 'Morning Session',
      time: '6:00 AM - 12:00 PM',
      icon: '🌅',
      gradient: 'from-yellow-400 to-orange-500',
      tasks: [
        {
          id: '1',
          name: 'Data Structures Practice',
          category: 'Coding',
          duration: 120,
          completed: true,
          hasAlarm: true,
          alarmTime: '08:00'
        }
      ]
    },
    {
      id: 'afternoon',
      label: 'Afternoon Session',
      time: '12:00 PM - 6:00 PM',
      icon: '☀️',
      gradient: 'from-blue-400 to-purple-500',
      tasks: [
        {
          id: '2',
          name: 'Aptitude Practice',
          category: 'Aptitude',
          duration: 90,
          completed: false,
          hasAlarm: true,
          alarmTime: '14:00'
        }
      ]
    },
    {
      id: 'night',
      label: 'Night Session',
      time: '6:00 PM - 10:00 PM',
      icon: '🌙',
      gradient: 'from-purple-500 to-pink-500',
      tasks: [
        {
          id: '3',
          name: 'Technical Reading',
          category: 'Study',
          duration: 60,
          completed: false,
          hasAlarm: false
        }
      ]
    }
  ]);

  const [showAddTask, setShowAddTask] = useState<string | null>(null);
  const [newTask, setNewTask] = useState({
    name: '',
    category: 'Study',
    duration: 60,
    hasAlarm: false,
    alarmTime: ''
  });

  const categories = ['Study', 'Coding', 'Aptitude', 'Reading', 'Project Work', 'Research'];

  const addTask = (segmentId: string) => {
    if (!newTask.name.trim()) return;

    const task: Task = {
      id: Date.now().toString(),
      name: newTask.name,
      category: newTask.category,
      duration: newTask.duration,
      completed: false,
      hasAlarm: newTask.hasAlarm,
      alarmTime: newTask.hasAlarm ? newTask.alarmTime : undefined
    };

    setSegments(segments.map(segment =>
      segment.id === segmentId
        ? { ...segment, tasks: [...segment.tasks, task] }
        : segment
    ));

    setNewTask({ name: '', category: 'Study', duration: 60, hasAlarm: false, alarmTime: '' });
    setShowAddTask(null);
  };

  const toggleTask = (segmentId: string, taskId: string) => {
    setSegments(segments.map(segment =>
      segment.id === segmentId
        ? {
            ...segment,
            tasks: segment.tasks.map(task =>
              task.id === taskId ? { ...task, completed: !task.completed } : task
            )
          }
        : segment
    ));
  };

  const toggleAlarm = (segmentId: string, taskId: string) => {
    setSegments(segments.map(segment =>
      segment.id === segmentId
        ? {
            ...segment,
            tasks: segment.tasks.map(task =>
              task.id === taskId ? { ...task, hasAlarm: !task.hasAlarm } : task
            )
          }
        : segment
    ));
  };

  const totalTasks = segments.reduce((acc, segment) => acc + segment.tasks.length, 0);
  const completedTasks = segments.reduce((acc, segment) => 
    acc + segment.tasks.filter(task => task.completed).length, 0
  );
  const totalHours = segments.reduce((acc, segment) => 
    acc + segment.tasks.reduce((segAcc, task) => segAcc + task.duration, 0), 0
  ) / 60;

  return (
    <div className="space-y-6">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 border border-pink-100 hover:shadow-lg transition-all duration-300">
          <div className="flex items-center space-x-3 mb-2">
            <Target className="h-8 w-8 text-pink-500" />
            <h3 className="text-lg font-semibold text-gray-800">Today's Progress</h3>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-gray-800">{completedTasks}/{totalTasks}</span>
            <span className="text-sm text-gray-500">tasks</span>
          </div>
          <div className="mt-2 bg-gray-200 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-pink-500 to-purple-500 h-2 rounded-full transition-all duration-500"
              style={{ width: `${totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0}%` }}
            ></div>
          </div>
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 border border-purple-100 hover:shadow-lg transition-all duration-300">
          <div className="flex items-center space-x-3 mb-2">
            <Clock className="h-8 w-8 text-purple-500" />
            <h3 className="text-lg font-semibold text-gray-800">Study Hours</h3>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-gray-800">{totalHours.toFixed(1)}</span>
            <span className="text-sm text-gray-500">hours</span>
          </div>
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 border border-blue-100 hover:shadow-lg transition-all duration-300">
          <div className="flex items-center space-x-3 mb-2">
            <Calendar className="h-8 w-8 text-blue-500" />
            <h3 className="text-lg font-semibold text-gray-800">Current Streak</h3>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-gray-800">7</span>
            <span className="text-sm text-gray-500">days</span>
            <span className="text-xl">🔥</span>
          </div>
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 border border-green-100 hover:shadow-lg transition-all duration-300">
          <div className="flex items-center space-x-3 mb-2">
            <TrendingUp className="h-8 w-8 text-green-500" />
            <h3 className="text-lg font-semibold text-gray-800">Weekly Growth</h3>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-gray-800">+23%</span>
            <span className="text-sm text-gray-500">improvement</span>
          </div>
        </div>
      </div>

      {/* Time Segments */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {segments.map((segment) => (
          <div key={segment.id} className="bg-white/80 backdrop-blur-sm rounded-3xl border border-pink-100 overflow-hidden hover:shadow-xl transition-all duration-300">
            {/* Segment Header */}
            <div className={`bg-gradient-to-r ${segment.gradient} p-6 text-white`}>
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center space-x-3 mb-2">
                    <span className="text-2xl">{segment.icon}</span>
                    <h3 className="text-xl font-bold">{segment.label}</h3>
                  </div>
                  <p className="text-white/80">{segment.time}</p>
                </div>
                <button
                  onClick={() => setShowAddTask(segment.id)}
                  className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center hover:bg-white/30 transition-colors duration-200"
                >
                  <Plus className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Tasks List */}
            <div className="p-6 space-y-4">
              {segment.tasks.map((task) => (
                <div
                  key={task.id}
                  className={`p-4 rounded-2xl border-2 transition-all duration-300 ${
                    task.completed
                      ? 'border-green-200 bg-green-50'
                      : 'border-gray-200 bg-white hover:border-pink-200 hover:shadow-md'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <button
                        onClick={() => toggleTask(segment.id, task.id)}
                        className={`transition-colors duration-200 ${
                          task.completed ? 'text-green-500' : 'text-gray-400 hover:text-pink-500'
                        }`}
                      >
                        {task.completed ? (
                          <CheckCircle className="h-6 w-6" />
                        ) : (
                          <Circle className="h-6 w-6" />
                        )}
                      </button>
                      <div>
                        <h4 className={`font-medium ${task.completed ? 'text-green-700 line-through' : 'text-gray-800'}`}>
                          {task.name}
                        </h4>
                        <p className="text-sm text-gray-500">{task.category} • {task.duration} min</p>
                      </div>
                    </div>
                    
                    <button
                      onClick={() => toggleAlarm(segment.id, task.id)}
                      className={`p-2 rounded-xl transition-colors duration-200 ${
                        task.hasAlarm
                          ? 'text-orange-500 bg-orange-100 hover:bg-orange-200'
                          : 'text-gray-400 hover:text-orange-500 hover:bg-orange-50'
                      }`}
                    >
                      {task.hasAlarm ? <Bell className="h-4 w-4" /> : <BellOff className="h-4 w-4" />}
                    </button>
                  </div>
                  
                  {task.hasAlarm && task.alarmTime && (
                    <div className="flex items-center space-x-2 text-sm text-orange-600 bg-orange-50 px-3 py-1 rounded-xl">
                      <Clock className="h-3 w-3" />
                      <span>Reminder set for {task.alarmTime}</span>
                    </div>
                  )}
                </div>
              ))}

              {/* Add Task Form */}
              {showAddTask === segment.id && (
                <div className="p-4 bg-gradient-to-r from-pink-50 to-purple-50 rounded-2xl border border-pink-200">
                  <div className="space-y-4">
                    <input
                      type="text"
                      placeholder="Task name"
                      value={newTask.name}
                      onChange={(e) => setNewTask({ ...newTask, name: e.target.value })}
                      className="w-full px-4 py-2 border border-pink-200 rounded-xl focus:border-pink-400 focus:ring-2 focus:ring-pink-100 outline-none"
                    />
                    
                    <div className="grid grid-cols-2 gap-3">
                      <select
                        value={newTask.category}
                        onChange={(e) => setNewTask({ ...newTask, category: e.target.value })}
                        className="px-3 py-2 border border-pink-200 rounded-xl focus:border-pink-400 outline-none"
                      >
                        {categories.map(cat => (
                          <option key={cat} value={cat}>{cat}</option>
                        ))}
                      </select>
                      
                      <input
                        type="number"
                        placeholder="Duration (min)"
                        value={newTask.duration}
                        onChange={(e) => setNewTask({ ...newTask, duration: parseInt(e.target.value) || 60 })}
                        className="px-3 py-2 border border-pink-200 rounded-xl focus:border-pink-400 outline-none"
                      />
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <label className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          checked={newTask.hasAlarm}
                          onChange={(e) => setNewTask({ ...newTask, hasAlarm: e.target.checked })}
                          className="rounded border-pink-300 text-pink-500 focus:ring-pink-500"
                        />
                        <span className="text-sm text-gray-700">Set reminder</span>
                      </label>
                      
                      {newTask.hasAlarm && (
                        <input
                          type="time"
                          value={newTask.alarmTime}
                          onChange={(e) => setNewTask({ ...newTask, alarmTime: e.target.value })}
                          className="px-3 py-1 border border-pink-200 rounded-lg focus:border-pink-400 outline-none text-sm"
                        />
                      )}
                    </div>
                    
                    <div className="flex space-x-2">
                      <button
                        onClick={() => addTask(segment.id)}
                        className="flex-1 bg-gradient-to-r from-pink-500 to-purple-500 text-white py-2 rounded-xl hover:shadow-lg transition-all duration-200"
                      >
                        Add Task
                      </button>
                      <button
                        onClick={() => setShowAddTask(null)}
                        className="px-4 py-2 text-gray-600 hover:text-gray-800 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors duration-200"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {segment.tasks.length === 0 && showAddTask !== segment.id && (
                <div className="text-center py-8 text-gray-500">
                  <Target className="h-8 w-8 mx-auto mb-2 opacity-50" />
                  <p>No tasks planned</p>
                  <button
                    onClick={() => setShowAddTask(segment.id)}
                    className="text-pink-500 hover:text-pink-600 text-sm mt-2"
                  >
                    Add your first task
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DailyTracker;