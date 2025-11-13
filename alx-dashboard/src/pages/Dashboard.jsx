import React from 'react';
import { Link } from 'react-router-dom';
import { 
  TrendingUp, 
  CheckCircle, 
  Clock, 
  BookOpen,
  Code2,
  Target
} from 'lucide-react';

const Dashboard = () => {
  const stats = [
    {
      title: 'Overall Progress',
      value: '72.7%',
      icon: TrendingUp,
      color: 'text-green-500',
      bgColor: 'bg-green-50'
    },
    {
      title: 'Projects Completed',
      value: '24/48',
      icon: CheckCircle,
      color: 'text-blue-500',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'Current Streak',
      value: '15 days',
      icon: Clock,
      color: 'text-orange-500',
      bgColor: 'bg-orange-50'
    },
    {
      title: 'Research Notes',
      value: '156',
      icon: BookOpen,
      color: 'text-purple-500',
      bgColor: 'bg-purple-50'
    }
  ];

  const recentProjects = [
    { name: '0x16. C - Simple Shell', progress: 85, status: 'In Progress' },
    { name: '0x00. AirBnB Clone', progress: 60, status: 'In Progress' },
    { name: '0x12. JavaScript - Warm up', progress: 100, status: 'Completed' },
    { name: '0x1D. C - Binary trees', progress: 45, status: 'In Progress' }
  ];

  return (
    <div className="space-y-4 lg:space-y-6">
      {/* Welcome Section */}
      <div className="bg-white rounded-lg shadow-sm p-4 lg:p-6">
        <h1 className="text-xl lg:text-2xl font-bold text-gray-900 mb-1 lg:mb-2">
          Welcome back, Haruna! 👋
        </h1>
        <p className="text-gray-600 text-sm lg:text-base">
          Continue your ALX Software Engineering journey. You're doing great!
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-lg shadow-sm p-3 lg:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs lg:text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-lg lg:text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                </div>
                <div className={`p-2 lg:p-3 rounded-full ${stat.bgColor}`}>
                  <Icon className={`h-4 w-4 lg:h-6 lg:w-6 ${stat.color}`} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
        {/* Recent Projects */}
        <div className="bg-white rounded-lg shadow-sm p-4 lg:p-6">
          <div className="flex items-center justify-between mb-3 lg:mb-4">
            <h2 className="text-base lg:text-lg font-semibold text-gray-900">Recent Projects</h2>
            <Link to="/projects" className="text-alx-red hover:text-red-700 text-xs lg:text-sm font-medium">
              View all
            </Link>
          </div>
          <div className="space-y-3">
            {recentProjects.map((project, index) => (
              <div key={index} className="flex items-center justify-between p-2 lg:p-3 border border-gray-200 rounded-lg">
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-gray-900 text-sm lg:text-base truncate">{project.name}</h3>
                  <p className={`text-xs ${
                    project.status === 'Completed' ? 'text-green-600' : 'text-orange-600'
                  }`}>
                    {project.status}
                  </p>
                </div>
                <div className="w-16 lg:w-20 ml-2">
                  <div className="w-full bg-gray-200 rounded-full h-1.5 lg:h-2">
                    <div 
                      className="bg-alx-red h-1.5 lg:h-2 rounded-full transition-all duration-300"
                      style={{ width: `${project.progress}%` }}
                    ></div>
                  </div>
                  <span className="text-xs text-gray-500 block text-right">{project.progress}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow-sm p-4 lg:p-6">
          <h2 className="text-base lg:text-lg font-semibold text-gray-900 mb-3 lg:mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-3 lg:gap-4">
            <Link
              to="/sandbox"
              className="flex flex-col items-center p-3 lg:p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-alx-red hover:bg-red-50 transition-colors group"
            >
              <Code2 className="h-6 w-6 lg:h-8 lg:w-8 text-gray-400 group-hover:text-alx-red mb-1 lg:mb-2" />
              <span className="text-xs lg:text-sm font-medium text-gray-700 text-center">Code Sandbox</span>
            </Link>
            
            <Link
              to="/research"
              className="flex flex-col items-center p-3 lg:p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-alx-red hover:bg-red-50 transition-colors group"
            >
              <BookOpen className="h-6 w-6 lg:h-8 lg:w-8 text-gray-400 group-hover:text-alx-red mb-1 lg:mb-2" />
              <span className="text-xs lg:text-sm font-medium text-gray-700 text-center">Research Hub</span>
            </Link>
            
            <Link
              to="/progress"
              className="flex flex-col items-center p-3 lg:p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-alx-red hover:bg-red-50 transition-colors group"
            >
              <TrendingUp className="h-6 w-6 lg:h-8 lg:w-8 text-gray-400 group-hover:text-alx-red mb-1 lg:mb-2" />
              <span className="text-xs lg:text-sm font-medium text-gray-700 text-center">Progress Track</span>
            </Link>
            
            <Link
              to="/projects"
              className="flex flex-col items-center p-3 lg:p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-alx-red hover:bg-red-50 transition-colors group"
            >
              <Target className="h-6 w-6 lg:h-8 lg:w-8 text-gray-400 group-hover:text-alx-red mb-1 lg:mb-2" />
              <span className="text-xs lg:text-sm font-medium text-gray-700 text-center">All Projects</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;