import React, { useState } from 'react';
import {
  CheckCircle, XCircle, Clock, Upload, Download,
  Play, Settings, FileText, Code2, AlertTriangle,
  Info, Copy, RotateCcw, Zap, Star
} from 'lucide-react';

const Checker = () => {
  const [activeProject, setActiveProject] = useState(null);
  const [checkResults, setCheckResults] = useState(null);
  const [isChecking, setIsChecking] = useState(false);

  const projects = [
    {
      id: 1,
      name: '0x16. Simple Shell',
      language: 'c',
      status: 'in-progress',
      lastChecked: '2024-04-18T14:30:00',
      requirements: ['Betty style', 'No memory leaks', 'Error handling']
    },
    {
      id: 2,
      name: '0x1D. Binary trees',
      language: 'c',
      status: 'completed',
      lastChecked: '2024-04-15T10:20:00',
      requirements: ['Proper traversal', 'Memory management', 'Edge cases']
    },
    {
      id: 3,
      name: 'AirBnB Clone - Web Static',
      language: 'html',
      status: 'completed',
      lastChecked: '2024-04-12T16:45:00',
      requirements: ['Responsive design', 'Semantic HTML', 'CSS organization']
    }
  ];

  const simulateCheck = (projectId) => {
    setIsChecking(true);
    setActiveProject(projectId);

    setTimeout(() => {
      setCheckResults({
        project: projects.find(p => p.id === projectId),
        timestamp: new Date(),
        overall: Math.random() > 0.3 ? 'passed' : 'failed',
        tests: [
          { name: 'Compilation', passed: true, details: 'Code compiles without errors' },
          { name: 'Betty Style', passed: Math.random() > 0.2, details: 'Code follows style guidelines' },
          { name: 'Memory Leaks', passed: Math.random() > 0.3, details: 'No memory leaks detected' },
          { name: 'Output Format', passed: Math.random() > 0.4, details: 'Output matches expected format' },
          { name: 'Edge Cases', passed: Math.random() > 0.5, details: 'Handles edge cases properly' }
        ],
        score: Math.floor(Math.random() * 40) + 60,
        feedback: [
          'Consider adding more comments for complex functions',
          'Great job on memory management!',
          'Watch out for potential buffer overflows'
        ]
      });
      setIsChecking(false);
    }, 3000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">ALX Checker</h1>
            <p className="text-gray-600 mt-1">Validate your projects against ALX requirements</p>
          </div>
          <div className="flex items-center space-x-3">
            <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              <Settings className="h-4 w-4" />
              <span>Settings</span>
            </button>
            <button className="flex items-center space-x-2 px-4 py-2 bg-alx-red text-white rounded-lg hover:bg-red-700 transition-colors">
              <Upload className="h-4 w-4" />
              <span>Upload Project</span>
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Projects List */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <h3 className="font-semibold text-gray-900 mb-4">Your Projects</h3>
            <div className="space-y-3">
              {projects.map((project) => (
                <div
                  key={project.id}
                  onClick={() => simulateCheck(project.id)}
                  className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                    activeProject === project.id
                      ? 'border-alx-red bg-red-50'
                      : 'border-gray-200 hover:border-alx-red hover:bg-red-50'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-gray-900">{project.name}</h4>
                    <span className={`px-2 py-1 text-xs rounded ${
                      project.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {project.status}
                    </span>
                  </div>
                  <div className="text-sm text-gray-600">
                    <div className="flex items-center space-x-1 mb-1">
                      <Code2 className="h-3 w-3" />
                      <span className="capitalize">{project.language}</span>
                    </div>
                    <div className="text-xs text-gray-500">
                      Last checked: {new Date(project.lastChecked).toLocaleDateString()}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Checker Results */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            {isChecking ? (
              <div className="text-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-alx-red mx-auto mb-4"></div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Running Checks...</h3>
                <p className="text-gray-600">Validating your code against ALX requirements</p>
              </div>
            ) : checkResults ? (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{checkResults.project.name}</h3>
                    <p className="text-gray-600">
                      Checked {checkResults.timestamp.toLocaleDateString()} at{' '}
                      {checkResults.timestamp.toLocaleTimeString()}
                    </p>
                  </div>
                  <div className={`flex items-center space-x-2 px-4 py-2 rounded-lg ${
                    checkResults.overall === 'passed'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-red-100 text-red-700'
                  }`}>
                    {checkResults.overall === 'passed' ? (
                      <CheckCircle className="h-5 w-5" />
                    ) : (
                      <XCircle className="h-5 w-5" />
                    )}
                    <span className="font-semibold">
                      {checkResults.overall === 'passed' ? 'PASSED' : 'NEEDS WORK'}
                    </span>
                  </div>
                </div>

                {/* Score */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-semibold text-gray-900">Overall Score</span>
                    <span className="text-2xl font-bold text-alx-red">{checkResults.score}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                    <div
                      className="bg-alx-red h-2 rounded-full transition-all duration-500"
                      style={{ width: `${checkResults.score}%` }}
                    ></div>
                  </div>
                </div>

                {/* Test Results */}
                <div>
                  <h4 className="font-semibold text-gray-900 mb-4">Test Results</h4>
                  <div className="space-y-3">
                    {checkResults.tests.map((test, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                        <div className="flex items-center space-x-3">
                          {test.passed ? (
                            <CheckCircle className="h-5 w-5 text-green-500" />
                          ) : (
                            <XCircle className="h-5 w-5 text-red-500" />
                          )}
                          <div>
                            <span className="font-medium text-gray-900">{test.name}</span>
                            <p className="text-sm text-gray-600">{test.details}</p>
                          </div>
                        </div>
                        {test.passed ? (
                          <span className="text-green-600 text-sm font-medium">PASS</span>
                        ) : (
                          <span className="text-red-600 text-sm font-medium">FAIL</span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Feedback */}
                <div>
                  <h4 className="font-semibold text-gray-900 mb-4 flex items-center">
                    <Info className="h-5 w-5 mr-2 text-blue-500" />
                    Feedback & Suggestions
                  </h4>
                  <div className="space-y-2">
                    {checkResults.feedback.map((item, index) => (
                      <div key={index} className="flex items-start space-x-2 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                        <AlertTriangle className="h-4 w-4 text-blue-600 mt-0.5" />
                        <span className="text-sm text-blue-700">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex space-x-3 pt-4 border-t border-gray-200">
                  <button className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 bg-alx-red text-white rounded-lg hover:bg-red-700 transition-colors">
                    <RotateCcw className="h-4 w-4" />
                    <span>Run Check Again</span>
                  </button>
                  <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                    <Download className="h-4 w-4" />
                    <span>Export Report</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center py-12">
                <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No Project Selected</h3>
                <p className="text-gray-600">Select a project from the list to run ALX checks</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Quick Check Tools */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Validation Tools</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[
            { name: 'Code Style Check', icon: FileText, description: 'Validate Betty style compliance' },
            { name: 'Memory Leak Detector', icon: Zap, description: 'Check for memory management issues' },
            { name: 'Output Validator', icon: CheckCircle, description: 'Compare output with requirements' },
            { name: 'Performance Test', icon: Star, description: 'Benchmark code performance' }
          ].map((tool, index) => (
            <button
              key={index}
              className="flex flex-col items-center p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-alx-red hover:bg-red-50 transition-colors text-center"
            >
              <tool.icon className="h-8 w-8 text-gray-400 mb-2" />
              <span className="font-medium text-gray-700">{tool.name}</span>
              <span className="text-sm text-gray-500 mt-1">{tool.description}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Checker;