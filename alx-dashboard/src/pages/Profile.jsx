import React, { useState } from 'react';
import {
  User, Mail, Calendar, MapPin, BookOpen, Award,
  Settings, Bell, Shield, Download, Palette,
  Camera, Save, Edit3, Globe, Github, Linkedin,
  Twitter, Eye, EyeOff, Key, Trash2
} from 'lucide-react';

const Profile = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [isEditing, setIsEditing] = useState(false);
  const [userData, setUserData] = useState({
    name: 'Haruna Auwalu',
    email: 'haruna.auwalu@alxstudent.com',
    cohort: 'ALX Africa 2024',
    specialization: 'Frontend',
    location: 'Nigeria',
    bio: 'Passionate software engineer specializing in frontend development. Currently mastering React, TypeScript, and modern web technologies through the ALX program.',
    joinDate: '2024-01-15',
    avatar: 'HA',
    social: {
      github: 'haruna-awalu',
      linkedin: 'haruna-auwalu',
      twitter: 'haruna_dev'
    },
    preferences: {
      theme: 'dark',
      notifications: true,
      emailUpdates: true,
      publicProfile: true
    }
  });

  const stats = [
    { label: 'Projects Completed', value: '24/48' },
    { label: 'Current Streak', value: '15 days' },
    { label: 'Average Score', value: '89.2%' },
    { label: 'Cohort Rank', value: 'Top 15%' }
  ];

  const skills = [
    { name: 'C Programming', level: 95 },
    { name: 'Python', level: 88 },
    { name: 'JavaScript', level: 85 },
    { name: 'React.js', level: 82 },
    { name: 'TypeScript', level: 78 },
    { name: 'System Design', level: 75 }
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h1 className="text-2xl font-bold text-gray-900">Profile & Settings</h1>
        <p className="text-gray-600 mt-1">Manage your account and preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <nav className="space-y-2">
              {[
                { id: 'profile', name: 'Profile', icon: User },
                { id: 'account', name: 'Account', icon: Settings },
                { id: 'notifications', name: 'Notifications', icon: Bell },
                { id: 'privacy', name: 'Privacy & Security', icon: Shield },
                { id: 'appearance', name: 'Appearance', icon: Palette },
                { id: 'export', name: 'Export Data', icon: Download }
              ].map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center space-x-3 p-3 rounded-lg transition-colors ${
                      activeTab === tab.id
                        ? 'bg-alx-red text-white'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{tab.name}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          {/* Profile Tab */}
          {activeTab === 'profile' && (
            <div className="space-y-6">
              {/* Profile Header */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-6">
                    <div className="relative">
                      <div className="w-24 h-24 bg-alx-red rounded-full flex items-center justify-center text-white text-2xl font-bold">
                        {userData.avatar}
                      </div>
                      <button className="absolute bottom-0 right-0 p-2 bg-white border border-gray-300 rounded-full shadow-sm hover:bg-gray-50">
                        <Camera className="h-4 w-4 text-gray-600" />
                      </button>
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">{userData.name}</h2>
                      <p className="text-gray-600 mt-1">{userData.specialization} Specialist</p>
                      <p className="text-sm text-gray-500 mt-2">{userData.bio}</p>
                      <div className="flex items-center space-x-4 mt-3 text-sm text-gray-600">
                        <span className="flex items-center space-x-1">
                          <Calendar className="h-4 w-4" />
                          <span>Joined {new Date(userData.joinDate).toLocaleDateString()}</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <MapPin className="h-4 w-4" />
                          <span>{userData.location}</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <BookOpen className="h-4 w-4" />
                          <span>{userData.cohort}</span>
                        </span>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => setIsEditing(!isEditing)}
                    className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <Edit3 className="h-4 w-4" />
                    <span>{isEditing ? 'Cancel' : 'Edit Profile'}</span>
                  </button>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {stats.map((stat, index) => (
                  <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 text-center">
                    <div className="text-2xl font-bold text-alx-red">{stat.value}</div>
                    <div className="text-sm text-gray-600 mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>

              {/* Skills Section */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Technical Skills</h3>
                <div className="space-y-4">
                  {skills.map((skill, index) => (
                    <div key={index}>
                      <div className="flex justify-between text-sm text-gray-700 mb-2">
                        <span>{skill.name}</span>
                        <span>{skill.level}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-alx-red h-2 rounded-full transition-all duration-500"
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Social Links */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Social Profiles</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    { platform: 'GitHub', icon: Github, username: userData.social.github },
                    { platform: 'LinkedIn', icon: Linkedin, username: userData.social.linkedin },
                    { platform: 'Twitter', icon: Twitter, username: userData.social.twitter }
                  ].map((social, index) => {
                    const Icon = social.icon;
                    return (
                      <div key={index} className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg">
                        <Icon className="h-5 w-5 text-gray-600" />
                        <div>
                          <div className="font-medium text-gray-900">{social.platform}</div>
                          <div className="text-sm text-gray-600">@{social.username}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Account Settings Tab */}
          {activeTab === 'account' && (
            <div className="space-y-6">
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Account Information</h3>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                      <input
                        type="text"
                        value={userData.name}
                        onChange={(e) => setUserData({...userData, name: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-alx-red focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                      <input
                        type="email"
                        value={userData.email}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50"
                        disabled
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Bio</label>
                    <textarea
                      value={userData.bio}
                      onChange={(e) => setUserData({...userData, bio: e.target.value})}
                      rows="3"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-alx-red focus:border-transparent"
                    />
                  </div>
                  <div className="flex justify-end">
                    <button className="flex items-center space-x-2 px-4 py-2 bg-alx-red text-white rounded-lg hover:bg-red-700 transition-colors">
                      <Save className="h-4 w-4" />
                      <span>Save Changes</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Notifications Tab */}
          {activeTab === 'notifications' && (
            <div className="space-y-6">
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Notification Preferences</h3>
                <div className="space-y-4">
                  {[
                    { id: 'projectDeadlines', label: 'Project deadlines', description: 'Get reminded about upcoming project deadlines' },
                    { id: 'codeReviews', label: 'Code reviews', description: 'Notifications for peer code review requests' },
                    { id: 'systemUpdates', label: 'System updates', description: 'Important updates from ALX platform' },
                    { id: 'studyGroups', label: 'Study groups', description: 'Activity in your study groups' }
                  ].map((pref) => (
                    <div key={pref.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                      <div>
                        <div className="font-medium text-gray-900">{pref.label}</div>
                        <div className="text-sm text-gray-600">{pref.description}</div>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" defaultChecked />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-alx-red"></div>
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Export Data Tab */}
          {activeTab === 'export' && (
            <div className="space-y-6">
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Export Your Data</h3>
                <div className="space-y-4">
                  {[
                    { format: 'JSON', description: 'Complete data export in JSON format', icon: FileText },
                    { format: 'PDF Report', description: 'Formatted progress report', icon: Download },
                    { format: 'CSV', description: 'Spreadsheet-friendly format', icon: Table }
                  ].map((option, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 bg-blue-100 rounded-lg">
                          <option.icon className="h-5 w-5 text-blue-600" />
                        </div>
                        <div>
                          <div className="font-medium text-gray-900">{option.format}</div>
                          <div className="text-sm text-gray-600">{option.description}</div>
                        </div>
                      </div>
                      <button className="px-4 py-2 bg-alx-red text-white rounded-lg hover:bg-red-700 transition-colors">
                        Export
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;