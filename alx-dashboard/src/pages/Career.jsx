import React, { useState } from 'react';
import {
  Briefcase, MapPin, DollarSign, Clock, Building,
  Users, TrendingUp, Award, BookOpen, Filter,
  Search, Star, Heart, Share, ExternalLink
} from 'lucide-react';

const Career = () => {
  const [activeTab, setActiveTab] = useState('jobs');
  const [searchQuery, setSearchQuery] = useState('');

  const jobListings = [
    {
      id: 1,
      title: 'Frontend Developer',
      company: 'TechCorp Inc.',
      location: 'Remote',
      salary: '$80,000 - $110,000',
      type: 'Full-time',
      experience: 'Mid-level',
      posted: '2 days ago',
      featured: true,
      skills: ['React', 'TypeScript', 'CSS', 'JavaScript'],
      description: 'We are looking for a skilled Frontend Developer to join our growing team...'
    },
    {
      id: 2,
      title: 'Full Stack Engineer',
      company: 'StartupXYZ',
      location: 'San Francisco, CA',
      salary: '$95,000 - $130,000',
      type: 'Full-time',
      experience: 'Senior',
      posted: '1 week ago',
      featured: true,
      skills: ['Node.js', 'React', 'MongoDB', 'AWS'],
      description: 'Join our dynamic team building the next generation of web applications...'
    },
    {
      id: 3,
      title: 'Software Engineer - Backend',
      company: 'DataSystems Ltd.',
      location: 'New York, NY',
      salary: '$85,000 - $115,000',
      type: 'Full-time',
      experience: 'Mid-level',
      posted: '3 days ago',
      featured: false,
      skills: ['Python', 'Django', 'PostgreSQL', 'Docker'],
      description: 'Looking for backend engineers to help scale our data processing systems...'
    }
  ];

  const companies = [
    {
      id: 1,
      name: 'Google',
      logo: 'G',
      jobs: 24,
      rating: 4.8,
      industry: 'Technology'
    },
    {
      id: 2,
      name: 'Microsoft',
      logo: 'M',
      jobs: 18,
      rating: 4.6,
      industry: 'Technology'
    },
    {
      id: 3,
      name: 'Amazon',
      logo: 'A',
      jobs: 32,
      rating: 4.4,
      industry: 'E-commerce'
    }
  ];

  const careerStats = [
    { label: 'ALX Graduates Hired', value: '2,400+', icon: Users },
    { label: 'Average Starting Salary', value: '$85,000', icon: DollarSign },
    { label: 'Hiring Partners', value: '150+', icon: Building },
    { label: 'Success Rate', value: '94%', icon: TrendingUp }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Career Services</h1>
            <p className="text-gray-600 mt-1">Find your dream job and advance your career</p>
          </div>
          <div className="flex items-center space-x-3">
            <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              <BookOpen className="h-4 w-4" />
              <span>Career Guide</span>
            </button>
            <button className="flex items-center space-x-2 px-4 py-2 bg-alx-red text-white rounded-lg hover:bg-red-700 transition-colors">
              <Briefcase className="h-4 w-4" />
              <span>Upload Resume</span>
            </button>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {careerStats.map((stat, index) => {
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

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          {/* Navigation */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <nav className="space-y-2">
              {[
                { id: 'jobs', name: 'Job Board', icon: Briefcase },
                { id: 'companies', name: 'Companies', icon: Building },
                { id: 'resume', name: 'Resume Builder', icon: BookOpen },
                { id: 'prep', name: 'Interview Prep', icon: Award },
                { id: 'network', name: 'Networking', icon: Users }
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

          {/* Quick Apply */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mt-6">
            <h3 className="font-semibold text-gray-900 mb-4">Quick Apply</h3>
            <div className="space-y-3">
              <div className="p-3 border border-gray-200 rounded-lg">
                <div className="font-medium text-gray-900">Frontend Developer</div>
                <div className="text-sm text-gray-600">TechCorp Inc.</div>
                <button className="w-full mt-2 px-3 py-1 bg-alx-red text-white rounded text-sm hover:bg-red-700 transition-colors">
                  Apply Now
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          {/* Job Board */}
          {activeTab === 'jobs' && (
            <div className="space-y-6">
              {/* Search and Filter */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                <div className="flex flex-col sm:flex-row sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                    <input
                      type="text"
                      placeholder="Search jobs, companies, or keywords..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-alx-red focus:border-transparent"
                    />
                  </div>
                  <div className="flex items-center space-x-2">
                    <button className="flex items-center space-x-2 px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                      <Filter className="h-4 w-4" />
                      <span>Filters</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Featured Jobs */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Featured Jobs</h3>
                <div className="space-y-4">
                  {jobListings.filter(job => job.featured).map((job) => (
                    <div key={job.id} className="bg-white rounded-lg shadow-sm border border-yellow-200 p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h4 className="text-xl font-semibold text-gray-900">{job.title}</h4>
                          <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600">
                            <span className="flex items-center space-x-1">
                              <Building className="h-4 w-4" />
                              <span>{job.company}</span>
                            </span>
                            <span className="flex items-center space-x-1">
                              <MapPin className="h-4 w-4" />
                              <span>{job.location}</span>
                            </span>
                            <span className="flex items-center space-x-1">
                              <DollarSign className="h-4 w-4" />
                              <span>{job.salary}</span>
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <button className="p-2 text-gray-400 hover:text-red-500 transition-colors">
                            <Heart className="h-4 w-4" />
                          </button>
                          <button className="p-2 text-gray-400 hover:text-alx-red transition-colors">
                            <Share className="h-4 w-4" />
                          </button>
                        </div>
                      </div>

                      <p className="text-gray-600 mb-4">{job.description}</p>

                      <div className="flex items-center justify-between">
                        <div className="flex flex-wrap gap-2">
                          {job.skills.map((skill, index) => (
                            <span
                              key={index}
                              className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                        <div className="flex items-center space-x-3">
                          <span className="text-sm text-gray-500">{job.posted}</span>
                          <button className="px-6 py-2 bg-alx-red text-white rounded-lg hover:bg-red-700 transition-colors">
                            Apply Now
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* All Jobs */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">All Job Listings</h3>
                <div className="space-y-4">
                  {jobListings.map((job) => (
                    <div key={job.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-900">{job.title}</h4>
                          <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600">
                            <span>{job.company}</span>
                            <span>•</span>
                            <span>{job.location}</span>
                            <span>•</span>
                            <span>{job.salary}</span>
                          </div>
                          <div className="flex flex-wrap gap-2 mt-3">
                            {job.skills.slice(0, 3).map((skill, index) => (
                              <span
                                key={index}
                                className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div className="flex items-center space-x-3">
                          <span className="text-sm text-gray-500">{job.posted}</span>
                          <button className="px-4 py-2 bg-alx-red text-white rounded-lg hover:bg-red-700 transition-colors text-sm">
                            Apply
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Companies */}
          {activeTab === 'companies' && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-900">Hiring Companies</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {companies.map((company) => (
                  <div key={company.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-700 font-bold text-lg">
                        {company.logo}
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">{company.name}</h4>
                        <p className="text-sm text-gray-600">{company.industry}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                      <span>{company.jobs} open jobs</span>
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4 text-yellow-500 fill-current" />
                        <span>{company.rating}</span>
                      </div>
                    </div>
                    
                    <button className="w-full px-4 py-2 border border-alx-red text-alx-red rounded-lg hover:bg-red-50 transition-colors">
                      View Jobs
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Career;