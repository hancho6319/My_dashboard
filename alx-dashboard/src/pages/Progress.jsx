import React, { useState, useEffect, useRef } from 'react';
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  ScatterChart, Scatter, ZAxis
} from 'recharts';
import {
  TrendingUp, Award, Clock, BookOpen, CheckCircle, Target,
  Calendar, Star, Zap, Code2, Database, Globe, Smartphone,
  BarChart3, Trophy, Users, Rocket, Brain, Shield, Download,
  Bell, Settings, Filter, Search, Eye, EyeOff, Share2, RefreshCw,
  MessageCircle, ThumbsUp, TrendingDown, AlertTriangle, Crown,
  Video, Mic, Headphones, GamepadIcon, Sparkles,
  GitBranch, GitPullRequest, GitCommit, GitMerge, Coffee,
  Dumbbell, BrainCircuit, Lightbulb,
  ThumbsUpIcon, MessageSquare, UserPlus, BellRing
} from 'lucide-react';

const Progress = () => {
  const [timeRange, setTimeRange] = useState('all');
  const [activeView, setActiveView] = useState('overview');
  const [selectedCohort, setSelectedCohort] = useState('all');
  const [showPredictions, setShowPredictions] = useState(true);
  const [notifications, setNotifications] = useState([]);
  const [studyGoals, setStudyGoals] = useState([]);
  const [performancePredictions, setPerformancePredictions] = useState({});
  const [exportData, setExportData] = useState(null);
  const [codeActivity, setCodeActivity] = useState([]);
  const [aiCoach, setAiCoach] = useState({});
  const [leaderboard, setLeaderboard] = useState([]);
  const [socialActivity, setSocialActivity] = useState([]);
  const [codeQuality, setCodeQuality] = useState({});
  const [learningPath, setLearningPath] = useState([]);
  const [focusMode, setFocusMode] = useState(false);
  const [pomodoroTimer, setPomodoroTimer] = useState(0);
  const [isPomodoroActive, setIsPomodoroActive] = useState(false);
  const chartRef = useRef(null);

  // Real-time Code Activity Simulation
  useEffect(() => {
    const activityInterval = setInterval(() => {
      const activities = [
        'coding simple_shell',
        'debugging binary_trees',
        'writing tests for malloc',
        'refactoring linked_lists',
        'optimizing algorithms',
        'reviewing peer code',
        'studying system design'
      ];
      const randomActivity = activities[Math.floor(Math.random() * activities.length)];
      
      setCodeActivity(prev => [{
        id: Date.now(),
        activity: randomActivity,
        timestamp: new Date(),
        duration: Math.floor(Math.random() * 120) + 10,
        intensity: Math.random() > 0.5 ? 'high' : 'medium'
      }, ...prev.slice(0, 9)]); // Keep last 10 activities
    }, 10000); // Update every 10 seconds

    return () => clearInterval(activityInterval);
  }, []);

  // AI Coach Simulation
  useEffect(() => {
    const coachMessages = [
      {
        type: 'motivation',
        message: 'Great job on the binary trees project! Your recursion skills are improving rapidly.',
        action: 'Try implementing AVL trees next for an extra challenge!',
        urgency: 'low'
      },
      {
        type: 'warning',
        message: 'Your code complexity is increasing in recent C projects.',
        action: 'Consider breaking down functions into smaller, more manageable pieces.',
        urgency: 'medium'
      },
      {
        type: 'suggestion',
        message: 'I notice you work best in the morning hours.',
        action: 'Schedule your most challenging tasks between 8-11 AM for maximum productivity.',
        urgency: 'low'
      }
    ];
    
    setAiCoach({
      active: true,
      lastActive: new Date(),
      messages: coachMessages,
      mood: 'positive',
      tips: ['Practice dynamic programming daily', 'Review memory management concepts', 'Join algorithm study group']
    });
  }, []);

  // Leaderboard Data
  useEffect(() => {
    const mockLeaderboard = [
      { rank: 1, name: 'You 👑', progress: 72.7, projects: 24, streak: 15, avatar: '👨‍💻' },
      { rank: 2, name: 'Alice Chen', progress: 68.2, projects: 22, streak: 12, avatar: '👩‍💻' },
      { rank: 3, name: 'Bob Smith', progress: 65.8, projects: 21, streak: 8, avatar: '👨‍💻' },
      { rank: 4, name: 'Carol Davis', progress: 63.4, projects: 20, streak: 15, avatar: '👩‍💻' },
      { rank: 5, name: 'David Wilson', progress: 61.9, projects: 19, streak: 6, avatar: '👨‍💻' }
    ];
    setLeaderboard(mockLeaderboard);
  }, []);

  // Social Learning Features
  useEffect(() => {
    const socialData = [
      {
        type: 'peer_review',
        user: 'Alice Chen',
        action: 'reviewed your Simple Shell code',
        project: '0x16. Simple Shell',
        timestamp: new Date(Date.now() - 1000 * 60 * 30),
        likes: 3,
        comments: 2
      },
      {
        type: 'achievement',
        user: 'Bob Smith',
        action: 'earned the C Memory Master badge',
        project: '0x0B. malloc, free',
        timestamp: new Date(Date.now() - 1000 * 60 * 120),
        likes: 8,
        comments: 1
      },
      {
        type: 'question',
        user: 'You',
        action: 'asked about binary tree traversal',
        project: '0x1D. Binary trees',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
        likes: 5,
        comments: 3
      }
    ];
    setSocialActivity(socialData);
  }, []);

  // Code Quality Metrics
  useEffect(() => {
    setCodeQuality({
      overall: 87,
      metrics: {
        efficiency: 85,
        readability: 90,
        maintainability: 82,
        documentation: 88,
        testing: 79
      },
      trends: {
        efficiency: '+5%',
        readability: '+2%',
        maintainability: '+8%',
        documentation: '+3%',
        testing: '+12%'
      },
      issues: [
        { type: 'memory_leak', count: 2, severity: 'medium' },
        { type: 'code_smell', count: 5, severity: 'low' },
        { type: 'complexity', count: 3, severity: 'high' }
      ]
    });
  }, []);

  // Learning Path Optimization
  useEffect(() => {
    setLearningPath([
      {
        id: 1,
        skill: 'Advanced C Memory Management',
        priority: 'high',
        estimatedHours: 8,
        dependencies: ['0x0B. malloc, free', '0x0C. More malloc, free'],
        resources: ['Valgrind tutorial', 'Memory debugging guide'],
        status: 'in_progress'
      },
      {
        id: 2,
        skill: 'System Design Patterns',
        priority: 'medium',
        estimatedHours: 12,
        dependencies: ['0x09. Web infrastructure design'],
        resources: ['System design primer', 'Design patterns book'],
        status: 'pending'
      },
      {
        id: 3,
        skill: 'React Performance Optimization',
        priority: 'high',
        estimatedHours: 6,
        dependencies: ['0x01. React Intro', '0x02. React Props'],
        resources: ['React optimization guide', 'Performance profiling'],
        status: 'completed'
      }
    ]);
  }, []);

  // Pomodoro Timer
  useEffect(() => {
    let timer;
    if (isPomodoroActive && pomodoroTimer > 0) {
      timer = setInterval(() => {
        setPomodoroTimer(prev => prev - 1);
      }, 1000);
    } else if (pomodoroTimer === 0 && isPomodoroActive) {
      setIsPomodoroActive(false);
      // Add notification for break time
      setNotifications(prev => [{
        id: Date.now(),
        type: 'break',
        title: 'Pomodoro Complete!',
        message: 'Time for a 5-minute break. Stay hydrated!',
        timestamp: new Date(),
        read: false
      }, ...prev]);
    }
    return () => clearInterval(timer);
  }, [isPomodoroActive, pomodoroTimer]);

  const startPomodoro = (minutes = 25) => {
    setPomodoroTimer(minutes * 60);
    setIsPomodoroActive(true);
    setFocusMode(true);
  };

  // Enhanced study goals with AI suggestions
  const [newGoal, setNewGoal] = useState('');
  const addStudyGoal = () => {
    if (newGoal.trim()) {
      setStudyGoals(prev => [...prev, {
        id: Date.now(),
        text: newGoal,
        completed: false,
        createdAt: new Date().toISOString(),
        targetDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        priority: 'medium',
        estimatedHours: 2,
        category: 'coding'
      }]);
      setNewGoal('');
    }
  };

  // AI-powered goal suggestions
  const aiGoalSuggestions = [
    'Practice dynamic programming problems for 1 hour',
    'Review memory management concepts',
    'Complete 2 LeetCode medium problems',
    'Study system design patterns',
    'Refactor old C projects for better style'
  ];

  // Enhanced export functionality
  const exportComprehensiveReport = () => {
    const report = {
      generatedAt: new Date().toISOString(),
      student: {
        name: 'Haruna Auwalu',
        specialization: 'Frontend',
        cohort: 'ALX Africa 2024'
      },
      progress: {
        overall: progressData.overall,
        monthly: progressData.monthlyProgress,
        skills: progressData.skillProgress,
        predictions: performancePredictions
      },
      analytics: {
        codeQuality,
        learningPath,
        socialActivity,
        aiInsights: progressData.aiInsights
      },
      goals: {
        current: studyGoals,
        completed: studyGoals.filter(g => g.completed)
      }
    };
    
    // Create and download JSON file
    const dataStr = JSON.stringify(report, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `alx-comprehensive-report-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Focus mode toggle
  const toggleFocusMode = () => {
    setFocusMode(!focusMode);
    if (!focusMode) {
      setNotifications(prev => [{
        id: Date.now(),
        type: 'focus',
        title: 'Focus Mode Activated',
        message: 'Notifications muted. Deep work time!',
        timestamp: new Date(),
        read: false
      }, ...prev]);
    }
  };

  // Mock data
  const progressData = {
    overall: {
      completion: 72.7,
      projectsCompleted: 24,
      totalProjects: 48,
      currentStreak: 15,
      totalHours: 284,
      averageScore: 89.2,
      specialization: 'Frontend',
      rank: 'Top 15%',
      motivationLevel: 85,
      learningVelocity: 12.3,
      focusHours: 156,
      collaborationScore: 78
    },
    monthlyProgress: [
      { month: 'Jan', progress: 15, projects: 4 },
      { month: 'Feb', progress: 32, projects: 8 },
      { month: 'Mar', progress: 48, projects: 12 },
      { month: 'Apr', progress: 65, projects: 18 },
      { month: 'May', progress: 72.7, projects: 24 }
    ],
    skillProgress: [
      { skill: 'C Programming', level: 85, trend: '+5%' },
      { skill: 'Data Structures', level: 78, trend: '+8%' },
      { skill: 'Algorithms', level: 72, trend: '+12%' },
      { skill: 'System Design', level: 68, trend: '+15%' },
      { skill: 'Frontend', level: 82, trend: '+10%' },
      { skill: 'Backend', level: 75, trend: '+7%' }
    ],
    aiInsights: {
      strengths: ['Problem Solving', 'Code Quality', 'Learning Speed'],
      improvements: ['Documentation', 'Testing Coverage', 'System Architecture'],
      predictions: {
        completionDate: '2024-12-15',
        estimatedScore: 92,
        specializationFit: 'Excellent'
      }
    }
  };

  return (
    <div className={`space-y-6 ${focusMode ? 'bg-gray-900 text-white' : ''}`}>
      {/* Enhanced Header with Focus Mode */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className={`text-2xl font-bold ${focusMode ? 'text-white' : 'text-gray-900'}`}>
            Progress Analytics {focusMode && '🎯'}
          </h1>
          <p className={focusMode ? 'text-gray-300' : 'text-gray-600'}>
            {focusMode ? 'Deep Work Mode Activated • Stay Focused!' : 'Track your ALX journey with AI-powered insights'}
          </p>
        </div>
        
        <div className="flex items-center space-x-3">
          {/* Focus Mode Toggle */}
          <button
            onClick={toggleFocusMode}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
              focusMode 
                ? 'bg-yellow-500 text-white hover:bg-yellow-600' 
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            <Target className="h-4 w-4" />
            <span>{focusMode ? 'Exit Focus' : 'Focus Mode'}</span>
          </button>

          {/* Pomodoro Timer */}
          {focusMode && (
            <div className="flex items-center space-x-2 bg-blue-500 text-white px-3 py-2 rounded-lg">
              <Clock className="h-4 w-4" />
              <span>
                {Math.floor(pomodoroTimer / 60)}:{(pomodoroTimer % 60).toString().padStart(2, '0')}
              </span>
              {!isPomodoroActive && (
                <button 
                  onClick={() => startPomodoro(25)}
                  className="text-xs bg-white text-blue-500 px-2 py-1 rounded hover:bg-gray-100"
                >
                  Start
                </button>
              )}
            </div>
          )}

          <button
            onClick={exportComprehensiveReport}
            className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <Download className="h-4 w-4" />
            <span>Export Report</span>
          </button>
        </div>
      </div>

      {/* Real-time Code Activity Monitor */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 flex items-center">
            <Code2 className="h-5 w-5 mr-2 text-green-500" />
            Live Code Activity
          </h3>
          <div className="flex items-center space-x-2 text-sm text-gray-500">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span>Active Now</span>
          </div>
        </div>
        <div className="p-4">
          <div className="flex space-x-4 overflow-x-auto pb-2">
            {codeActivity.slice(0, 5).map((activity) => (
              <div key={activity.id} className="flex-shrink-0 w-48 p-3 border border-gray-200 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <div className={`w-2 h-2 rounded-full ${
                    activity.intensity === 'high' ? 'bg-red-500' : 'bg-yellow-500'
                  }`}></div>
                  <span className="text-sm font-medium text-gray-700">{activity.activity}</span>
                </div>
                <div className="text-xs text-gray-500">
                  {activity.duration} min • {activity.timestamp.toLocaleTimeString()}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* AI Study Coach */}
      <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg p-6 text-white">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold flex items-center">
            <BrainCircuit className="h-5 w-5 mr-2" />
            AI Study Coach
          </h3>
          <div className="flex items-center space-x-2 text-sm">
            <Sparkles className="h-4 w-4" />
            <span>Always Learning</span>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {aiCoach.messages?.map((message, index) => (
            <div key={index} className="bg-white bg-opacity-20 rounded-lg p-4">
              <div className="flex items-start space-x-2">
                {message.type === 'motivation' && <ThumbsUp className="h-4 w-4 mt-1 text-green-300" />}
                {message.type === 'warning' && <AlertTriangle className="h-4 w-4 mt-1 text-yellow-300" />}
                {message.type === 'suggestion' && <Lightbulb className="h-4 w-4 mt-1 text-blue-300" />}
                <div>
                  <p className="text-sm font-medium">{message.message}</p>
                  <p className="text-xs opacity-80 mt-1">{message.action}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Tips */}
        <div className="mt-4 flex flex-wrap gap-2">
          {aiCoach.tips?.map((tip, index) => (
            <span key={index} className="text-xs bg-white bg-opacity-20 px-3 py-1 rounded-full">
              💡 {tip}
            </span>
          ))}
        </div>
      </div>

      {/* Enhanced Stats Grid with Social Features */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Main Progress Card with Social Rank */}
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm font-medium text-gray-600">Overall Progress</p>
              <p className="text-3xl font-bold text-gray-900">{progressData.overall.completion}%</p>
            </div>
            <div className="text-right">
              <div className="flex items-center space-x-1 text-alx-red">
                <Crown className="h-4 w-4" />
                <span className="font-bold">#{progressData.overall.rank}</span>
              </div>
              <p className="text-xs text-gray-500">in cohort</p>
            </div>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
            <div 
              className="bg-gradient-to-r from-alx-red to-red-600 h-3 rounded-full transition-all duration-1000"
              style={{ width: `${progressData.overall.completion}%` }}
            ></div>
          </div>
          <div className="flex justify-between text-sm text-gray-500">
            <span>{progressData.overall.projectsCompleted} projects</span>
            <span>{progressData.overall.focusHours}h focus time</span>
          </div>
        </div>

        {/* Collaboration Score */}
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Collaboration</p>
              <p className="text-2xl font-bold text-gray-900">{progressData.overall.collaborationScore}%</p>
              <p className="text-sm text-gray-500 mt-1">Peer engagement</p>
            </div>
            <div className="p-3 bg-green-100 rounded-full">
              <Users className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>

        {/* Code Quality Score */}
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Code Quality</p>
              <p className="text-2xl font-bold text-gray-900">{codeQuality.overall}%</p>
              <p className="text-sm text-gray-500 mt-1">Best practices</p>
            </div>
            <div className="p-3 bg-blue-100 rounded-full">
              <Star className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        {/* Learning Velocity */}
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Learning Speed</p>
              <p className="text-2xl font-bold text-gray-900">{progressData.overall.learningVelocity}</p>
              <p className="text-sm text-gray-500 mt-1">Projects/week</p>
            </div>
            <div className="p-3 bg-purple-100 rounded-full">
              <Zap className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Leaderboard & Social Learning */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Leaderboard */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 flex items-center">
              <Trophy className="h-5 w-5 mr-2 text-yellow-500" />
              Cohort Leaderboard
            </h3>
            <span className="text-sm text-gray-500">This Week</span>
          </div>
          <div className="p-4">
            <div className="space-y-3">
              {leaderboard.map((user) => (
                <div 
                  key={user.rank} 
                  className={`flex items-center space-x-3 p-3 rounded-lg ${
                    user.rank === 1 
                      ? 'bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200' 
                      : 'border border-gray-200'
                  }`}
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                    user.rank === 1 ? 'bg-yellow-500 text-white' : 'bg-gray-200 text-gray-700'
                  }`}>
                    {user.rank}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <span className="text-lg">{user.avatar}</span>
                      <span className={`font-medium ${
                        user.rank === 1 ? 'text-yellow-700' : 'text-gray-700'
                      }`}>
                        {user.name}
                      </span>
                    </div>
                    <div className="flex items-center space-x-4 text-xs text-gray-500 mt-1">
                      <span>{user.progress}% progress</span>
                      <span>{user.projects} projects</span>
                      <span>🔥 {user.streak} days</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Social Activity Feed */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 flex items-center">
              <Users className="h-5 w-5 mr-2 text-blue-500" />
              Learning Community
            </h3>
            <button className="text-sm text-alx-red hover:text-red-700">
              View All
            </button>
          </div>
          <div className="p-4">
            <div className="space-y-4">
              {socialActivity.map((activity, index) => (
                <div key={index} className="flex items-start space-x-3 p-3 border border-gray-200 rounded-lg hover:border-alx-red transition-colors">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <MessageSquare className="h-4 w-4 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-700">
                      <span className="font-medium">{activity.user}</span> {activity.action}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">{activity.project}</p>
                    <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500">
                      <button className="flex items-center space-x-1 hover:text-alx-red">
                        <ThumbsUp className="h-3 w-3" />
                        <span>{activity.likes}</span>
                      </button>
                      <button className="flex items-center space-x-1 hover:text-alx-red">
                        <MessageCircle className="h-3 w-3" />
                        <span>{activity.comments}</span>
                      </button>
                      <span>{activity.timestamp.toLocaleTimeString()}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Code Quality Analytics */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 flex items-center">
            <BarChart3 className="h-5 w-5 mr-2 text-green-500" />
            Code Quality Metrics
          </h3>
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-500">Overall: {codeQuality.overall}%</span>
            <div className="w-16 bg-gray-200 rounded-full h-2">
              <div 
                className="bg-green-500 h-2 rounded-full"
                style={{ width: `${codeQuality.overall}%` }}
              ></div>
            </div>
          </div>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {Object.entries(codeQuality.metrics || {}).map(([metric, score]) => (
              <div key={metric} className="text-center">
                <div className="relative inline-block">
                  <div className="w-16 h-16 rounded-full border-4 border-gray-200 flex items-center justify-center">
                    <span className="text-lg font-bold text-gray-700">{score}%</span>
                  </div>
                  <div 
                    className="absolute top-0 left-0 w-16 h-16 rounded-full border-4 border-green-500 border-t-transparent border-r-transparent transform -rotate-45"
                    style={{ clipPath: `inset(0 0 0 0)` }}
                  ></div>
                </div>
                <p className="text-sm font-medium text-gray-700 mt-2 capitalize">{metric}</p>
                <p className="text-xs text-green-600">{codeQuality.trends?.[metric]}</p>
              </div>
            ))}
          </div>
          
          {/* Code Issues */}
          <div className="mt-6">
            <h4 className="font-medium text-gray-900 mb-3">Active Issues</h4>
            <div className="flex space-x-4">
              {codeQuality.issues?.map((issue, index) => (
                <div key={index} className={`px-3 py-2 rounded-lg text-sm ${
                  issue.severity === 'high' ? 'bg-red-100 text-red-700' :
                  issue.severity === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-blue-100 text-blue-700'
                }`}>
                  {issue.count} {issue.type.replace('_', ' ')}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Navigation Tabs */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="border-b border-gray-200">
          <nav className="flex -mb-px overflow-x-auto">
            {[
              'overview', 'skills', 'achievements', 'timeline', 'comparison',
              'insights', 'goals', 'resources', 'quality', 'social'
            ].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveView(tab)}
                className={`flex-shrink-0 py-4 px-6 text-sm font-medium border-b-2 transition-colors capitalize ${
                  activeView === tab
                    ? 'border-alx-red text-alx-red'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.replace('_', ' ')}
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6">
          {/* Social Learning Tab */}
          {activeView === 'social' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Study Groups */}
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Recommended Study Groups</h3>
                  <div className="space-y-3">
                    {[
                      { name: 'C Memory Masters', members: 12, focus: 'Memory Management', activity: 'high' },
                      { name: 'Algorithm Avengers', members: 8, focus: 'Data Structures', activity: 'medium' },
                      { name: 'Frontend Fellowship', members: 15, focus: 'React & JavaScript', activity: 'high' }
                    ].map((group, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:border-alx-red transition-colors">
                        <div>
                          <h4 className="font-medium text-gray-900">{group.name}</h4>
                          <p className="text-sm text-gray-500">{group.focus} • {group.members} members</p>
                        </div>
                        <button className="px-3 py-1 text-sm bg-alx-red text-white rounded hover:bg-red-700 transition-colors">
                          Join
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Peer Connections */}
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Connect with Peers</h3>
                  <div className="space-y-3">
                    {[
                      { name: 'Alice Chen', skills: ['C', 'Python', 'Algorithms'], projects: 22 },
                      { name: 'Bob Smith', skills: ['JavaScript', 'React', 'System Design'], projects: 21 },
                      { name: 'Carol Davis', skills: ['C', 'Networking', 'DevOps'], projects: 20 }
                    ].map((peer, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                        <div>
                          <h4 className="font-medium text-gray-900">{peer.name}</h4>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {peer.skills.map((skill, i) => (
                              <span key={i} className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="text-sm text-gray-500">{peer.projects} projects</span>
                          <button className="text-alx-red hover:text-red-700">
                            <UserPlus className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Code Quality Tab */}
          {activeView === 'quality' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Quality Trends */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Quality Trends</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={[
                      { week: 'W1', efficiency: 75, readability: 80, maintainability: 70 },
                      { week: 'W2', efficiency: 78, readability: 82, maintainability: 72 },
                      { week: 'W3', efficiency: 82, readability: 85, maintainability: 75 },
                      { week: 'W4', efficiency: 85, readability: 90, maintainability: 82 },
                      { week: 'W5', efficiency: 87, readability: 92, maintainability: 85 }
                    ]}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="week" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Line type="monotone" dataKey="efficiency" stroke="#E03546" strokeWidth={2} />
                      <Line type="monotone" dataKey="readability" stroke="#3B82F6" strokeWidth={2} />
                      <Line type="monotone" dataKey="maintainability" stroke="#10B981" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                {/* Improvement Suggestions */}
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Improvement Areas</h3>
                  <div className="space-y-4">
                    {[
                      { area: 'Function Length', current: '25 lines', target: '15 lines', priority: 'high' },
                      { area: 'Code Comments', current: '60%', target: '80%', priority: 'medium' },
                      { area: 'Test Coverage', current: '70%', target: '90%', priority: 'high' },
                      { area: 'Code Duplication', current: '8%', target: '3%', priority: 'medium' }
                    ].map((improvement, index) => (
                      <div key={index} className="p-3 border border-gray-200 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-medium text-gray-900">{improvement.area}</span>
                          <span className={`text-xs px-2 py-1 rounded ${
                            improvement.priority === 'high' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
                          }`}>
                            {improvement.priority}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-sm text-gray-600">
                          <span>Current: {improvement.current}</span>
                          <span>Target: {improvement.target}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Enhanced Quick Actions with AI Suggestions */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Smart Actions & AI Suggestions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* AI Goal Suggestions */}
          <div className="col-span-2 bg-gradient-to-br from-purple-50 to-blue-50 rounded-lg p-4">
            <h4 className="font-medium text-gray-900 mb-3 flex items-center">
              <Brain className="h-4 w-4 mr-2 text-purple-500" />
              AI Goal Suggestions
            </h4>
            <div className="space-y-2">
              {aiGoalSuggestions.map((suggestion, index) => (
                <button
                  key={index}
                  onClick={() => setNewGoal(suggestion)}
                  className="w-full text-left p-2 text-sm border border-gray-200 rounded hover:border-alx-red hover:bg-white transition-colors"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Study Actions */}
          {[
            { icon: Headphones, label: 'Audio Lessons', description: 'Learn on the go' },
            { icon: Video, label: 'Video Tutorials', description: 'Visual learning' },
            { icon: GamepadIcon, label: 'Code Games', description: 'Gamified practice' }
          ].map((action, index) => {
            const Icon = action.icon;
            return (
              <button 
                key={index}
                className="flex flex-col items-center p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-alx-red hover:bg-red-50 transition-colors group text-center"
              >
                <Icon className="h-8 w-8 text-gray-400 group-hover:text-alx-red mb-2" />
                <span className="font-medium text-gray-700">{action.label}</span>
                <span className="text-sm text-gray-500 mt-1">{action.description}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Progress;