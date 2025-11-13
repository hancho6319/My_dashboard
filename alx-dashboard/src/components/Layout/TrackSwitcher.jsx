import React from 'react';
import { Code2, Cpu, BookOpen, GraduationCap } from 'lucide-react';

const TrackSwitcher = ({ activeTrack, setActiveTrack }) => {
  return (
    <div className="bg-white border-b border-gray-200 px-6 py-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <GraduationCap className="h-5 w-5 text-red-500" />
            <span className="text-sm font-medium text-gray-700">Active Program:</span>
          </div>
          
          <div className="flex bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setActiveTrack('software')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-colors ${
                activeTrack === 'software'
                  ? 'bg-red-600 text-white shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Code2 className="h-4 w-4" />
              <span className="text-sm font-medium">Software Engineering</span>
            </button>
            
            <button
              onClick={() => setActiveTrack('eee')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-colors ${
                activeTrack === 'eee'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Cpu className="h-4 w-4" />
              <span className="text-sm font-medium">Electrical & Electronics</span>
            </button>
          </div>
        </div>

        <div className="flex items-center space-x-2 text-sm text-gray-500">
          <BookOpen className="h-4 w-4" />
          <span>ATBU Bauchi • Electronics Engineering</span>
        </div>
      </div>
    </div>
  );
};

export default TrackSwitcher;