import React, { useState, useEffect } from 'react';
import { 
  Search, Filter, BookOpen, Code2, Database, Globe, Smartphone, 
  Zap, Cpu, FileText, Terminal, Rocket, Users, BarChart3, 
  CheckCircle, Clock, AlertCircle, Play, ExternalLink, 
  ChevronDown, ChevronUp, Menu, X, Grid, List
} from 'lucide-react';

const Projects = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMonth, setSelectedMonth] = useState('all');
  const [selectedTrack, setSelectedTrack] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [stats, setStats] = useState({
    total: 0,
    completed: 0,
    inProgress: 0,
    pending: 0,
    totalWeight: 0
  });

  // Complete ALX Curriculum Data based on your photos
  const curriculum = {
    foundations: [
      {
        month: 0,
        title: "Month 0 - Foundations",
        projects: [
          { id: '0x00-shell', name: '0x00. Shell, basics', type: 'shell', status: 'completed', weight: 1 },
          { id: '0x01-shell', name: '0x01. Shell, permissions', type: 'shell', status: 'completed', weight: 1 },
          { id: '0x02-shell', name: '0x02. Shell, I/O Redirections', type: 'shell', status: 'completed', weight: 1 },
          { id: '0x03-shell', name: '0x03. Shell, init files, variables', type: 'shell', status: 'completed', weight: 1 },
          { id: '0x00-c', name: '0x00. C - Hello, World', type: 'c', status: 'completed', weight: 1 },
          { id: '0x01-c', name: '0x01. C - Variables, if, else, while', type: 'c', status: 'completed', weight: 1 },
          { id: '0x02-c', name: '0x02. C - Functions, nested loops', type: 'c', status: 'completed', weight: 1 },
          { id: '0x03-c', name: '0x03. C - Debugging', type: 'c', status: 'completed', weight: 1 },
          { id: '0x04-c', name: '0x04. C - More functions, nested loops', type: 'c', status: 'completed', weight: 1 },
          { id: '0x05-c', name: '0x05. C - Pointers, arrays, strings', type: 'c', status: 'completed', weight: 1 },
          { id: '0x06-c', name: '0x06. C - More pointers, arrays, strings', type: 'c', status: 'completed', weight: 1 },
          { id: '0x07-c', name: '0x07. C - Even more pointers, arrays, strings', type: 'c', status: 'completed', weight: 1 }
        ]
      },
      {
        month: 1,
        title: "Month 1 - Advanced C",
        projects: [
          { id: '0x08-c', name: '0x08. C - Recursion', type: 'c', status: 'completed', weight: 1 },
          { id: '0x09-c', name: '0x09. C - Static libraries', type: 'c', status: 'completed', weight: 1 },
          { id: '0x0A-c', name: '0x0A. C - argc, argv', type: 'c', status: 'completed', weight: 1 },
          { id: '0x0B-c', name: '0x0B. C - malloc, free', type: 'c', status: 'completed', weight: 1 },
          { id: '0x0C-c', name: '0x0C. C - More malloc, free', type: 'c', status: 'completed', weight: 1 },
          { id: '0x0D-c', name: '0x0D. C - Preprocessor', type: 'c', status: 'completed', weight: 1 },
          { id: '0x0E-c', name: '0x0E. C - Structures, typedef', type: 'c', status: 'completed', weight: 1 },
          { id: '0x0F-c', name: '0x0F. C - Function pointers', type: 'c', status: 'completed', weight: 1 },
          { id: '0x10-c', name: '0x10. C - Variable functions', type: 'c', status: 'completed', weight: 1 },
          { id: '0x11-c', name: '0x11. C - printf (weight: 5)', type: 'c', status: 'in-progress', weight: 5 },
          { id: '0x12-c', name: '0x12. C - Singly linked lists', type: 'c', status: 'completed', weight: 1 },
          { id: '0x13-c', name: '0x13. C - More singly linked lists', type: 'c', status: 'completed', weight: 1 }
        ]
      },
      {
        month: 2,
        title: "Month 2 - System Programming",
        projects: [
          { id: '0x14-c', name: '0x14. C - Bit manipulation', type: 'c', status: 'completed', weight: 1 },
          { id: '0x15-c', name: '0x15. C - File I/O', type: 'c', status: 'completed', weight: 1 },
          { id: '0x16-c', name: '0x16. C - Simple Shell (weight: 10)', type: 'c', status: 'in-progress', weight: 10 }
        ]
      },
      {
        month: 3,
        title: "Month 3 - Python & Data Structures",
        projects: [
          { id: '0x00-py', name: '0x00. Python - Hello, World', type: 'python', status: 'completed', weight: 1 },
          { id: '0x01-py', name: '0x01. Python - if/else, loops, functions', type: 'python', status: 'completed', weight: 1 },
          { id: '0x02-py', name: '0x02. Python - import & modules', type: 'python', status: 'completed', weight: 1 },
          { id: '0x03-py', name: '0x03. Python - Data Structures: Lists, Tuples', type: 'python', status: 'completed', weight: 1 },
          { id: '0x04-py', name: '0x04. Python - More Data Structures: Set, Dictionary', type: 'python', status: 'completed', weight: 1 },
          { id: '0x17-c', name: '0x17. C - Doubly linked lists', type: 'c', status: 'completed', weight: 1 },
          { id: '0x18-c', name: '0x18. C - Dynamic libraries', type: 'c', status: 'completed', weight: 1 },
          { id: '0x19-c', name: '0x19. C - Stacks, Queues - LIFO, FIFO (weight: 2)', type: 'c', status: 'completed', weight: 2 },
          { id: '0x05-py', name: '0x05. Python - Exceptions', type: 'python', status: 'completed', weight: 1 },
          { id: '0x06-py', name: '0x06. Python - Classes and Objects', type: 'python', status: 'completed', weight: 1 }
        ]
      },
      {
        month: 4,
        title: "Month 4 - OOP & Algorithms",
        projects: [
          { id: '0x07-py', name: '0x07. Python - Test-driven development', type: 'python', status: 'completed', weight: 1 },
          { id: '0x08-py', name: '0x08. Python - More Classes and Objects', type: 'python', status: 'completed', weight: 1 },
          { id: '0x09-py', name: '0x09. Python - Everything is object', type: 'python', status: 'completed', weight: 1 },
          { id: '0x1A-c', name: '0x1A. C - Hash tables', type: 'c', status: 'completed', weight: 1 },
          { id: '0x0A-py', name: '0x0A. Python - Inheritance', type: 'python', status: 'completed', weight: 1 },
          { id: '0x0B-py', name: '0x0B. Python - Input/Output', type: 'python', status: 'completed', weight: 1 },
          { id: '0x0C-py', name: '0x0C. Python - Almost a circle', type: 'python', status: 'completed', weight: 1 },
          { id: '0x1B-c', name: '0x1B. C - Sorting algorithms & Big O (weight: 2)', type: 'c', status: 'completed', weight: 2 },
          { id: '0x04-bash', name: '0x04. Loops, conditions and parsing', type: 'shell', status: 'completed', weight: 1 },
          { id: '0x05-bash', name: '0x05. Processes and signals', type: 'shell', status: 'completed', weight: 1 }
        ]
      },
      {
        month: 5,
        title: "Month 5 - Networking & Databases",
        projects: [
          { id: '0x06-regex', name: '0x06. Regular expression', type: 'scripting', status: 'completed', weight: 1 },
          { id: '0x07-net', name: '0x07. Networking basics #0', type: 'networking', status: 'completed', weight: 1 },
          { id: '0x08-net', name: '0x08. Networking basics #1', type: 'networking', status: 'completed', weight: 1 },
          { id: '0x00-airbnb', name: '0x00. AirBnB clone - The console (weight: 5)', type: 'python', status: 'completed', weight: 5 },
          { id: '0x0D-sql', name: '0x0D. SQL - Introduction', type: 'database', status: 'completed', weight: 1 },
          { id: '0x0E-sql', name: '0x0E. SQL - More queries', type: 'database', status: 'completed', weight: 1 },
          { id: '0x01-airbnb', name: '0x01. AirBnB clone - Web static', type: 'web', status: 'completed', weight: 1 },
          { id: '0x1C-c', name: '0x1C. C - Makefiles', type: 'c', status: 'completed', weight: 1 },
          { id: '0x09-infra', name: '0x09. Web infrastructure design', type: 'devops', status: 'completed', weight: 1 },
          { id: '0x1D-c', name: '0x1D. C - Binary trees (weight: 5)', type: 'c', status: 'in-progress', weight: 5 }
        ]
      },
      {
        month: 6,
        title: "Month 6 - Web Development & JavaScript",
        projects: [
          { id: '0x12-js', name: '0x12. JavaScript - Warm-up', type: 'javascript', status: 'completed', weight: 1 },
          { id: '0x13-js', name: '0x13. JavaScript - Objects, Scopes, Closures', type: 'javascript', status: 'completed', weight: 1 },
          { id: '0x0F-py', name: '0x0F. Python - Object-relational mapping', type: 'python', status: 'completed', weight: 1 },
          { id: '0x02-airbnb', name: '0x02. Airbnb clone - MySQL (weight: 2)', type: 'web', status: 'completed', weight: 2 },
          { id: '0x0A-config', name: '0x0A. Configuration management', type: 'devops', status: 'completed', weight: 1 },
          { id: '0x0B-ssh', name: '0x0B. SSH', type: 'devops', status: 'completed', weight: 1 },
          { id: '0x0C-webserver', name: '0x0C. Web server', type: 'devops', status: 'completed', weight: 1 },
          { id: '0x0D-debug', name: '0x0D. Web stack debugging #0', type: 'devops', status: 'completed', weight: 1 },
          { id: '0x10-py-net', name: '0x10. Python - Network #0', type: 'python', status: 'completed', weight: 1 },
          { id: '0x11-py-net', name: '0x11. Python - Network #1', type: 'python', status: 'completed', weight: 1 },
          { id: '0x0F-loadbalancer', name: '0x0F. Load balancer', type: 'devops', status: 'completed', weight: 1 }
        ]
      },
      {
        month: 7,
        title: "Month 7 - Advanced Web & APIs",
        projects: [
          { id: '0x0E-debug', name: '0x0E. Web stack debugging #1', type: 'devops', status: 'completed', weight: 1 },
          { id: '0x03-airbnb', name: '0x03. AirBnB clone - Deploy static', type: 'web', status: 'completed', weight: 1 },
          { id: '0x10-ssl', name: '0x10. HTTPS SSL', type: 'security', status: 'completed', weight: 1 },
          { id: '0x1E-c', name: '0x1E. C - Search Algorithms', type: 'c', status: 'completed', weight: 1 },
          { id: '0x11-browser', name: '0x11. What happens when you type google.com', type: 'networking', status: 'completed', weight: 1 },
          { id: '0x13-firewall', name: '0x13. Firewall', type: 'security', status: 'completed', weight: 1 },
          { id: '0x12-debug', name: '0x12. Web stack debugging #2', type: 'devops', status: 'completed', weight: 1 },
          { id: '0x14-mysql', name: '0x14. MySQL', type: 'database', status: 'completed', weight: 1 },
          { id: '0x04-airbnb', name: '0x04. Airbnb clone - Web framework (weight: 2)', type: 'web', status: 'completed', weight: 2 },
          { id: '0x15-api', name: '0x15. API', type: 'api', status: 'completed', weight: 1 },
          { id: '0x14-js', name: '0x14. JavaScript - Web scraping', type: 'javascript', status: 'completed', weight: 1 },
          { id: '0x05-airbnb', name: '0x05. Airbnb clone - RESTful API (weight: 2)', type: 'web', status: 'completed', weight: 2 },
          { id: '0x15-js', name: '0x15. JavaScript - Web jQuery', type: 'javascript', status: 'completed', weight: 1 },
          { id: '0x06-airbnb', name: '0x06. Airbnb clone - Web dynamic (weight: 2)', type: 'web', status: 'in-progress', weight: 2 }
        ]
      },
      {
        month: 8,
        title: "Month 8 - Portfolio & Advanced Concepts",
        projects: [
          { id: '0x19-postmortem', name: '0x19. Postmortem', type: 'devops', status: 'completed', weight: 1 },
          { id: '0x16-api', name: '0x16. API advanced', type: 'api', status: 'completed', weight: 1 },
          { id: '0x17-debug', name: '0x17. Web stack debugging #3', type: 'devops', status: 'completed', weight: 1 },
          { id: '0x18-monitoring', name: '0x18. Webstack monitoring', type: 'devops', status: 'completed', weight: 1 },
          { id: '0x1A-server', name: '0x1A. Application server', type: 'devops', status: 'completed', weight: 1 },
          { id: '0x1B-debug', name: '0x1B. Web stack debugging #4', type: 'devops', status: 'completed', weight: 1 },
          { id: 'portfolio-1', name: 'Portfolio Project - Week 1 (weight: 3)', type: 'portfolio', status: 'completed', weight: 3 },
          { id: 'portfolio-2', name: 'Portfolio Project - Week 2 (weight: 3)', type: 'portfolio', status: 'completed', weight: 3 },
          { id: 'portfolio-3', name: 'Portfolio Project - Week 3 (weight: 3)', type: 'portfolio', status: 'completed', weight: 3 }
        ]
      }
    ],
    specialization: [
      {
        month: 0,
        title: "Frontend Specialization - Month 0",
        projects: [
          { id: '0x00-es6', name: '0x00. ES6 Basics', type: 'javascript', status: 'completed', weight: 1 },
          { id: '0x01-es6', name: '0x01. ES6 Promise', type: 'javascript', status: 'completed', weight: 1 },
          { id: '0x02-es6', name: '0x02. ES6 Classes', type: 'javascript', status: 'completed', weight: 1 },
          { id: '0x03-es6', name: '0x03. ES6 Data manipulation', type: 'javascript', status: 'completed', weight: 1 },
          { id: '0x04-ts', name: '0x04. TypeScript', type: 'typescript', status: 'completed', weight: 1 },
          { id: '0x00-webpack', name: '0x00. Webpack', type: 'build-tools', status: 'completed', weight: 1 }
        ]
      },
      {
        month: 1,
        title: "Frontend Specialization - Month 1",
        projects: [
          { id: '0x01-react', name: '0x01. React Intro', type: 'react', status: 'completed', weight: 1 },
          { id: '0x02-react', name: '0x02. React Props', type: 'react', status: 'completed', weight: 1 },
          { id: '0x05-react', name: '0x05. React State', type: 'react', status: 'completed', weight: 1 },
          { id: '0x06-react', name: '0x06. React Immutable', type: 'react', status: 'completed', weight: 1 },
          { id: '0x07-react', name: '0x07. React Redux Action Creator', type: 'react', status: 'completed', weight: 1 },
          { id: '0x08-react', name: '0x08. React Redux Reducer Selector', type: 'react', status: 'completed', weight: 1 },
          { id: '0x09-react', name: '0x09. React Redux Connectors', type: 'react', status: 'in-progress', weight: 1 },
          { id: 'chrome-dev-tools', name: 'Chrome DevTools Mastery', type: 'tools', status: 'completed', weight: 1 },
          { id: 'react-native-intro', name: 'React Native Introduction', type: 'react-native', status: 'completed', weight: 1 }
        ]
      },
      {
        month: 2,
        title: "Frontend Specialization - Month 2",
        projects: [
          { id: '0x01-lockboxes', name: '0x01. Lockboxes', type: 'algorithms', status: 'completed', weight: 1 },
          { id: '0x02-operations', name: '0x02. Minimum Operations', type: 'algorithms', status: 'completed', weight: 1 },
          { id: '0x03-logparsing', name: '0x03. Log Parsing', type: 'algorithms', status: 'completed', weight: 1 },
          { id: '0x04-utf8', name: '0x04. UTF8 Validation', type: 'algorithms', status: 'completed', weight: 1 },
          { id: '0x05-nqueens', name: '0x05. Nqueens', type: 'algorithms', status: 'completed', weight: 1 },
          { id: '0x06-starwars', name: '0x06. Starwars API', type: 'api', status: 'completed', weight: 1 },
          { id: '0x07-matrix', name: '0x07. Rotate 2D Matrix', type: 'algorithms', status: 'completed', weight: 1 },
          { id: '0x08-change', name: '0x08. Making Change', type: 'algorithms', status: 'completed', weight: 1 },
          { id: '0x09-perimeter', name: '0x09. Island Perimeter', type: 'algorithms', status: 'completed', weight: 1 },
          { id: 'ecommerce-project', name: 'E-commerce Portfolio Project', type: 'portfolio', status: 'in-progress', weight: 5 },
          { id: 'react-native-advanced', name: 'React Native Advanced', type: 'react-native', status: 'in-progress', weight: 2 },
          { id: 'chrome-dev-advanced', name: 'Chrome DevTools Advanced', type: 'tools', status: 'completed', weight: 1 }
        ]
      }
    ]
  };

  // Calculate statistics
  useEffect(() => {
    const allProjects = [
      ...curriculum.foundations.flatMap(month => month.projects),
      ...curriculum.specialization.flatMap(month => month.projects)
    ];

    const completed = allProjects.filter(p => p.status === 'completed').length;
    const inProgress = allProjects.filter(p => p.status === 'in-progress').length;
    const totalWeight = allProjects.reduce((sum, project) => sum + project.weight, 0);

    setStats({
      total: allProjects.length,
      completed,
      inProgress,
      pending: allProjects.length - completed - inProgress,
      totalWeight
    });
  }, []);

  const getTypeIcon = (type) => {
    const icons = {
      'c': <Code2 className="h-4 w-4" />,
      'python': <BookOpen className="h-4 w-4" />,
      'javascript': <Zap className="h-4 w-4" />,
      'react': <Smartphone className="h-4 w-4" />,
      'react-native': <Smartphone className="h-4 w-4" />,
      'database': <Database className="h-4 w-4" />,
      'web': <Globe className="h-4 w-4" />,
      'networking': <Cpu className="h-4 w-4" />,
      'devops': <Rocket className="h-4 w-4" />,
      'api': <Code2 className="h-4 w-4" />,
      'security': <AlertCircle className="h-4 w-4" />,
      'portfolio': <Users className="h-4 w-4" />,
      'algorithms': <BarChart3 className="h-4 w-4" />,
      'typescript': <FileText className="h-4 w-4" />,
      'build-tools': <Terminal className="h-4 w-4" />,
      'tools': <Terminal className="h-4 w-4" />,
      'shell': <Terminal className="h-4 w-4" />,
      'scripting': <FileText className="h-4 w-4" />
    };
    return icons[type] || <Code2 className="h-4 w-4" />;
  };

  const getTypeColor = (type) => {
    const colors = {
      'c': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
      'python': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      'javascript': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
      'react': 'bg-cyan-100 text-cyan-800 dark:bg-cyan-900 dark:text-cyan-200',
      'react-native': 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
      'shell': 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200',
      'web': 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
      'database': 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
      'networking': 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200',
      'devops': 'bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200',
      'api': 'bg-teal-100 text-teal-800 dark:bg-teal-900 dark:text-teal-200',
      'security': 'bg-rose-100 text-rose-800 dark:bg-rose-900 dark:text-rose-200',
      'portfolio': 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200',
      'algorithms': 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200',
      'typescript': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
      'build-tools': 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200',
      'tools': 'bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-200',
      'scripting': 'bg-lime-100 text-lime-800 dark:bg-lime-900 dark:text-lime-200'
    };
    return colors[type] || 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
  };

  const getStatusColor = (status) => {
    return status === 'completed' 
      ? 'bg-green-100 text-green-800 border-green-200 dark:bg-green-900 dark:text-green-200 dark:border-green-700'
      : status === 'in-progress'
      ? 'bg-orange-100 text-orange-800 border-orange-200 dark:bg-orange-900 dark:text-orange-200 dark:border-orange-700'
      : 'bg-gray-100 text-gray-800 border-gray-200 dark:bg-gray-700 dark:text-gray-200 dark:border-gray-600';
  };

  const allProjects = [
    ...curriculum.foundations.flatMap(month => month.projects),
    ...curriculum.specialization.flatMap(month => month.projects)
  ];

  const filteredProjects = allProjects.filter(project => {
    const matchesSearch = project.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesMonth = selectedMonth === 'all' || 
      (selectedMonth === 'foundations' && curriculum.foundations.some(m => m.projects.includes(project))) ||
      (selectedMonth === 'specialization' && curriculum.specialization.some(m => m.projects.includes(project))) ||
      (curriculum.foundations[selectedMonth]?.projects.includes(project)) ||
      (curriculum.specialization[selectedMonth]?.projects.includes(project));
    const matchesTrack = selectedTrack === 'all' || project.type === selectedTrack;
    const matchesStatus = selectedStatus === 'all' || project.status === selectedStatus;
    
    return matchesSearch && matchesMonth && matchesTrack && matchesStatus;
  });

  const handleProjectClick = (projectId) => {
    // For now, just show an alert. Later this will navigate to project details
    alert(`Opening project: ${projectId}\n\nThis will navigate to the project details page when implemented.`);
  };

  return (
    <div className="space-y-6 p-4 lg:p-6">
      {/* Header with Stats */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between">
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">ALX Curriculum</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Complete Software Engineering Program - Foundations & Frontend Specialization
            </p>
          </div>
          <div className="mt-4 lg:mt-0 grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-alx-red">{stats.total}</div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Total Projects</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{stats.completed}</div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Completed</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">{stats.inProgress}</div>
              <div className="text-sm text-gray-500 dark:text-gray-400">In Progress</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-600">{stats.totalWeight}</div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Total Points</div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters Section */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        {/* Mobile Filter Toggle */}
        <div className="lg:hidden flex items-center justify-between mb-4">
          <button
            onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
            className="flex items-center space-x-2 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300"
          >
            <Filter className="h-5 w-5" />
            <span>Filters</span>
            {mobileFiltersOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
          
          {/* View Mode Toggle */}
          <div className="flex border border-gray-300 dark:border-gray-600 rounded-lg">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 ${viewMode === 'grid' ? 'bg-alx-red text-white' : 'text-gray-600 dark:text-gray-400'}`}
            >
              <Grid className="h-4 w-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 ${viewMode === 'list' ? 'bg-alx-red text-white' : 'text-gray-600 dark:text-gray-400'}`}
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className={`${mobileFiltersOpen ? 'block' : 'hidden'} lg:block`}>
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
            {/* Search */}
            <div className="lg:col-span-2 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search projects..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-alx-red focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>

            {/* Month Filter */}
            <select
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-alx-red focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            >
              <option value="all">All Months</option>
              <optgroup label="Foundations">
                {curriculum.foundations.map(month => (
                  <option key={month.month} value={month.month}>
                    Month {month.month}
                  </option>
                ))}
              </optgroup>
              <optgroup label="Specialization">
                {curriculum.specialization.map(month => (
                  <option key={`spec-${month.month}`} value={month.month}>
                    Spec Month {month.month}
                  </option>
                ))}
              </optgroup>
            </select>

            {/* Track Filter */}
            <select
              value={selectedTrack}
              onChange={(e) => setSelectedTrack(e.target.value)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-alx-red focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            >
              <option value="all">All Tracks</option>
              <option value="c">C Programming</option>
              <option value="python">Python</option>
              <option value="javascript">JavaScript</option>
              <option value="react">React.js</option>
              <option value="react-native">React Native</option>
              <option value="web">Web Development</option>
              <option value="database">Database</option>
              <option value="networking">Networking</option>
              <option value="devops">DevOps</option>
            </select>

            {/* Status Filter */}
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-alx-red focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            >
              <option value="all">All Status</option>
              <option value="completed">Completed</option>
              <option value="in-progress">In Progress</option>
              <option value="pending">Pending</option>
            </select>
          </div>

          {/* Desktop View Mode Toggle */}
          <div className="hidden lg:flex justify-end mt-4">
            <div className="flex border border-gray-300 dark:border-gray-600 rounded-lg">
              <button
                onClick={() => setViewMode('grid')}
                className={`flex items-center space-x-2 px-3 py-2 ${
                  viewMode === 'grid' 
                    ? 'bg-alx-red text-white' 
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700'
                }`}
              >
                <Grid className="h-4 w-4" />
                <span>Grid</span>
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`flex items-center space-x-2 px-3 py-2 ${
                  viewMode === 'list' 
                    ? 'bg-alx-red text-white' 
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700'
                }`}
              >
                <List className="h-4 w-4" />
                <span>List</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Projects Grid/List View */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg lg:text-xl font-semibold text-gray-900 dark:text-white">
            All Projects <span className="text-alx-red">({filteredProjects.length})</span>
          </h2>
          <div className="text-sm text-gray-500 dark:text-gray-400">
            Showing {filteredProjects.length} of {stats.total} projects
          </div>
        </div>

        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredProjects.map(project => (
              <div
                key={project.id}
                onClick={() => handleProjectClick(project.id)}
                className="border border-gray-200 dark:border-gray-600 rounded-lg p-4 hover:shadow-md transition-all duration-200 hover:border-alx-red cursor-pointer bg-white dark:bg-gray-800 group"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    <span className={`inline-flex items-center p-2 rounded-full ${getTypeColor(project.type)}`}>
                      {getTypeIcon(project.type)}
                    </span>
                    <div>
                      <h3 className="font-medium text-gray-900 dark:text-white text-sm leading-tight group-hover:text-alx-red transition-colors">
                        {project.name}
                      </h3>
                      <p className="text-xs text-gray-500 dark:text-gray-400 capitalize mt-1">{project.type}</p>
                    </div>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(project.status)}`}>
                    {project.status === 'completed' ? '✓' : project.status === 'in-progress' ? '⟳' : '○'}
                  </span>
                </div>
                
                {project.weight > 1 && (
                  <div className="flex justify-between items-center mt-4 pt-3 border-t border-gray-100 dark:border-gray-700">
                    <span className="text-xs text-gray-500 dark:text-gray-400">Weight</span>
                    <span className="text-xs bg-alx-red text-white px-2 py-1 rounded">
                      {project.weight} points
                    </span>
                  </div>
                )}
                
                <div className="mt-4 flex space-x-2">
                  <button className="flex-1 bg-alx-red text-white text-sm py-2 px-3 rounded hover:bg-red-700 transition-colors flex items-center justify-center space-x-1">
                    <Play className="h-3 w-3" />
                    <span>Open</span>
                  </button>
                  <button className="flex-1 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 text-sm py-2 px-3 rounded hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors flex items-center justify-center space-x-1">
                    <ExternalLink className="h-3 w-3" />
                    <span>Resources</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* List View */
          <div className="space-y-3">
            {filteredProjects.map(project => (
              <div
                key={project.id}
                onClick={() => handleProjectClick(project.id)}
                className="border border-gray-200 dark:border-gray-600 rounded-lg p-4 hover:shadow-md transition-all duration-200 hover:border-alx-red cursor-pointer bg-white dark:bg-gray-800 group"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <span className={`inline-flex items-center p-3 rounded-full ${getTypeColor(project.type)}`}>
                      {getTypeIcon(project.type)}
                    </span>
                    <div>
                      <h3 className="font-medium text-gray-900 dark:text-white group-hover:text-alx-red transition-colors">
                        {project.name}
                      </h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400 capitalize">{project.type}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    {project.weight > 1 && (
                      <span className="text-sm bg-alx-red text-white px-3 py-1 rounded">
                        {project.weight} points
                      </span>
                    )}
                    <span className={`text-sm px-3 py-1 rounded-full ${getStatusColor(project.status)}`}>
                      {project.status === 'completed' ? 'Completed' : project.status === 'in-progress' ? 'In Progress' : 'Pending'}
                    </span>
                    <div className="flex space-x-2">
                      <button className="p-2 bg-alx-red text-white rounded hover:bg-red-700 transition-colors">
                        <Play className="h-4 w-4" />
                      </button>
                      <button className="p-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                        <ExternalLink className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {filteredProjects.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 dark:text-gray-500 mb-4">
              <Search className="h-12 w-12 mx-auto" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No projects found</h3>
            <p className="text-gray-500 dark:text-gray-400">
              Try adjusting your search or filters to find what you're looking for.
            </p>
          </div>
        )}
      </div>

      {/* Curriculum Overview Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Foundations Track */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg lg:text-xl font-semibold text-gray-900 dark:text-white">
              Foundations Track <span className="text-alx-red">(Months 0-8)</span>
            </h2>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              {curriculum.foundations.flatMap(m => m.projects).length} projects
            </div>
          </div>
          <div className="space-y-4 max-h-96 overflow-y-auto">
            {curriculum.foundations.map(month => (
              <div key={month.month} className="border border-gray-200 dark:border-gray-600 rounded-lg p-4 bg-gray-50 dark:bg-gray-900">
                <h3 className="font-medium text-gray-900 dark:text-white mb-3">{month.title}</h3>
                <div className="space-y-2">
                  {month.projects.map(project => (
                    <div
                      key={project.id}
                      onClick={() => handleProjectClick(project.id)}
                      className="flex items-center justify-between p-2 hover:bg-white dark:hover:bg-gray-800 rounded cursor-pointer transition-colors"
                    >
                      <div className="flex items-center space-x-3">
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(project.type)}`}>
                          {getTypeIcon(project.type)}
                        </span>
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{project.name}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        {project.weight > 1 && (
                          <span className="text-xs bg-alx-red text-white px-2 py-1 rounded">
                            {project.weight}
                          </span>
                        )}
                        <span className={`text-xs px-2 py-1 rounded border ${getStatusColor(project.status)}`}>
                          {project.status === 'completed' ? '✓' : project.status === 'in-progress' ? '⟳' : '○'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Specialization Track */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg lg:text-xl font-semibold text-gray-900 dark:text-white">
              Frontend Specialization <span className="text-alx-red">(Months 0-2)</span>
            </h2>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              {curriculum.specialization.flatMap(m => m.projects).length} projects
            </div>
          </div>
          <div className="space-y-4 max-h-96 overflow-y-auto">
            {curriculum.specialization.map(month => (
              <div key={month.month} className="border border-gray-200 dark:border-gray-600 rounded-lg p-4 bg-gray-50 dark:bg-gray-900">
                <h3 className="font-medium text-gray-900 dark:text-white mb-3">{month.title}</h3>
                <div className="space-y-2">
                  {month.projects.map(project => (
                    <div
                      key={project.id}
                      onClick={() => handleProjectClick(project.id)}
                      className="flex items-center justify-between p-2 hover:bg-white dark:hover:bg-gray-800 rounded cursor-pointer transition-colors"
                    >
                      <div className="flex items-center space-x-3">
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(project.type)}`}>
                          {getTypeIcon(project.type)}
                        </span>
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{project.name}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        {project.weight > 1 && (
                          <span className="text-xs bg-alx-red text-white px-2 py-1 rounded">
                            {project.weight}
                          </span>
                        )}
                        <span className={`text-xs px-2 py-1 rounded border ${getStatusColor(project.status)}`}>
                          {project.status === 'completed' ? '✓' : project.status === 'in-progress' ? '⟳' : '○'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Projects;