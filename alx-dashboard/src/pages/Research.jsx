import React, { useState, useEffect } from 'react';
import {
  Search, BookOpen, FileText, Video, Link, Download,
  Plus, Folder, Star, Share2, Filter, Bookmark,
  Clock, User, Tag, MoreVertical, Eye, Edit3,
  Trash2, Copy, ExternalLink,
  Database, Code2, Globe, Server, Cpu, Smartphone,
  Shield, Cloud, Terminal, Network, CheckCircle
} from 'lucide-react';

const Research = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [resources, setResources] = useState([]);
  const [bookmarks, setBookmarks] = useState([]);
  const [notes, setNotes] = useState([]);
  const [activeTab, setActiveTab] = useState('resources');
  const [selectedResource, setSelectedResource] = useState(null);
  const [newNote, setNewNote] = useState('');
  const [showAddResource, setShowAddResource] = useState(false);

  // Categories for ALX curriculum
  const categories = [
    { id: 'all', name: 'All Resources', icon: BookOpen, count: 0 },
    { id: 'c', name: 'C Programming', icon: Code2, color: 'bg-blue-100 text-blue-700' },
    { id: 'python', name: 'Python', icon: Database, color: 'bg-green-100 text-green-700' },
    { id: 'javascript', name: 'JavaScript', icon: Globe, color: 'bg-yellow-100 text-yellow-700' },
    { id: 'react', name: 'React.js', icon: Smartphone, color: 'bg-cyan-100 text-cyan-700' },
    { id: 'algorithms', name: 'Algorithms', icon: Cpu, color: 'bg-purple-100 text-purple-700' },
    { id: 'networking', name: 'Networking', icon: Network, color: 'bg-orange-100 text-orange-700' },
    { id: 'database', name: 'Database', icon: Database, color: 'bg-red-100 text-red-700' }, // Using Database instead of DatabaseIcon
    { id: 'devops', name: 'DevOps', icon: Server, color: 'bg-indigo-100 text-indigo-700' },
    { id: 'security', name: 'Security', icon: Shield, color: 'bg-pink-100 text-pink-700' },
    { id: 'system-design', name: 'System Design', icon: Cloud, color: 'bg-gray-100 text-gray-700' }
  ];

  // Sample research resources
  const sampleResources = [
    {
      id: 1,
      title: 'C Memory Management Guide',
      description: 'Complete guide to malloc, free, and memory allocation in C with practical examples',
      category: 'c',
      type: 'article',
      url: 'https://example.com/c-memory-guide',
      tags: ['memory', 'malloc', 'pointers', 'debugging'],
      added: new Date('2024-01-15'),
      rating: 5,
      readTime: 15,
      bookmarked: true,
      notes: 'Essential for 0x0B and 0x0C projects'
    },
    {
      id: 2,
      title: 'Python Data Structures Masterclass',
      description: 'Advanced data structures and algorithms implementation in Python',
      category: 'python',
      type: 'video',
      url: 'https://youtube.com/python-ds',
      tags: ['data-structures', 'algorithms', 'python', 'OOP'],
      added: new Date('2024-02-10'),
      rating: 4,
      readTime: 45,
      bookmarked: true,
      notes: 'Great for AirBnB console project'
    },
    {
      id: 3,
      title: 'React Hooks Deep Dive',
      description: 'Understanding React hooks with real-world examples and best practices',
      category: 'react',
      type: 'article',
      url: 'https://reactjs.org/hooks',
      tags: ['react', 'hooks', 'frontend', 'state'],
      added: new Date('2024-03-01'),
      rating: 5,
      readTime: 20,
      bookmarked: false,
      notes: ''
    },
    {
      id: 4,
      title: 'System Design Fundamentals',
      description: 'Learn how to design scalable systems with case studies from top companies',
      category: 'system-design',
      type: 'course',
      url: 'https://example.com/system-design',
      tags: ['architecture', 'scalability', 'distributed-systems'],
      added: new Date('2024-03-15'),
      rating: 4,
      readTime: 120,
      bookmarked: true,
      notes: 'Important for web infrastructure design'
    },
    {
      id: 5,
      title: 'Network Protocols Explained',
      description: 'Deep dive into TCP/IP, HTTP, and other essential networking protocols',
      category: 'networking',
      type: 'article',
      url: 'https://example.com/network-protocols',
      tags: ['networking', 'tcp', 'http', 'protocols'],
      added: new Date('2024-02-28'),
      rating: 4,
      readTime: 25,
      bookmarked: false,
      notes: ''
    },
    {
      id: 6,
      title: 'SQL Optimization Techniques',
      description: 'Advanced SQL query optimization and database performance tuning',
      category: 'database',
      type: 'video',
      url: 'https://youtube.com/sql-optimization',
      tags: ['sql', 'database', 'optimization', 'performance'],
      added: new Date('2024-03-10'),
      rating: 5,
      readTime: 35,
      bookmarked: true,
      notes: 'Useful for 0x0D and 0x0E projects'
    }
  ];

  // Sample notes
  const sampleNotes = [
    {
      id: 1,
      title: 'Binary Trees Implementation Notes',
      content: 'Key points about binary tree traversal and memory management...',
      category: 'c',
      tags: ['data-structures', 'trees', 'recursion'],
      created: new Date('2024-03-20'),
      updated: new Date('2024-03-20'),
      linkedResources: [1]
    },
    {
      id: 2,
      title: 'React State Management Patterns',
      content: 'Comparing useState, useReducer, and Context API for different use cases...',
      category: 'react',
      tags: ['react', 'state', 'hooks'],
      created: new Date('2024-03-18'),
      updated: new Date('2024-03-19'),
      linkedResources: [3]
    }
  ];

  useEffect(() => {
    setResources(sampleResources);
    setBookmarks(sampleResources.filter(r => r.bookmarked));
    setNotes(sampleNotes);

    // Update category counts
    const updatedCategories = categories.map(cat => ({
      ...cat,
      count: cat.id === 'all'
        ? sampleResources.length
        : sampleResources.filter(r => r.category === cat.id).length
    }));
    // Update categories state if needed
  }, []);

  const toggleBookmark = (resourceId) => {
    setResources(prev => prev.map(resource =>
      resource.id === resourceId
        ? { ...resource, bookmarked: !resource.bookmarked }
        : resource
    ));

    setBookmarks(prev => {
      const isBookmarked = prev.some(b => b.id === resourceId);
      if (isBookmarked) {
        return prev.filter(b => b.id !== resourceId);
      } else {
        const resource = sampleResources.find(r => r.id === resourceId);
        return resource ? [...prev, { ...resource, bookmarked: true }] : prev;
      }
    });
  };

  const addNoteToResource = (resourceId, note) => {
    if (note.trim()) {
      setResources(prev => prev.map(resource =>
        resource.id === resourceId
          ? { ...resource, notes: note }
          : resource
      ));
      setNewNote('');
    }
  };

  const addNewResource = (resource) => {
    const newResource = {
      id: Date.now(),
      ...resource,
      added: new Date(),
      rating: 0,
      bookmarked: false,
      notes: ''
    };
    setResources(prev => [...prev, newResource]);
    setShowAddResource(false);
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'article': return <FileText className="h-4 w-4" />;
      case 'video': return <Video className="h-4 w-4" />;
      case 'course': return <BookOpen className="h-4 w-4" />;
      case 'documentation': return <FileText className="h-4 w-4" />;
      default: return <Link className="h-4 w-4" />;
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'article': return 'bg-blue-100 text-blue-700';
      case 'video': return 'bg-red-100 text-red-700';
      case 'course': return 'bg-green-100 text-green-700';
      case 'documentation': return 'bg-purple-100 text-purple-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const filteredResources = resources.filter(resource => {
    const matchesSearch = resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      resource.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      resource.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = activeCategory === 'all' || resource.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Research Hub</h1>
            <p className="text-gray-600 mt-1">
              Your centralized knowledge base for ALX Software Engineering
            </p>
          </div>
          <button
            onClick={() => setShowAddResource(true)}
            className="flex items-center space-x-2 px-4 py-2 bg-alx-red text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            <Plus className="h-4 w-4" />
            <span>Add Resource</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar - Categories */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <h3 className="font-semibold text-gray-900 mb-4">Categories</h3>
            <div className="space-y-2">
              {categories.map((category) => {
                const Icon = category.icon;
                return (
                  <button
                    key={category.id}
                    onClick={() => setActiveCategory(category.id)}
                    className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors ${activeCategory === category.id
                        ? 'bg-alx-red text-white'
                        : 'text-gray-700 hover:bg-gray-100'
                      }`}
                  >
                    <div className="flex items-center space-x-3">
                      <Icon className="h-4 w-4" />
                      <span>{category.name}</span>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full ${activeCategory === category.id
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

          {/* Quick Stats */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mt-6">
            <h3 className="font-semibold text-gray-900 mb-4">Research Stats</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Total Resources</span>
                <span className="font-semibold">{resources.length}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Bookmarks</span>
                <span className="font-semibold">{bookmarks.length}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Notes</span>
                <span className="font-semibold">{notes.length}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Categories</span>
                <span className="font-semibold">{categories.length - 1}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3 space-y-6">
          {/* Search and Filters */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <div className="flex flex-col sm:flex-row sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input
                  type="text"
                  placeholder="Search resources, notes, or tags..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-alx-red focus:border-transparent"
                />
              </div>
              <div className="flex space-x-2">
                <button className="flex items-center space-x-2 px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                  <Filter className="h-4 w-4" />
                  <span>Filter</span>
                </button>
                <button className="flex items-center space-x-2 px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                  <Download className="h-4 w-4" />
                  <span>Export</span>
                </button>
              </div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="border-b border-gray-200">
              <nav className="flex -mb-px">
                {[
                  { id: 'resources', name: 'Resources', icon: BookOpen },
                  { id: 'bookmarks', name: 'Bookmarks', icon: Bookmark },
                  { id: 'notes', name: 'Notes', icon: FileText },
                  { id: 'snippets', name: 'Code Snippets', icon: Code2 }
                ].map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center space-x-2 py-4 px-6 text-sm font-medium border-b-2 transition-colors ${activeTab === tab.id
                          ? 'border-alx-red text-alx-red'
                          : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                        }`}
                    >
                      <Icon className="h-4 w-4" />
                      <span>{tab.name}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            <div className="p-6">
              {/* Resources Tab */}
              {activeTab === 'resources' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-gray-900">
                      Learning Resources ({filteredResources.length})
                    </h3>
                    <div className="flex items-center space-x-2 text-sm text-gray-500">
                      <span>Sorted by: Recently Added</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {filteredResources.map((resource) => (
                      <div
                        key={resource.id}
                        className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center space-x-2">
                            <span className={`inline-flex items-center p-2 rounded-full ${getTypeColor(resource.type)}`}>
                              {getTypeIcon(resource.type)}
                            </span>
                            <div>
                              <h4 className="font-semibold text-gray-900">{resource.title}</h4>
                              <p className="text-sm text-gray-500 capitalize">{resource.type}</p>
                            </div>
                          </div>
                          <button
                            onClick={() => toggleBookmark(resource.id)}
                            className="text-gray-400 hover:text-yellow-500 transition-colors"
                          >
                            {resource.bookmarked ? (
                              <CheckCircle className="h-5 w-5 text-yellow-500" /> // Using CheckCircle instead of BookmarkCheck
                            ) : (
                              <Bookmark className="h-5 w-5" />
                            )}
                          </button>
                        </div>

                        <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                          {resource.description}
                        </p>

                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center space-x-4 text-xs text-gray-500">
                            <span className="flex items-center space-x-1">
                              <Clock className="h-3 w-3" />
                              <span>{resource.readTime} min</span>
                            </span>
                            <span className="flex items-center space-x-1">
                              <Star className="h-3 w-3" />
                              <span>{resource.rating}/5</span>
                            </span>
                            <span className={`px-2 py-1 rounded-full text-xs ${categories.find(c => c.id === resource.category)?.color || 'bg-gray-100 text-gray-700'
                              }`}>
                              {categories.find(c => c.id === resource.category)?.name}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex flex-wrap gap-1">
                            {resource.tags.slice(0, 3).map((tag, index) => (
                              <span
                                key={index}
                                className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs"
                              >
                                #{tag}
                              </span>
                            ))}
                            {resource.tags.length > 3 && (
                              <span className="text-xs text-gray-500">
                                +{resource.tags.length - 3} more
                              </span>
                            )}
                          </div>
                          <div className="flex items-center space-x-2">
                            <button
                              onClick={() => window.open(resource.url, '_blank')}
                              className="text-alx-red hover:text-red-700 transition-colors"
                              title="Open resource"
                            >
                              <ExternalLink className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => setSelectedResource(resource)}
                              className="text-gray-400 hover:text-gray-600 transition-colors"
                              title="View details"
                            >
                              <Eye className="h-4 w-4" />
                            </button>
                          </div>
                        </div>

                        {resource.notes && (
                          <div className="mt-3 p-2 bg-blue-50 border border-blue-200 rounded text-xs text-blue-700">
                            <strong>Notes:</strong> {resource.notes}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  {filteredResources.length === 0 && (
                    <div className="text-center py-12">
                      <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">No resources found</h3>
                      <p className="text-gray-600">
                        {searchQuery ? 'Try adjusting your search terms' : 'Start by adding your first resource'}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Bookmarks Tab */}
              {activeTab === 'bookmarks' && (
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Bookmarked Resources ({bookmarks.length})
                  </h3>
                  {bookmarks.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {bookmarks.map((resource) => (
                        <div
                          key={resource.id}
                          className="border border-yellow-200 rounded-lg p-4 bg-yellow-50"
                        >
                          {/* Similar resource card structure as above */}
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex items-center space-x-2">
                              <span className={`inline-flex items-center p-2 rounded-full ${getTypeColor(resource.type)}`}>
                                {getTypeIcon(resource.type)}
                              </span>
                              <div>
                                <h4 className="font-semibold text-gray-900">{resource.title}</h4>
                                <p className="text-sm text-gray-500 capitalize">{resource.type}</p>
                              </div>
                            </div>
                            <CheckCircle className="h-5 w-5 text-yellow-500" /> {/* Using CheckCircle instead of BookmarkCheck */}
                          </div>
                          <p className="text-sm text-gray-600 mb-3">{resource.description}</p>
                          <div className="flex items-center justify-between">
                            <span className={`px-2 py-1 rounded-full text-xs ${categories.find(c => c.id === resource.category)?.color || 'bg-gray-100 text-gray-700'
                              }`}>
                              {categories.find(c => c.id === resource.category)?.name}
                            </span>
                            <button
                              onClick={() => window.open(resource.url, '_blank')}
                              className="text-alx-red hover:text-red-700 transition-colors"
                            >
                              <ExternalLink className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12">
                      <Bookmark className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">No bookmarks yet</h3>
                      <p className="text-gray-600">Start bookmarking resources to save them for later</p>
                    </div>
                  )}
                </div>
              )}

              {/* Notes Tab */}
              {activeTab === 'notes' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-gray-900">Study Notes ({notes.length})</h3>
                    <button className="flex items-center space-x-2 px-4 py-2 bg-alx-red text-white rounded-lg hover:bg-red-700 transition-colors">
                      <Plus className="h-4 w-4" />
                      <span>New Note</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {notes.map((note) => (
                      <div key={note.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="font-semibold text-gray-900">{note.title}</h4>
                          <div className="flex items-center space-x-2">
                            <button className="text-gray-400 hover:text-gray-600 transition-colors">
                              <Edit3 className="h-4 w-4" />
                            </button>
                            <button className="text-gray-400 hover:text-red-600 transition-colors">
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>

                        <p className="text-sm text-gray-600 mb-3 line-clamp-3">{note.content}</p>

                        <div className="flex items-center justify-between text-xs text-gray-500">
                          <div className="flex items-center space-x-2">
                            <span>{note.category}</span>
                            <span>•</span>
                            <span>{note.updated.toLocaleDateString()}</span>
                          </div>
                          <div className="flex flex-wrap gap-1">
                            {note.tags.map((tag, index) => (
                              <span key={index} className="bg-gray-100 px-2 py-1 rounded">
                                #{tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {notes.length === 0 && (
                    <div className="text-center py-12">
                      <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">No notes yet</h3>
                      <p className="text-gray-600">Create your first study note to capture important insights</p>
                    </div>
                  )}
                </div>
              )}

              {/* Code Snippets Tab */}
              {activeTab === 'snippets' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-gray-900">Code Snippets</h3>
                    <button className="flex items-center space-x-2 px-4 py-2 bg-alx-red text-white rounded-lg hover:bg-red-700 transition-colors">
                      <Plus className="h-4 w-4" />
                      <span>New Snippet</span>
                    </button>
                  </div>

                  <div className="text-center py-12">
                    <Code2 className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Code Snippets Coming Soon</h3>
                    <p className="text-gray-600">Save and organize your favorite code snippets for quick reference</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Add Resource Modal */}
      {showAddResource && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Add New Resource</h3>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-alx-red focus:border-transparent"
                  placeholder="Enter resource title"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">URL</label>
                <input
                  type="url"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-alx-red focus:border-transparent"
                  placeholder="https://example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-alx-red focus:border-transparent">
                  {categories.filter(c => c.id !== 'all').map(category => (
                    <option key={category.id} value={category.id}>{category.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-alx-red focus:border-transparent">
                  <option value="article">Article</option>
                  <option value="video">Video</option>
                  <option value="course">Course</option>
                  <option value="documentation">Documentation</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end space-x-3 mt-6">
              <button
                onClick={() => setShowAddResource(false)}
                className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => addNewResource({
                  title: 'New Resource',
                  url: 'https://example.com',
                  category: 'c',
                  type: 'article'
                })}
                className="px-4 py-2 bg-alx-red text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                Add Resource
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Resource Detail Modal */}
      {selectedResource && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold text-gray-900">{selectedResource.title}</h3>
                <button
                  onClick={() => setSelectedResource(null)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  ×
                </button>
              </div>

              <div className="space-y-4">
                <div className="flex items-center space-x-4 text-sm text-gray-600">
                  <span className="flex items-center space-x-1">
                    {getTypeIcon(selectedResource.type)}
                    <span className="capitalize">{selectedResource.type}</span>
                  </span>
                  <span>•</span>
                  <span className={`px-2 py-1 rounded-full ${getTypeColor(selectedResource.type)}`}>
                    {categories.find(c => c.id === selectedResource.category)?.name}
                  </span>
                  <span>•</span>
                  <span>{selectedResource.readTime} min read</span>
                </div>

                <p className="text-gray-700">{selectedResource.description}</p>

                <div className="flex flex-wrap gap-2">
                  {selectedResource.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Your Notes</h4>
                  <textarea
                    value={newNote}
                    onChange={(e) => setNewNote(e.target.value)}
                    placeholder="Add your notes about this resource..."
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-alx-red focus:border-transparent"
                    rows="3"
                  />
                  <button
                    onClick={() => addNoteToResource(selectedResource.id, newNote)}
                    className="mt-2 px-4 py-2 bg-alx-red text-white rounded-lg hover:bg-red-700 transition-colors"
                  >
                    Save Notes
                  </button>
                </div>

                <div className="flex space-x-3 pt-4 border-t border-gray-200">
                  <button
                    onClick={() => window.open(selectedResource.url, '_blank')}
                    className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 bg-alx-red text-white rounded-lg hover:bg-red-700 transition-colors"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Open Resource</span>
                  </button>
                  <button
                    onClick={() => toggleBookmark(selectedResource.id)}
                    className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    {selectedResource.bookmarked ? (
                      <CheckCircle className="h-4 w-4 text-yellow-500" />
                      
                    ) : (
                    <Bookmark className="h-4 w-4" />
                    )}
                    <span>{selectedResource.bookmarked ? 'Bookmarked' : 'Bookmark'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Research;