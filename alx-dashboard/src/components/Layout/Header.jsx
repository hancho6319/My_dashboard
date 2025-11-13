import React, { useState } from 'react';
import { useDashboard } from '../../context/DashboardContext';
import { Bell, Search, LogOut, Menu, X, User, Settings } from 'lucide-react';

const Header = ({ onMenuClick }) => {
  const { dispatch, state } = useDashboard();
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showUserMenu, setShowUserMenu] = useState(false);

  // Get user from localStorage or use default
  const user = JSON.parse(localStorage.getItem('alx-user')) || {
    name: 'Haruna Auwalu',
    cohort: 'ALX SE 2024',
    avatar: null
  };

  const handleLogout = () => {
    localStorage.removeItem('alx-user');
    localStorage.removeItem('alx-progress');
    dispatch({ type: 'LOGOUT' });
    setShowUserMenu(false);
  };

  const handleSearch = (e) => {
    if (e.key === 'Enter' && searchQuery.trim()) {
      // Handle search functionality here
      console.log('Searching for:', searchQuery);
      // You can dispatch a search action or navigate to search results
    }
  };

  const toggleSearch = () => {
    setIsSearchExpanded(!isSearchExpanded);
    if (isSearchExpanded) {
      setSearchQuery('');
    }
  };

  return (
    <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700 transition-colors">
      <div className="flex items-center justify-between px-4 py-3 lg:px-6 lg:py-4">
        {/* Left Section - Menu Button & Title */}
        <div className="flex items-center space-x-4">
          {/* Mobile Menu Button */}
          <button
            onClick={onMenuClick}
            className="lg:hidden p-2 rounded-md text-gray-600 dark:text-gray-400 hover:text-alx-red hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            aria-label="Toggle menu"
          >
            <Menu className="h-5 w-5" />
          </button>

          {/* Page Title - Hidden on mobile when search is expanded */}
          {!isSearchExpanded && (
            <div className="lg:hidden">
              <h1 className="text-lg font-semibold text-gray-900 dark:text-white">
                ALX Dashboard
              </h1>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {user.cohort}
              </p>
            </div>
          )}
        </div>

        {/* Center Section - Search Bar */}
        <div className={`${isSearchExpanded ? 'flex-1' : 'hidden'} lg:block lg:flex-1 max-w-2xl mx-4`}>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4 lg:h-5 lg:w-5" />
            <input
              type="text"
              placeholder="Search projects, concepts, or resources..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={handleSearch}
              className="w-full pl-10 pr-4 py-2 lg:py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-alx-red focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 text-sm lg:text-base"
            />
            {isSearchExpanded && (
              <button
                onClick={toggleSearch}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Right Section - Actions & User Menu */}
        <div className="flex items-center space-x-2 lg:space-x-4">
          {/* Search Toggle Button - Mobile */}
          <button
            onClick={toggleSearch}
            className="lg:hidden p-2 text-gray-600 dark:text-gray-400 hover:text-alx-red hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md transition-colors"
            aria-label="Search"
          >
            {isSearchExpanded ? <X className="h-5 w-5" /> : <Search className="h-5 w-5" />}
          </button>

          {/* Notifications */}
          <button 
            className="relative p-2 text-gray-600 dark:text-gray-400 hover:text-alx-red hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md transition-colors"
            aria-label="Notifications"
          >
            <Bell className="h-5 w-5 lg:h-6 lg:w-6" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-alx-red rounded-full"></span>
          </button>

          {/* User Menu */}
          <div className="relative">
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center space-x-2 p-1 lg:p-2 text-gray-700 dark:text-gray-300 hover:text-alx-red hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
              aria-label="User menu"
            >
              <div className="hidden lg:flex lg:flex-col lg:items-end">
                <span className="text-sm font-medium">{user.name}</span>
                <span className="text-xs text-gray-500 dark:text-gray-400">{user.cohort}</span>
              </div>
              <div className="w-8 h-8 lg:w-10 lg:h-10 bg-gradient-to-br from-alx-red to-red-700 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                {user.avatar ? (
                  <img 
                    src={user.avatar} 
                    alt={user.name}
                    className="w-full h-full rounded-full object-cover"
                  />
                ) : (
                  user.name.split(' ').map(n => n[0]).join('').toUpperCase()
                )}
              </div>
            </button>

            {/* User Dropdown Menu */}
            {showUserMenu && (
              <div className="absolute right-0 top-full mt-2 w-48 lg:w-56 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 py-2 z-50">
                <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-700">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">{user.name}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{user.cohort}</p>
                </div>
                
                <button className="w-full flex items-center space-x-3 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                  <User className="h-4 w-4" />
                  <span>Profile</span>
                </button>
                
                <button className="w-full flex items-center space-x-3 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                  <Settings className="h-4 w-4" />
                  <span>Settings</span>
                </button>
                
                <div className="border-t border-gray-100 dark:border-gray-700 mt-2 pt-2">
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center space-x-3 px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Logout</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Search Bar - Expanded when active */}
      {isSearchExpanded && (
        <div className="lg:hidden px-4 pb-3 border-t border-gray-200 dark:border-gray-700 pt-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input
              type="text"
              placeholder="Search projects, concepts, or resources..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={handleSearch}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-alx-red focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
            />
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;