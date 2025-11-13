import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  FolderOpen, 
  Code2, 
  TrendingUp, 
  BookOpen,
  GraduationCap,
  X,
  Sparkles,
  Brain,
  Terminal
} from 'lucide-react';

const Sidebar = ({ isMobile, onClose }) => {
  const location = useLocation();
  
  const menuItems = [
    { 
      path: '/', 
      icon: LayoutDashboard, 
      label: 'Dashboard',
      description: 'Overview & analytics'
    },
    { 
      path: '/projects', 
      icon: FolderOpen, 
      label: 'Projects',
      description: 'ALX curriculum projects',
      badge: '48'
    },
    { 
      path: '/sandbox', 
      icon: Code2, 
      label: 'Sandbox',
      description: 'Code & experiment',
      featured: true
    },
    { 
      path: '/progress', 
      icon: TrendingUp, 
      label: 'Progress',
      description: 'Track your learning'
    },
    { 
      path: '/research', 
      icon: BookOpen, 
      label: 'Research Hub',
      description: 'Resources & materials'
    },
  ];

  const quickActions = [
    { icon: Terminal, label: 'Quick Run', color: 'text-green-400' },
    { icon: Brain, label: 'AI Assistant', color: 'text-purple-400' },
    { icon: Sparkles, label: 'Today\'s Task', color: 'text-yellow-400' },
  ];

  return (
    <div className={`bg-gray-900 text-white flex flex-col h-full transition-all duration-300 ${
      isMobile ? 'w-80' : 'w-64 lg:w-72'
    }`}>
      {/* Header */}
      <div className="p-4 lg:p-6 border-b border-gray-700 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="relative">
            <GraduationCap className="h-6 w-6 lg:h-8 lg:w-8 text-alx-red" />
            <div className="absolute -top-1 -right-1 w-2 h-2 bg-green-400 rounded-full"></div>
          </div>
          <div>
            <h1 className="text-lg lg:text-xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              ALX SE
            </h1>
            <p className="text-xs text-gray-400 hidden lg:block">AI-Powered Dashboard</p>
          </div>
        </div>
        {isMobile && (
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Quick Actions - Only show on desktop */}
      {!isMobile && (
        <div className="p-4 border-b border-gray-700">
          <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
            Quick Actions
          </h3>
          <div className="space-y-2">
            {quickActions.map((action, index) => (
              <button
                key={index}
                className="w-full flex items-center space-x-3 px-3 py-2 text-sm text-gray-300 hover:text-white hover:bg-gray-800 rounded-lg transition-colors group"
              >
                <action.icon className={`h-4 w-4 ${action.color}`} />
                <span className="flex-1 text-left">{action.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 p-4 overflow-y-auto">
        <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
          Navigation
        </h3>
        <ul className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            
            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  onClick={onClose}
                  className={`group flex items-center space-x-3 px-3 py-3 rounded-lg transition-all duration-200 ${
                    isActive
                      ? 'bg-alx-red text-white shadow-lg shadow-red-500/25'
                      : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                  } ${item.featured ? 'border border-alx-red/30' : ''}`}
                >
                  <div className="relative">
                    <Icon className={`h-4 w-4 lg:h-5 lg:w-5 ${
                      isActive ? 'text-white' : 'text-gray-400 group-hover:text-white'
                    }`} />
                    {item.featured && (
                      <Sparkles className="absolute -top-1 -right-1 h-3 w-3 text-yellow-400" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2">
                      <span className="font-medium text-sm lg:text-base">{item.label}</span>
                      {item.badge && (
                        <span className="bg-gray-700 text-gray-300 text-xs px-1.5 py-0.5 rounded-full">
                          {item.badge}
                        </span>
                      )}
                    </div>
                    {!isMobile && (
                      <p className="text-xs text-gray-500 group-hover:text-gray-400 truncate">
                        {item.description}
                      </p>
                    )}
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Mobile quick actions */}
      {isMobile && (
        <div className="p-4 border-t border-gray-700">
          <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
            Quick Actions
          </h3>
          <div className="grid grid-cols-3 gap-2">
            {quickActions.map((action, index) => (
              <button
                key={index}
                className="flex flex-col items-center space-y-1 p-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg transition-colors"
              >
                <action.icon className={`h-5 w-5 ${action.color}`} />
                <span className="text-xs text-center">{action.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Footer Status - Only show on desktop */}
      {!isMobile && (
        <div className="p-4 border-t border-gray-700">
          <div className="flex items-center justify-between text-xs text-gray-500">
            <span>System Status</span>
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <span>Online</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Sidebar;