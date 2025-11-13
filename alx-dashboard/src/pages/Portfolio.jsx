import React, { useState } from 'react';
import {
  Eye, Star, GitBranch, ExternalLink, Play,
  Code2, Palette, Database, Globe, Smartphone,
  Users, Calendar, TrendingUp, Plus, Filter,
  Share2, Download, Edit3, Trash2
} from 'lucide-react';

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      id: 1,
      title: 'ALX Simple Shell',
      description: 'A custom UNIX command line interpreter with built-in commands and process management.',
      category: 'c',
      status: 'completed',
      technologies: ['C', 'Linux', 'System Calls'],
      demoUrl: 'https://example.com/simple-shell',
      repoUrl: 'https://github.com/haruna/simple-shell',
      stars: 24,
      forks: 8,
      views: 1560,
      lastUpdated: '2024-04-15',
      featured: true,
      images: ['/shell-1.jpg', '/shell-2.jpg']
    },
    {
      id: 2,
      title: 'AirBnB Clone',
      description: 'Full-stack web application replicating AirBnB functionality with database integration.',
      category: 'web',
      status: 'completed',
      technologies: ['Python', 'Flask', 'MySQL', 'HTML/CSS'],
      demoUrl: 'https://example.com/airbnb-clone',
      repoUrl: 'https://github.com/haruna/airbnb-clone',
      stars: 18,
      forks: 5,
      views: 890,
      lastUpdated: '2024-03-28',
      featured: true,
      images: ['/airbnb-1.jpg', '/airbnb-2.jpg']
    },
    {
      id: 3,
      title: 'E-commerce Platform',
      description: 'React-based e-commerce platform with shopping cart and payment integration.',
      category: 'frontend',
      status: 'in-progress',
      technologies: ['React', 'TypeScript', 'Stripe', 'Tailwind'],
      demoUrl: null,
      repoUrl: 'https://github.com/haruna/ecommerce-platform',
      stars: 12,
      forks: 3,
      views: 450,
      lastUpdated: '2024-04-18',
      featured: false,
      images: ['/ecommerce-1.jpg']
    }
  ];

  const categories = [
    { id: 'all', name: 'All Projects', count: projects.length },
    { id: 'c', name: 'C Projects', count: projects.filter(p => p.category === 'c').length },
    { id: 'web', name: 'Web Development', count: projects.filter(p => p.category === 'web').length },
    { id: 'frontend', name: 'Frontend', count: projects.filter(p => p.category === 'frontend').length },
    { id: 'backend', name: 'Backend', count: projects.filter(p => p.category === 'backend').length }
  ];

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'c': return Code2;
      case 'web': return Globe;
      case 'frontend': return Smartphone;
      case 'backend': return Database;
      default: return Palette;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Portfolio Projects</h1>
            <p className="text-gray-600 mt-1">Showcase your ALX projects and accomplishments</p>
          </div>
          <div className="flex items-center space-x-3">
            <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              <Share2 className="h-4 w-4" />
              <span>Share Portfolio</span>
            </button>
            <button className="flex items-center space-x-2 px-4 py-2 bg-alx-red text-white rounded-lg hover:bg-red-700 transition-colors">
              <Plus className="h-4 w-4" />
              <span>Add Project</span>
            </button>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Projects', value: projects.length, icon: Code2 },
          { label: 'GitHub Stars', value: projects.reduce((sum, p) => sum + p.stars, 0), icon: Star },
          { label: 'Project Views', value: projects.reduce((sum, p) => sum + p.views, 0), icon: Eye },
          { label: 'Forks', value: projects.reduce((sum, p) => sum + p.forks, 0), icon: GitBranch }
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

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Filters */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <h3 className="font-semibold text-gray-900 mb-4">Categories</h3>
            <div className="space-y-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveFilter(category.id)}
                  className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors ${
                    activeFilter === category.id
                      ? 'bg-alx-red text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <span>{category.name}</span>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    activeFilter === category.id
                      ? 'bg-white text-alx-red'
                      : 'bg-gray-200 text-gray-700'
                  }`}>
                    {category.count}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mt-6">
            <h3 className="font-semibold text-gray-900 mb-4">Portfolio Tools</h3>
            <div className="space-y-2">
              <button className="w-full flex items-center space-x-3 p-3 text-left border border-gray-200 rounded-lg hover:border-alx-red hover:bg-red-50 transition-colors">
                <Download className="h-4 w-4 text-gray-600" />
                <span>Export Portfolio PDF</span>
              </button>
              <button className="w-full flex items-center space-x-3 p-3 text-left border border-gray-200 rounded-lg hover:border-alx-red hover:bg-red-50 transition-colors">
                <Share2 className="h-4 w-4 text-gray-600" />
                <span>Generate Share Link</span>
              </button>
              <button className="w-full flex items-center space-x-3 p-3 text-left border border-gray-200 rounded-lg hover:border-alx-red hover:bg-red-50 transition-colors">
                <Eye className="h-4 w-4 text-gray-600" />
                <span>View Public Portfolio</span>
              </button>
            </div>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="lg:col-span-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects
              .filter(project => activeFilter === 'all' || project.category === activeFilter)
              .map((project) => {
                const CategoryIcon = getCategoryIcon(project.category);
                return (
                  <div
                    key={project.id}
                    className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
                  >
                    {/* Project Image/Header */}
                    <div className="h-48 bg-gradient-to-br from-blue-500 to-purple-600 relative">
                      {project.featured && (
                        <div className="absolute top-4 left-4 px-3 py-1 bg-yellow-500 text-white text-sm rounded-full">
                          Featured
                        </div>
                      )}
                      <div className="absolute bottom-4 left-4">
                        <div className="flex items-center space-x-2 text-white">
                          <CategoryIcon className="h-5 w-5" />
                          <span className="font-semibold">{project.title}</span>
                        </div>
                      </div>
                    </div>

                    {/* Project Content */}
                    <div className="p-6">
                      <p className="text-gray-600 mb-4 line-clamp-2">{project.description}</p>

                      {/* Technologies */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.technologies.map((tech, index) => (
                          <span
                            key={index}
                            className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Stats */}
                      <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                        <div className="flex items-center space-x-4">
                          <span className="flex items-center space-x-1">
                            <Star className="h-4 w-4" />
                            <span>{project.stars}</span>
                          </span>
                          <span className="flex items-center space-x-1">
                            <GitBranch className="h-4 w-4" />
                            <span>{project.forks}</span>
                          </span>
                          <span className="flex items-center space-x-1">
                            <Eye className="h-4 w-4" />
                            <span>{project.views}</span>
                          </span>
                        </div>
                        <span>Updated {new Date(project.lastUpdated).toLocaleDateString()}</span>
                      </div>

                      {/* Actions */}
                      <div className="flex space-x-2">
                        {project.demoUrl && (
                          <button
                            onClick={() => window.open(project.demoUrl, '_blank')}
                            className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 bg-alx-red text-white rounded-lg hover:bg-red-700 transition-colors"
                          >
                            <Play className="h-4 w-4" />
                            <span>Live Demo</span>
                          </button>
                        )}
                        <button
                          onClick={() => window.open(project.repoUrl, '_blank')}
                          className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                        >
                          <Code2 className="h-4 w-4" />
                          <span>Code</span>
                        </button>
                        <button
                          onClick={() => setSelectedProject(project)}
                          className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
          </div>

          {/* Empty State */}
          {projects.filter(project => activeFilter === 'all' || project.category === activeFilter).length === 0 && (
            <div className="text-center py-12">
              <Code2 className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No projects found</h3>
              <p className="text-gray-600">Add your first project to start building your portfolio</p>
            </div>
          )}
        </div>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">{selectedProject.title}</h2>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  ×
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Project Details */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-4">Project Overview</h3>
                  <p className="text-gray-700 mb-6">{selectedProject.description}</p>

                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Technologies Used</h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedProject.technologies.map((tech, index) => (
                          <span
                            key={index}
                            className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Project Status</h4>
                      <span className={`px-3 py-1 rounded-full text-sm ${
                        selectedProject.status === 'completed' 
                          ? 'bg-green-100 text-green-700' 
                          : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {selectedProject.status}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Project Links & Stats */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-4">Links & Statistics</h3>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center p-4 bg-gray-50 rounded-lg">
                        <div className="text-2xl font-bold text-alx-red">{selectedProject.stars}</div>
                        <div className="text-sm text-gray-600">GitHub Stars</div>
                      </div>
                      <div className="text-center p-4 bg-gray-50 rounded-lg">
                        <div className="text-2xl font-bold text-alx-red">{selectedProject.forks}</div>
                        <div className="text-sm text-gray-600">Forks</div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      {selectedProject.demoUrl && (
                        <a
                          href={selectedProject.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg hover:border-alx-red hover:bg-red-50 transition-colors"
                        >
                          <ExternalLink className="h-5 w-5 text-alx-red" />
                          <div>
                            <div className="font-medium text-gray-900">Live Demo</div>
                            <div className="text-sm text-gray-600">View deployed project</div>
                          </div>
                        </a>
                      )}
                      
                      <a
                        href={selectedProject.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg hover:border-alx-red hover:bg-red-50 transition-colors"
                      >
                        <Code2 className="h-5 w-5 text-alx-red" />
                        <div>
                          <div className="font-medium text-gray-900">Source Code</div>
                          <div className="text-sm text-gray-600">View on GitHub</div>
                        </div>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-3 pt-6 mt-6 border-t border-gray-200">
                <button className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 bg-alx-red text-white rounded-lg hover:bg-red-700 transition-colors">
                  <Edit3 className="h-4 w-4" />
                  <span>Edit Project</span>
                </button>
                <button className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                  <Share2 className="h-4 w-4" />
                  <span>Share Project</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Portfolio;