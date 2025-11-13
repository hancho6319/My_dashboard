import React, { useState } from 'react';
import {
  Users, MessageCircle, ThumbsUp, Share2, Calendar,
  Video, Phone, BookOpen, Code2, Filter, Search,
  UserPlus, Bell, Star, Award, TrendingUp
} from 'lucide-react';

const Community = () => {
  const [activeTab, setActiveTab] = useState('discussions');
  const [searchQuery, setSearchQuery] = useState('');

  const studyGroups = [
    {
      id: 1,
      name: 'C Memory Masters',
      members: 12,
      focus: 'Memory Management',
      activity: 'high',
      nextSession: '2024-04-20T18:00:00'
    },
    {
      id: 2,
      name: 'Algorithm Avengers',
      members: 8,
      focus: 'Data Structures',
      activity: 'medium',
      nextSession: '2024-04-22T16:00:00'
    },
    {
      id: 3,
      name: 'Frontend Fellowship',
      members: 15,
      focus: 'React & JavaScript',
      activity: 'high',
      nextSession: '2024-04-21T14:00:00'
    }
  ];

  const discussions = [
    {
      id: 1,
      title: 'Best practices for memory management in C?',
      author: 'Alice Chen',
      replies: 24,
      likes: 15,
      tags: ['c', 'memory', 'best-practices'],
      timestamp: new Date('2024-04-18T10:30:00'),
      solved: true
    },
    {
      id: 2,
      title: 'Help with binary tree traversal implementation',
      author: 'Bob Smith',
      replies: 8,
      likes: 5,
      tags: ['c', 'data-structures', 'trees'],
      timestamp: new Date('2024-04-19T14:20:00'),
      solved: false
    },
    {
      id: 3,
      title: 'React state management patterns discussion',
      author: 'Carol Davis',
      replies: 32,
      likes: 22,
      tags: ['react', 'javascript', 'state'],
      timestamp: new Date('2024-04-17T09:15:00'),
      solved: true
    }
  ];

  const peers = [
    {
      id: 1,
      name: 'Alice Chen',
      avatar: 'AC',
      specialization: 'Backend',
      projects: 22,
      skills: ['C', 'Python', 'Algorithms'],
      online: true
    },
    {
      id: 2,
      name: 'Bob Smith',
      avatar: 'BS',
      specialization: 'Full Stack',
      projects: 21,
      skills: ['JavaScript', 'React', 'Node.js'],
      online: true
    },
    {
      id: 3,
      name: 'Carol Davis',
      avatar: 'CD',
      specialization: 'DevOps',
      projects: 20,
      skills: ['Docker', 'AWS', 'Linux'],
      online: false
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Learning Community</h1>
            <p className="text-gray-600 mt-1">Connect, collaborate, and learn with your ALX peers</p>
          </div>
          <button className="flex items-center space-x-2 px-4 py-2 bg-alx-red text-white rounded-lg hover:bg-red-700 transition-colors">
            <UserPlus className="h-4 w-4" />
            <span>Create Group</span>
          </button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Active Peers', value: '48', icon: Users },
          { label: 'Study Groups', value: '12', icon: BookOpen },
          { label: 'Discussions', value: '156', icon: MessageCircle },
          { label: 'Collaborations', value: '23', icon: Code2 }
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
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Navigation Tabs */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="border-b border-gray-200">
              <nav className="flex -mb-px">
                {[
                  { id: 'discussions', name: 'Discussions', icon: MessageCircle },
                  { id: 'groups', name: 'Study Groups', icon: Users },
                  { id: 'events', name: 'Events', icon: Calendar },
                  { id: 'resources', name: 'Shared Resources', icon: Share2 }
                ].map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center space-x-2 py-4 px-6 text-sm font-medium border-b-2 transition-colors ${
                        activeTab === tab.id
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
              {/* Discussions Tab */}
              {activeTab === 'discussions' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-gray-900">Recent Discussions</h3>
                    <div className="flex items-center space-x-2">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                        <input
                          type="text"
                          placeholder="Search discussions..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-alx-red focus:border-transparent"
                        />
                      </div>
                      <button className="flex items-center space-x-2 px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                        <Filter className="h-4 w-4" />
                        <span>Filter</span>
                      </button>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {discussions.map((discussion) => (
                      <div key={discussion.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h4 className="font-semibold text-gray-900 flex items-center space-x-2">
                              {discussion.title}
                              {discussion.solved && (
                                <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">
                                  Solved
                                </span>
                              )}
                            </h4>
                            <p className="text-sm text-gray-600 mt-1">
                              By {discussion.author} • {discussion.timestamp.toLocaleDateString()}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex flex-wrap gap-2">
                            {discussion.tags.map((tag, index) => (
                              <span key={index} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
                                #{tag}
                              </span>
                            ))}
                          </div>
                          <div className="flex items-center space-x-4 text-sm text-gray-500">
                            <span className="flex items-center space-x-1">
                              <MessageCircle className="h-4 w-4" />
                              <span>{discussion.replies} replies</span>
                            </span>
                            <span className="flex items-center space-x-1">
                              <ThumbsUp className="h-4 w-4" />
                              <span>{discussion.likes} likes</span>
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Study Groups Tab */}
              {activeTab === 'groups' && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-gray-900">Study Groups</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {studyGroups.map((group) => (
                      <div key={group.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="font-semibold text-gray-900">{group.name}</h4>
                          <span className={`px-2 py-1 text-xs rounded-full ${
                            group.activity === 'high' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                          }`}>
                            {group.activity} activity
                          </span>
                        </div>
                        
                        <p className="text-sm text-gray-600 mb-3">{group.focus}</p>
                        
                        <div className="flex items-center justify-between text-sm text-gray-500">
                          <span>{group.members} members</span>
                          <span>Next: {new Date(group.nextSession).toLocaleDateString()}</span>
                        </div>
                        
                        <div className="flex space-x-2 mt-4">
                          <button className="flex-1 px-3 py-2 bg-alx-red text-white rounded-lg hover:bg-red-700 transition-colors text-sm">
                            Join Group
                          </button>
                          <button className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                            <Bell className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Online Peers */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
              <Users className="h-5 w-5 mr-2 text-green-500" />
              Online Peers
            </h3>
            <div className="space-y-3">
              {peers.filter(p => p.online).map((peer) => (
                <div key={peer.id} className="flex items-center space-x-3 p-2 border border-gray-200 rounded-lg">
                  <div className="relative">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-700 font-semibold">
                      {peer.avatar}
                    </div>
                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-gray-900">{peer.name}</div>
                    <div className="text-xs text-gray-500">{peer.specialization}</div>
                  </div>
                  <button className="text-alx-red hover:text-red-700 transition-colors">
                    <UserPlus className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming Events */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
              <Calendar className="h-5 w-5 mr-2 text-blue-500" />
              Upcoming Events
            </h3>
            <div className="space-y-3">
              {[
                { title: 'C Memory Workshop', time: 'Tomorrow, 2:00 PM', type: 'workshop' },
                { title: 'React Q&A Session', time: 'Apr 25, 4:00 PM', type: 'qna' },
                { title: 'Algorithm Study Group', time: 'Apr 26, 10:00 AM', type: 'study' }
              ].map((event, index) => (
                <div key={index} className="p-3 border border-gray-200 rounded-lg hover:border-alx-red transition-colors">
                  <div className="font-medium text-gray-900 text-sm">{event.title}</div>
                  <div className="text-xs text-gray-500 mt-1">{event.time}</div>
                  <button className="w-full mt-2 px-3 py-1 bg-alx-red text-white rounded text-sm hover:bg-red-700 transition-colors">
                    RSVP
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <h3 className="font-semibold text-gray-900 mb-4">Quick Connect</h3>
            <div className="grid grid-cols-2 gap-2">
              <button className="flex flex-col items-center p-3 border border-gray-200 rounded-lg hover:border-alx-red hover:bg-red-50 transition-colors">
                <Video className="h-6 w-6 text-gray-600 mb-1" />
                <span className="text-xs text-gray-700">Video Call</span>
              </button>
              <button className="flex flex-col items-center p-3 border border-gray-200 rounded-lg hover:border-alx-red hover:bg-red-50 transition-colors">
                <MessageCircle className="h-6 w-6 text-gray-600 mb-1" />
                <span className="text-xs text-gray-700">Group Chat</span>
              </button>
              <button className="flex flex-col items-center p-3 border border-gray-200 rounded-lg hover:border-alx-red hover:bg-red-50 transition-colors">
                <Code2 className="h-6 w-6 text-gray-600 mb-1" />
                <span className="text-xs text-gray-700">Pair Program</span>
              </button>
              <button className="flex flex-col items-center p-3 border border-gray-200 rounded-lg hover:border-alx-red hover:bg-red-50 transition-colors">
                <Share2 className="h-6 w-6 text-gray-600 mb-1" />
                <span className="text-xs text-gray-700">Share Screen</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Community;