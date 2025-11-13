import React, { useState } from 'react';
import {
  Search, Filter, Star, Download, ShoppingCart,
  BookOpen, Video, Code2, Users, Clock,
  Bookmark, Share, Eye, TrendingUp, Award
} from 'lucide-react';

const Marketplace = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { id: 'all', name: 'All Resources', count: 156 },
    { id: 'courses', name: 'Video Courses', count: 45 },
    { id: 'books', name: 'E-books', count: 32 },
    { id: 'templates', name: 'Code Templates', count: 28 },
    { id: 'tools', name: 'Developer Tools', count: 18 },
    { id: 'cheatsheets', name: 'Cheat Sheets', count: 33 }
  ];

  const resources = [
    {
      id: 1,
      title: 'Advanced C Memory Management',
      description: 'Complete guide to dynamic memory allocation, pointers, and memory optimization techniques.',
      type: 'course',
      price: 29.99,
      rating: 4.8,
      students: 1245,
      duration: '4.5 hours',
      instructor: 'Dr. Sarah Chen',
      featured: true,
      tags: ['c', 'memory', 'pointers', 'optimization']
    },
    {
      id: 2,
      title: 'React Performance Optimization',
      description: 'Learn advanced React patterns and techniques to build high-performance applications.',
      type: 'course',
      price: 34.99,
      rating: 4.9,
      students: 892,
      duration: '6 hours',
      instructor: 'Mike Johnson',
      featured: true,
      tags: ['react', 'performance', 'javascript', 'frontend']
    },
    {
      id: 3,
      title: 'System Design Patterns Library',
      description: 'Collection of 50+ system design patterns with implementation examples.',
      type: 'templates',
      price: 19.99,
      rating: 4.7,
      students: 567,
      duration: 'Lifetime access',
      instructor: 'ALX Community',
      featured: false,
      tags: ['system-design', 'patterns', 'architecture']
    },
    {
      id: 4,
      title: 'Python Data Structures Mastery',
      description: 'Comprehensive guide to advanced data structures and algorithms in Python.',
      type: 'book',
      price: 24.99,
      rating: 4.6,
      students: 734,
      duration: '320 pages',
      instructor: 'Dr. Alex Kumar',
      featured: false,
      tags: ['python', 'algorithms', 'data-structures']
    }
  ];

  const getTypeIcon = (type) => {
    switch (type) {
      case 'course': return Video;
      case 'book': return BookOpen;
      case 'templates': return Code2;
      case 'tools': return TrendingUp;
      default: return BookOpen;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Learning Marketplace</h1>
            <p className="text-gray-600 mt-1">Discover premium resources to accelerate your learning</p>
          </div>
          <div className="flex items-center space-x-3">
            <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              <ShoppingCart className="h-4 w-4" />
              <span>Cart (0)</span>
            </button>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg p-8 text-white">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold mb-4">Level Up Your Skills</h2>
          <p className="text-xl mb-6 opacity-90">
            Access curated resources from industry experts and ALX graduates
          </p>
          <div className="flex space-x-4">
            <button className="px-6 py-3 bg-white text-purple-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Explore Courses
            </button>
            <button className="px-6 py-3 border border-white text-white rounded-lg font-semibold hover:bg-white hover:bg-opacity-10 transition-colors">
              Become an Instructor
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          {/* Categories */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <h3 className="font-semibold text-gray-900 mb-4">Categories</h3>
            <div className="space-y-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors ${
                    activeCategory === category.id
                      ? 'bg-alx-red text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <span>{category.name}</span>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    activeCategory === category.id
                      ? 'bg-white text-alx-red'
                      : 'bg-gray-200 text-gray-700'
                  }`}>
                    {category.count}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Filters */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mt-6">
            <h3 className="font-semibold text-gray-900 mb-4">Filters</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Price Range</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-alx-red focus:border-transparent">
                  <option>All Prices</option>
                  <option>Free</option>
                  <option>$0 - $20</option>
                  <option>$20 - $50</option>
                  <option>$50+</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Rating</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-alx-red focus:border-transparent">
                  <option>All Ratings</option>
                  <option>4.5+ Stars</option>
                  <option>4.0+ Stars</option>
                  <option>3.5+ Stars</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Duration</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-alx-red focus:border-transparent">
                  <option>Any Duration</option>
                  <option>Under 1 hour</option>
                  <option>1-3 hours</option>
                  <option>3+ hours</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          {/* Search and Sort */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-6">
            <div className="flex flex-col sm:flex-row sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input
                  type="text"
                  placeholder="Search resources..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-alx-red focus:border-transparent"
                />
              </div>
              <div className="flex items-center space-x-2">
                <button className="flex items-center space-x-2 px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                  <Filter className="h-4 w-4" />
                  <span>Sort By</span>
                </button>
              </div>
            </div>
          </div>

          {/* Featured Resources */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Featured Resources</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {resources.filter(r => r.featured).map((resource) => {
                const TypeIcon = getTypeIcon(resource.type);
                return (
                  <div key={resource.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
                    <div className="h-2 bg-gradient-to-r from-purple-500 to-blue-500"></div>
                    <div className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <div className="p-2 bg-blue-100 rounded-lg">
                            <TypeIcon className="h-5 w-5 text-blue-600" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-900">{resource.title}</h4>
                            <p className="text-sm text-gray-500">by {resource.instructor}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-1 text-yellow-500">
                          <Star className="h-4 w-4 fill-current" />
                          <span className="text-sm font-medium">{resource.rating}</span>
                        </div>
                      </div>

                      <p className="text-gray-600 mb-4 line-clamp-2">{resource.description}</p>

                      <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                        <div className="flex items-center space-x-4">
                          <span className="flex items-center space-x-1">
                            <Users className="h-4 w-4" />
                            <span>{resource.students} students</span>
                          </span>
                          <span className="flex items-center space-x-1">
                            <Clock className="h-4 w-4" />
                            <span>{resource.duration}</span>
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="text-2xl font-bold text-gray-900">${resource.price}</div>
                        <div className="flex space-x-2">
                          <button className="p-2 text-gray-400 hover:text-alx-red transition-colors">
                            <Bookmark className="h-4 w-4" />
                          </button>
                          <button className="px-4 py-2 bg-alx-red text-white rounded-lg hover:bg-red-700 transition-colors">
                            Add to Cart
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* All Resources */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">All Resources</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {resources.map((resource) => {
                const TypeIcon = getTypeIcon(resource.type);
                return (
                  <div key={resource.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
                    <div className="p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center space-x-2">
                          <TypeIcon className="h-4 w-4 text-gray-600" />
                          <span className="text-sm text-gray-500 capitalize">{resource.type}</span>
                        </div>
                        <button className="text-gray-400 hover:text-yellow-500 transition-colors">
                          <Bookmark className="h-4 w-4" />
                        </button>
                      </div>

                      <h4 className="font-semibold text-gray-900 mb-2 line-clamp-2">{resource.title}</h4>
                      <p className="text-sm text-gray-600 mb-3 line-clamp-2">{resource.description}</p>

                      <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
                        <span>by {resource.instructor}</span>
                        <div className="flex items-center space-x-1">
                          <Star className="h-3 w-3 text-yellow-500 fill-current" />
                          <span>{resource.rating}</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="text-lg font-bold text-gray-900">${resource.price}</div>
                        <button className="px-3 py-1 bg-alx-red text-white rounded-lg hover:bg-red-700 transition-colors text-sm">
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Marketplace;