import React, { useState } from 'react';
import {
  Heart, Brain, Moon, Sun, Activity, Battery,
  Clock, Users, BookOpen, Play, Pause,
  Volume2, SkipForward, RotateCcw, TrendingUp,
  Calendar, Target, Award, Coffee
} from 'lucide-react';

const Wellness = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [meditationActive, setMeditationActive] = useState(false);
  const [meditationTime, setMeditationTime] = useState(0);

  const wellnessData = {
    current: {
      stress: 3,
      sleep: 7,
      energy: 8,
      focus: 7,
      motivation: 9
    },
    trends: {
      stress: 'decreasing',
      sleep: 'improving',
      energy: 'stable',
      focus: 'improving',
      motivation: 'high'
    },
    goals: [
      { id: 1, name: 'Sleep 8 hours', target: 30, current: 25, unit: 'days' },
      { id: 2, name: 'Daily meditation', target: 30, current: 18, unit: 'days' },
      { id: 3, name: 'Physical activity', target: 20, current: 15, unit: 'days' }
    ]
  };

  const resources = [
    {
      id: 1,
      title: 'Stress Management Guide',
      type: 'article',
      duration: '10 min',
      category: 'stress'
    },
    {
      id: 2,
      title: 'Sleep Improvement Techniques',
      type: 'audio',
      duration: '15 min',
      category: 'sleep'
    },
    {
      id: 3,
      title: 'Focus & Concentration',
      type: 'video',
      duration: '20 min',
      category: 'focus'
    }
  ];

  const startMeditation = () => {
    setMeditationActive(true);
    const interval = setInterval(() => {
      setMeditationTime(prev => {
        if (prev >= 300) { // 5 minutes
          clearInterval(interval);
          setMeditationActive(false);
          return 0;
        }
        return prev + 1;
      });
    }, 1000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Wellness Hub</h1>
            <p className="text-gray-600 mt-1">Take care of your mental health and well-being</p>
          </div>
          <div className="flex items-center space-x-3">
            <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              <Calendar className="h-4 w-4" />
              <span>Schedule</span>
            </button>
          </div>
        </div>
      </div>

      {/* Wellness Overview */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {Object.entries(wellnessData.current).map(([metric, value]) => (
          <div key={metric} className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 text-center">
            <div className="text-2xl font-bold text-alx-red">{value}/10</div>
            <div className="text-sm text-gray-600 capitalize mt-1">{metric}</div>
            <div className={`text-xs mt-1 ${
              wellnessData.trends[metric] === 'improving' ? 'text-green-600' :
              wellnessData.trends[metric] === 'decreasing' ? 'text-red-600' :
              'text-gray-600'
            }`}>
              {wellnessData.trends[metric]}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          {/* Quick Actions */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <h3 className="font-semibold text-gray-900 mb-4">Quick Wellness</h3>
            <div className="space-y-2">
              {[
                { name: '5-Minute Meditation', icon: Brain, action: startMeditation },
                { name: 'Breathing Exercise', icon: Activity, action: () => {} },
                { name: 'Quick Stretch', icon: Target, action: () => {} },
                { name: 'Mindfulness Break', icon: Coffee, action: () => {} }
              ].map((action, index) => {
                const Icon = action.icon;
                return (
                  <button
                    key={index}
                    onClick={action.action}
                    className="w-full flex items-center space-x-3 p-3 text-left border border-gray-200 rounded-lg hover:border-alx-red hover:bg-red-50 transition-colors"
                  >
                    <Icon className="h-4 w-4 text-gray-600" />
                    <span>{action.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Goals Progress */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mt-6">
            <h3 className="font-semibold text-gray-900 mb-4">Wellness Goals</h3>
            <div className="space-y-4">
              {wellnessData.goals.map((goal) => (
                <div key={goal.id}>
                  <div className="flex justify-between text-sm text-gray-700 mb-2">
                    <span>{goal.name}</span>
                    <span>{goal.current}/{goal.target} {goal.unit}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-green-500 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${(goal.current / goal.target) * 100}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-2">
          {/* Meditation Timer */}
          <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg p-8 text-white mb-6">
            <div className="text-center">
              <h3 className="text-2xl font-bold mb-4">Mindfulness Meditation</h3>
              <div className="text-6xl font-bold mb-6">
                {Math.floor(meditationTime / 60)}:{(meditationTime % 60).toString().padStart(2, '0')}
              </div>
              <div className="flex justify-center space-x-4">
                {!meditationActive ? (
                  <button
                    onClick={startMeditation}
                    className="flex items-center space-x-2 px-8 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                  >
                    <Play className="h-5 w-5" />
                    <span>Start Meditation</span>
                  </button>
                ) : (
                  <button
                    onClick={() => setMeditationActive(false)}
                    className="flex items-center space-x-2 px-8 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                  >
                    <Pause className="h-5 w-5" />
                    <span>Pause</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Wellness Resources */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Wellness Resources</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {resources.map((resource) => (
                <div key={resource.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-medium text-gray-900">{resource.title}</h4>
                    <span className="text-sm text-gray-500">{resource.duration}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 capitalize">{resource.type}</span>
                    <button className="flex items-center space-x-1 px-3 py-1 bg-alx-red text-white rounded text-sm hover:bg-red-700 transition-colors">
                      <Play className="h-3 w-3" />
                      <span>Start</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Daily Tips */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mt-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Today's Wellness Tip</h3>
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-start space-x-3">
                <Lightbulb className="h-5 w-5 text-blue-600 mt-0.5" />
                <div>
                  <h4 className="font-medium text-blue-900">Practice Gratitude</h4>
                  <p className="text-blue-700 mt-1">
                    Take 5 minutes today to write down three things you're grateful for. 
                    This simple practice can significantly improve your mental well-being.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Wellness;