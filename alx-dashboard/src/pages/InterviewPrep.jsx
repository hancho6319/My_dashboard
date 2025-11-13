import React, { useState } from 'react';
import {
  Video, Mic, Clock, Users, Target, Star,
  Play, Pause, SkipForward, RotateCcw, Download,
  ThumbsUp, ThumbsDown, Share, Bookmark, Timer,
  MessageCircle, Award, TrendingUp, Brain, Code2
} from 'lucide-react';

const InterviewPrep = () => {
  const [activeCategory, setActiveCategory] = useState('technical');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [recording, setRecording] = useState(false);
  const [timer, setTimer] = useState(0);
  const [interviewSession, setInterviewSession] = useState(null);

  const categories = [
    { id: 'technical', name: 'Technical', count: 45, icon: Code2 },
    { id: 'behavioral', name: 'Behavioral', count: 30, icon: Users },
    { id: 'system-design', name: 'System Design', count: 20, icon: Brain },
    { id: 'algorithms', name: 'Algorithms', count: 35, icon: TrendingUp }
  ];

  const technicalQuestions = [
    {
      id: 1,
      question: "Explain the difference between let, const, and var in JavaScript.",
      difficulty: 'medium',
      category: 'javascript',
      timeLimit: 180,
      sampleAnswer: "var is function-scoped and can be redeclared, let is block-scoped and can be reassigned, const is block-scoped and cannot be reassigned.",
      tips: ['Focus on scope and reassignment', 'Mention hoisting for var', 'Give practical examples']
    },
    {
      id: 2,
      question: "What is the time complexity of binary search and why?",
      difficulty: 'easy',
      category: 'algorithms',
      timeLimit: 120,
      sampleAnswer: "O(log n) because we divide the search space in half with each iteration.",
      tips: ['Explain the divide and conquer approach', 'Mention best/worst/average cases']
    },
    {
      id: 3,
      question: "How does React's virtual DOM improve performance?",
      difficulty: 'medium',
      category: 'react',
      timeLimit: 150,
      sampleAnswer: "Virtual DOM allows React to batch updates and minimize direct DOM manipulation through diffing algorithm.",
      tips: ['Compare with direct DOM manipulation', 'Explain reconciliation process']
    }
  ];

  const startPracticeSession = (category) => {
    setInterviewSession({
      category,
      startTime: new Date(),
      questions: technicalQuestions,
      currentQuestion: 0,
      responses: []
    });
    setCurrentQuestion(0);
    setTimer(technicalQuestions[0].timeLimit);
  };

  const recordResponse = () => {
    setRecording(true);
    // Simulate recording
    const interval = setInterval(() => {
      setTimer(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          setRecording(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Interview Preparation</h1>
            <p className="text-gray-600 mt-1">Practice technical and behavioral interview questions</p>
          </div>
          <div className="flex items-center space-x-3">
            <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              <Download className="h-4 w-4" />
              <span>Study Guide</span>
            </button>
            <button className="flex items-center space-x-2 px-4 py-2 bg-alx-red text-white rounded-lg hover:bg-red-700 transition-colors">
              <Video className="h-4 w-4" />
              <span>Mock Interview</span>
            </button>
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Questions Practiced', value: '156', icon: Target },
          { label: 'Average Rating', value: '4.2/5', icon: Star },
          { label: 'Mock Interviews', value: '12', icon: Users },
          { label: 'Success Rate', value: '85%', icon: TrendingUp }
        ].map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                </div>
                <div className="p-3 bg-blue-100 rounded-full">
                  <Icon className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Categories */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <h3 className="font-semibold text-gray-900 mb-4">Question Categories</h3>
            <div className="space-y-2">
              {categories.map((category) => {
                const Icon = category.icon;
                return (
                  <button
                    key={category.id}
                    onClick={() => setActiveCategory(category.id)}
                    className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors ${
                      activeCategory === category.id
                        ? 'bg-alx-red text-white'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <Icon className="h-4 w-4" />
                      <span>{category.name}</span>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      activeCategory === category.id
                        ? 'bg-white text-alx-red'
                        : 'bg-gray-200 text-gray-700'
                    }`}>
                      {category.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quick Tips */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mt-6">
            <h3 className="font-semibold text-gray-900 mb-4">Interview Tips</h3>
            <div className="space-y-3 text-sm">
              <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                <div className="font-medium text-green-800">Think Aloud</div>
                <div className="text-green-700 mt-1">Explain your thought process during technical questions</div>
              </div>
              <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="font-medium text-blue-800">Ask Questions</div>
                <div className="text-blue-700 mt-1">Clarify requirements before solving problems</div>
              </div>
              <div className="p-3 bg-purple-50 border border-purple-200 rounded-lg">
                <div className="font-medium text-purple-800">Practice Coding</div>
                <div className="text-purple-700 mt-1">Use a whiteboard or online editor during practice</div>
              </div>
            </div>
          </div>
        </div>

        {/* Practice Area */}
        <div className="lg:col-span-2">
          {interviewSession ? (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              {/* Question Header */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    Question {currentQuestion + 1} of {interviewSession.questions.length}
                  </h3>
                  <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600">
                    <span className={`px-2 py-1 rounded-full ${
                      interviewSession.questions[currentQuestion].difficulty === 'easy' ? 'bg-green-100 text-green-700' :
                      interviewSession.questions[currentQuestion].difficulty === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {interviewSession.questions[currentQuestion].difficulty}
                    </span>
                    <span className="flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>{timer}s remaining</span>
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => setInterviewSession(null)}
                  className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  End Session
                </button>
              </div>

              {/* Question */}
              <div className="mb-6">
                <h4 className="text-xl font-medium text-gray-900 mb-4">
                  {interviewSession.questions[currentQuestion].question}
                </h4>
                
                {/* Recording Controls */}
                <div className="flex items-center justify-center space-x-4 mb-6">
                  {!recording ? (
                    <button
                      onClick={recordResponse}
                      className="flex items-center space-x-2 px-6 py-3 bg-alx-red text-white rounded-lg hover:bg-red-700 transition-colors"
                    >
                      <Mic className="h-5 w-5" />
                      <span>Start Recording</span>
                    </button>
                  ) : (
                    <div className="flex items-center space-x-3">
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                        <span className="text-red-600 font-medium">Recording...</span>
                      </div>
                      <button
                        onClick={() => setRecording(false)}
                        className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        Stop
                      </button>
                    </div>
                  )}
                </div>

                {/* Tips */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h5 className="font-medium text-blue-900 mb-2">Tips for this question:</h5>
                  <ul className="text-sm text-blue-700 list-disc list-inside space-y-1">
                    {interviewSession.questions[currentQuestion].tips.map((tip, index) => (
                      <li key={index}>{tip}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Navigation */}
              <div className="flex justify-between pt-4 border-t border-gray-200">
                <button
                  onClick={() => setCurrentQuestion(prev => Math.max(0, prev - 1))}
                  disabled={currentQuestion === 0}
                  className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 transition-colors"
                >
                  <SkipForward className="h-4 w-4 transform rotate-180" />
                  <span>Previous</span>
                </button>
                
                <div className="flex items-center space-x-2">
                  <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                    <Bookmark className="h-4 w-4" />
                    <span>Save</span>
                  </button>
                  
                  {currentQuestion < interviewSession.questions.length - 1 ? (
                    <button
                      onClick={() => setCurrentQuestion(prev => prev + 1)}
                      className="flex items-center space-x-2 px-4 py-2 bg-alx-red text-white rounded-lg hover:bg-red-700 transition-colors"
                    >
                      <span>Next Question</span>
                      <SkipForward className="h-4 w-4" />
                    </button>
                  ) : (
                    <button className="flex items-center space-x-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors">
                      <Award className="h-4 w-4" />
                      <span>Complete Session</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="text-center py-8">
                <Target className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Start Practice Session</h3>
                <p className="text-gray-600 mb-6">Choose a category to begin practicing interview questions</p>
                
                <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
                  {categories.slice(0, 4).map((category) => {
                    const Icon = category.icon;
                    return (
                      <button
                        key={category.id}
                        onClick={() => startPracticeSession(category.id)}
                        className="flex flex-col items-center p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-alx-red hover:bg-red-50 transition-colors"
                      >
                        <Icon className="h-8 w-8 text-gray-400 mb-2" />
                        <span className="font-medium text-gray-700">{category.name}</span>
                        <span className="text-sm text-gray-500">{category.count} questions</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Additional Resources */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Additional Resources</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              title: 'Mock Interview Platform',
              description: 'Practice with AI-powered mock interviews',
              icon: Video,
              action: 'Start Mock Interview'
            },
            {
              title: 'Company-specific Questions',
              description: 'Practice questions from top tech companies',
              icon: Users,
              action: 'Browse Questions'
            },
            {
              title: 'Interview Success Stories',
              description: 'Learn from ALX graduates who landed great jobs',
              icon: Award,
              action: 'Read Stories'
            }
          ].map((resource, index) => {
            const Icon = resource.icon;
            return (
              <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <Icon className="h-5 w-5 text-blue-600" />
                  </div>
                  <h4 className="font-semibold text-gray-900">{resource.title}</h4>
                </div>
                <p className="text-sm text-gray-600 mb-3">{resource.description}</p>
                <button className="w-full px-4 py-2 bg-alx-red text-white rounded-lg hover:bg-red-700 transition-colors text-sm">
                  {resource.action}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default InterviewPrep;