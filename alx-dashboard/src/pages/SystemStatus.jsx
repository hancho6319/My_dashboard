import React, { useState, useEffect } from 'react';
import {
  Server, Wifi, Database, Cloud, Shield,
  AlertTriangle, CheckCircle, Clock, RefreshCw,
  Bell, Download, MessageCircle, Users, TrendingUp
} from 'lucide-react';

const SystemStatus = () => {
  const [systemStatus, setSystemStatus] = useState({});
  const [incidents, setIncidents] = useState([]);
  const [updates, setUpdates] = useState([]);

  useEffect(() => {
    // Simulate system status data
    setSystemStatus({
      overall: 'operational',
      components: [
        { name: 'Web Platform', status: 'operational', responseTime: '120ms' },
        { name: 'Code Sandbox', status: 'operational', responseTime: '85ms' },
        { name: 'Database', status: 'degraded', responseTime: '450ms' },
        { name: 'Authentication', status: 'operational', responseTime: '95ms' },
        { name: 'File Storage', status: 'maintenance', responseTime: 'N/A' }
      ],
      metrics: {
        uptime: '99.8%',
        activeUsers: 1248,
        responseTime: '156ms',
        errorRate: '0.2%'
      }
    });

    // Simulate incidents
    setIncidents([
      {
        id: 1,
        title: 'Database Performance Degradation',
        status: 'investigating',
        severity: 'medium',
        started: new Date('2024-04-18T14:30:00'),
        updates: [
          {
            time: new Date('2024-04-18T15:00:00'),
            message: 'Identified slow query patterns. Working on optimization.',
            status: 'investigating'
          }
        ]
      },
      {
        id: 2,
        title: 'File Storage Maintenance',
        status: 'maintenance',
        severity: 'low',
        started: new Date('2024-04-18T10:00:00'),
        updates: [
          {
            time: new Date('2024-04-18T10:00:00'),
            message: 'Scheduled maintenance for storage system upgrades.',
            status: 'maintenance'
          }
        ]
      }
    ]);

    // Simulate updates
    setUpdates([
      {
        id: 1,
        type: 'feature',
        title: 'New AI Code Assistant',
        description: 'Enhanced AI-powered code suggestions and debugging assistance',
        date: new Date('2024-04-15'),
        version: 'v2.3.0'
      },
      {
        id: 2,
        type: 'improvement',
        title: 'Performance Optimizations',
        description: 'Improved code execution speed and reduced memory usage',
        date: new Date('2024-04-10'),
        version: 'v2.2.1'
      }
    ]);
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case 'operational': return 'text-green-600 bg-green-100';
      case 'degraded': return 'text-yellow-600 bg-yellow-100';
      case 'maintenance': return 'text-blue-600 bg-blue-100';
      case 'outage': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'operational': return CheckCircle;
      case 'degraded': return AlertTriangle;
      case 'maintenance': return Clock;
      case 'outage': return AlertTriangle;
      default: return AlertTriangle;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">System Status</h1>
            <p className="text-gray-600 mt-1">Monitor platform health and recent updates</p>
          </div>
          <div className="flex items-center space-x-3">
            <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              <Bell className="h-4 w-4" />
              <span>Subscribe</span>
            </button>
            <button className="flex items-center space-x-2 px-4 py-2 bg-alx-red text-white rounded-lg hover:bg-red-700 transition-colors">
              <RefreshCw className="h-4 w-4" />
              <span>Refresh</span>
            </button>
          </div>
        </div>
      </div>

      {/* Overall Status */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-gray-900">System Status</h2>
            <p className="text-gray-600">All systems are {systemStatus.overall}</p>
          </div>
          <div className={`flex items-center space-x-2 px-4 py-2 rounded-lg ${
            systemStatus.overall === 'operational' 
              ? 'bg-green-100 text-green-700' 
              : 'bg-yellow-100 text-yellow-700'
          }`}>
            {systemStatus.overall === 'operational' ? (
              <CheckCircle className="h-5 w-5" />
            ) : (
              <AlertTriangle className="h-5 w-5" />
            )}
            <span className="font-semibold capitalize">{systemStatus.overall}</span>
          </div>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {systemStatus.metrics && Object.entries(systemStatus.metrics).map(([key, value], index) => (
            <div key={index} className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-2xl font-bold text-alx-red">{value}</div>
              <div className="text-sm text-gray-600 capitalize">{key.replace(/([A-Z])/g, ' $1')}</div>
            </div>
          ))}
        </div>

        {/* Component Status */}
        <div>
          <h3 className="font-semibold text-gray-900 mb-4">Component Status</h3>
          <div className="space-y-3">
            {systemStatus.components && systemStatus.components.map((component, index) => {
              const StatusIcon = getStatusIcon(component.status);
              return (
                <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <StatusIcon className={`h-5 w-5 ${
                      component.status === 'operational' ? 'text-green-500' :
                      component.status === 'degraded' ? 'text-yellow-500' :
                      'text-blue-500'
                    }`} />
                    <div>
                      <div className="font-medium text-gray-900">{component.name}</div>
                      <div className="text-sm text-gray-600">
                        Response time: {component.responseTime}
                      </div>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm capitalize ${getStatusColor(component.status)}`}>
                    {component.status}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Active Incidents */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Active Incidents</h3>
            <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm">
              {incidents.length} Active
            </span>
          </div>

          <div className="space-y-4">
            {incidents.map((incident) => (
              <div key={incident.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-medium text-gray-900">{incident.title}</h4>
                  <span className={`px-2 py-1 text-xs rounded ${
                    incident.severity === 'high' ? 'bg-red-100 text-red-700' :
                    incident.severity === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-blue-100 text-blue-700'
                  }`}>
                    {incident.severity}
                  </span>
                </div>

                <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
                  <span>Started: {incident.started.toLocaleDateString()}</span>
                  <span>Status: {incident.status}</span>
                </div>

                <div className="space-y-2">
                  {incident.updates.map((update, index) => (
                    <div key={index} className="flex items-start space-x-3 p-2 bg-gray-50 rounded">
                      <Clock className="h-4 w-4 text-gray-400 mt-0.5" />
                      <div>
                        <div className="text-sm text-gray-700">{update.message}</div>
                        <div className="text-xs text-gray-500 mt-1">
                          {update.time.toLocaleTimeString()}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {incidents.length === 0 && (
            <div className="text-center py-8">
              <CheckCircle className="h-12 w-12 text-green-400 mx-auto mb-4" />
              <p className="text-gray-600">No active incidents</p>
            </div>
          )}
        </div>

        {/* Recent Updates */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Recent Updates</h3>
            <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
              {updates.length} Updates
            </span>
          </div>

          <div className="space-y-4">
            {updates.map((update) => (
              <div key={update.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-gray-900">{update.title}</h4>
                  <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded">
                    {update.version}
                  </span>
                </div>
                
                <p className="text-sm text-gray-600 mb-3">{update.description}</p>
                
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>{update.date.toLocaleDateString()}</span>
                  <span className="capitalize">{update.type}</span>
                </div>
              </div>
            ))}
          </div>

          {updates.length === 0 && (
            <div className="text-center py-8">
              <Cloud className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">No recent updates</p>
            </div>
          )}
        </div>
      </div>

      {/* Maintenance Schedule */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Scheduled Maintenance</h3>
        <div className="space-y-4">
          {[
            {
              title: 'Database Optimization',
              schedule: 'April 25, 2024 • 2:00 AM - 4:00 AM UTC',
              impact: 'Low',
              description: 'Routine database performance optimization'
            },
            {
              title: 'Platform Security Update',
              schedule: 'May 1, 2024 • 12:00 AM - 1:00 AM UTC',
              impact: 'Medium',
              description: 'Security patches and vulnerability fixes'
            }
          ].map((maintenance, index) => (
            <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
              <div className="flex-1">
                <h4 className="font-medium text-gray-900">{maintenance.title}</h4>
                <p className="text-sm text-gray-600 mt-1">{maintenance.description}</p>
                <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500">
                  <span className="flex items-center space-x-1">
                    <Clock className="h-3 w-3" />
                    <span>{maintenance.schedule}</span>
                  </span>
                  <span className={`px-2 py-1 rounded ${
                    maintenance.impact === 'Low' ? 'bg-green-100 text-green-700' :
                    maintenance.impact === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    Impact: {maintenance.impact}
                  </span>
                </div>
              </div>
              <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm">
                Add to Calendar
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SystemStatus;