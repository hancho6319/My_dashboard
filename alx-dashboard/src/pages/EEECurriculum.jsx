import React, { useState } from 'react';
import {
  BookOpen, Calculator, Cpu, CircuitBoard,
  Wifi, Satellite, Zap, Settings, 
  Code, Database, Network, CheckCircle, Clock, 
  Play, Download, Star, BarChart3, Users, 
  Target, Award, Gauge
} from 'lucide-react';

const EEECurriculum = () => {
  const [activeYear, setActiveYear] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');

  // Complete 3-year EEE Curriculum (ATBU Bauchi - Electronics Option)
  const curriculum = {
    year1: [
      {
        month: 1,
        title: "Month 1 - Foundation Engineering",
        courses: [
          { code: "MTH 101", name: "Engineering Mathematics I", credits: 3, status: "completed", topics: ["Algebra", "Calculus", "Trigonometry"] },
          { code: "PHY 101", name: "Engineering Physics", credits: 3, status: "completed", topics: ["Mechanics", "Thermodynamics", "Waves"] },
          { code: "CHM 101", name: "Engineering Chemistry", credits: 2, status: "completed", topics: ["Atomic Structure", "Chemical Bonding", "Electrochemistry"] },
          { code: "ENG 101", name: "Technical Drawing", credits: 2, status: "completed", topics: ["Engineering Drawing", "CAD Basics", "Schematics"] }
        ]
      },
      {
        month: 2,
        title: "Month 2 - Basic Engineering Principles",
        courses: [
          { code: "CSC 101", name: "Introduction to Programming", credits: 3, status: "completed", topics: ["Python", "Algorithms", "Problem Solving"] },
          { code: "ENG 102", name: "Engineering Mechanics", credits: 3, status: "completed", topics: ["Statics", "Dynamics", "Forces"] },
          { code: "EEE 101", name: "Electrical Circuits I", credits: 4, status: "completed", topics: ["DC Circuits", "Ohm's Law", "Network Theorems"] }
        ]
      },
      {
        month: 3,
        title: "Month 3 - Workshop & Materials",
        courses: [
          { code: "ENG 103", name: "Engineering Workshop", credits: 2, status: "completed", topics: ["Machining", "Welding", "Fabrication"] },
          { code: "MTH 102", name: "Engineering Mathematics II", credits: 3, status: "completed", topics: ["Complex Numbers", "Matrices", "Differential Equations"] },
          { code: "GEO 101", name: "Engineering Geology", credits: 2, status: "completed", topics: ["Earth Materials", "Geological Structures", "Site Investigation"] }
        ]
      },
      {
        month: 4,
        title: "Month 4 - Thermodynamics & Programming",
        courses: [
          { code: "ENG 104", name: "Engineering Thermodynamics", credits: 3, status: "completed", topics: ["Laws of Thermodynamics", "Heat Transfer", "Entropy"] },
          { code: "CSC 102", name: "Computer Programming", credits: 3, status: "completed", topics: ["C Programming", "Data Structures", "File Handling"] },
          { code: "EEE 102", name: "Electrical Engineering Materials", credits: 3, status: "completed", topics: ["Conductors", "Semiconductors", "Insulators"] }
        ]
      },
      {
        month: 5,
        title: "Month 5 - Advanced Mathematics",
        courses: [
          { code: "MTH 201", name: "Engineering Mathematics III", credits: 3, status: "completed", topics: ["Vector Calculus", "Fourier Series", "Complex Analysis"] },
          { code: "EEE 201", name: "Electrical Circuits II", credits: 4, status: "completed", topics: ["AC Circuits", "Power Analysis", "Three-Phase Systems"] },
          { code: "EEE 203", name: "Electronics I", credits: 4, status: "completed", topics: ["Diodes", "Transistors", "Amplifiers"] }
        ]
      },
      {
        month: 6,
        title: "Month 6 - Electromagnetics & Analysis",
        courses: [
          { code: "EEE 205", name: "Electromagnetic Fields", credits: 3, status: "completed", topics: ["Electrostatics", "Magnetostatics", "Maxwell's Equations"] },
          { code: "MTH 202", name: "Engineering Analysis", credits: 3, status: "completed", topics: ["Numerical Methods", "Optimization", "Statistical Analysis"] },
          { code: "EEE 207", name: "Measurements & Instrumentation", credits: 3, status: "completed", topics: ["Sensors", "Transducers", "Measurement Systems"] }
        ]
      },
      {
        month: 7,
        title: "Month 7 - Electrical Machines",
        courses: [
          { code: "EEE 209", name: "Electrical Machines I", credits: 4, status: "completed", topics: ["Transformers", "DC Machines", "AC Machines"] },
          { code: "EEE 211", name: "Digital Electronics", credits: 3, status: "completed", topics: ["Logic Gates", "Boolean Algebra", "Combinational Circuits"] },
          { code: "EEE 213", name: "Signals & Systems", credits: 3, status: "completed", topics: ["Signal Analysis", "System Response", "Fourier Transform"] }
        ]
      },
      {
        month: 8,
        title: "Month 8 - Power Systems & Control",
        courses: [
          { code: "EEE 215", name: "Electrical Power Systems I", credits: 3, status: "completed", topics: ["Power Generation", "Transmission", "Distribution"] },
          { code: "EEE 217", name: "Control Systems I", credits: 3, status: "completed", topics: ["System Modeling", "Feedback Control", "Stability Analysis"] },
          { code: "MTH 203", name: "Numerical Methods", credits: 3, status: "completed", topics: ["Root Finding", "Interpolation", "Differential Equations"] }
        ]
      },
      {
        month: 9,
        title: "Month 9 - Advanced Electronics",
        courses: [
          { code: "EEE 301", name: "Electronics II", credits: 4, status: "completed", topics: ["OP-Amps", "Filters", "Oscillators"] },
          { code: "EEE 303", name: "Electrical Machines II", credits: 4, status: "completed", topics: ["Synchronous Machines", "Induction Motors", "Special Machines"] },
          { code: "EEE 305", name: "Power Systems II", credits: 3, status: "completed", topics: ["Power Flow", "Fault Analysis", "System Protection"] }
        ]
      },
      {
        month: 10,
        title: "Month 10 - Communication Systems",
        courses: [
          { code: "EEE 307", name: "Communication Systems", credits: 3, status: "completed", topics: ["Modulation", "Demodulation", "Noise Analysis"] },
          { code: "EEE 309", name: "Microprocessor Systems", credits: 4, status: "completed", topics: ["8085/8086", "Assembly Language", "Interfacing"] },
          { code: "EEE 311", name: "Control Systems II", credits: 3, status: "completed", topics: ["State Space", "Digital Control", "PID Control"] }
        ]
      },
      {
        month: 11,
        title: "Month 11 - Power Electronics",
        courses: [
          { code: "EEE 313", name: "Power Electronics", credits: 4, status: "completed", topics: ["Power Devices", "Converters", "Inverters"] },
          { code: "ENG 301", name: "Engineering Management", credits: 2, status: "completed", topics: ["Project Management", "Engineering Economics", "Quality Control"] },
          { code: "EEE 315", name: "Electrical Installation", credits: 2, status: "completed", topics: ["Wiring Systems", "Safety Codes", "Load Calculation"] }
        ]
      },
      {
        month: 12,
        title: "Month 12 - Semiconductor Devices",
        courses: [
          { code: "EEE 317", name: "Semiconductor Devices", credits: 3, status: "completed", topics: ["PN Junction", "MOSFET", "BJT Physics"] },
          { code: "EEE 319", name: "Electrical Engineering Design", credits: 3, status: "completed", topics: ["Design Process", "Prototyping", "Testing"] },
          { code: "IND 301", name: "Industrial Training I", credits: 3, status: "completed", topics: ["Industry Exposure", "Practical Skills", "Professional Development"] }
        ]
      }
    ],
    year2: [
      {
        month: 13,
        title: "Month 13 - Digital Signal Processing",
        courses: [
          { code: "EEE 401", name: "Digital Signal Processing", credits: 4, status: "in-progress", topics: ["Digital Filters", "FFT", "Z-Transform"] },
          { code: "EEE 403", name: "VLSI Design", credits: 4, status: "in-progress", topics: ["CMOS Design", "Layout", "Fabrication"] },
          { code: "EEE 405", name: "Microwave Engineering", credits: 3, status: "in-progress", topics: ["Waveguides", "Microwave Devices", "Antennas"] }
        ]
      },
      {
        month: 14,
        title: "Month 14 - Optical Communications",
        courses: [
          { code: "EEE 407", name: "Optical Communications", credits: 3, status: "in-progress", topics: ["Fiber Optics", "Optical Sources", "Detectors"] },
          { code: "EEE 409", name: "Embedded Systems", credits: 4, status: "in-progress", topics: ["Microcontrollers", "RTOS", "Embedded C"] },
          { code: "EEE 411", name: "Analog Integrated Circuits", credits: 3, status: "in-progress", topics: ["IC Design", "Analog Layout", "Testing"] }
        ]
      },
      {
        month: 15,
        title: "Month 15 - Wireless Communications",
        courses: [
          { code: "EEE 413", name: "Wireless Communications", credits: 3, status: "in-progress", topics: ["Wireless Systems", "Cellular Networks", "Propagation"] },
          { code: "EEE 415", name: "Digital System Design", credits: 4, status: "in-progress", topics: ["FPGA", "VHDL", "Digital Design"] },
          { code: "EEE 417", name: "RF Circuit Design", credits: 3, status: "in-progress", topics: ["RF Amplifiers", "Mixers", "Oscillators"] }
        ]
      },
      {
        month: 16,
        title: "Month 16 - Industrial Electronics",
        courses: [
          { code: "EEE 419", name: "Industrial Electronics", credits: 3, status: "in-progress", topics: ["Power Control", "Motor Drives", "Industrial Systems"] },
          { code: "ENG 401", name: "Project Management", credits: 2, status: "in-progress", topics: ["Agile Methods", "Risk Management", "Budgeting"] },
          { code: "IND 401", name: "Industrial Training II", credits: 3, status: "in-progress", topics: ["Advanced Training", "Specialization", "Industry Projects"] }
        ]
      },
      {
        month: 17,
        title: "Month 17 - Power System Protection",
        courses: [
          { code: "EEE 501", name: "Power System Protection", credits: 3, status: "pending", topics: ["Protection Relays", "Circuit Breakers", "Coordination"] },
          { code: "EEE 503", name: "Control System Design", credits: 3, status: "pending", topics: ["Modern Control", "Optimal Control", "Robust Control"] },
          { code: "EEE 505", name: "Communication Networks", credits: 3, status: "pending", topics: ["Network Protocols", "LAN/WAN", "Internet Technologies"] }
        ]
      },
      {
        month: 18,
        title: "Month 18 - Advanced Digital Systems",
        courses: [
          { code: "EEE 507", name: "Advanced Digital Systems", credits: 4, status: "pending", topics: ["Advanced FPGA", "SoC Design", "Hardware Security"] },
          { code: "EEE 509", name: "Project I (Research)", credits: 4, status: "pending", topics: ["Literature Review", "Proposal", "Research Methodology"] },
          { code: "EEE 511", name: "Renewable Energy Systems", credits: 3, status: "pending", topics: ["Solar Power", "Wind Energy", "Energy Storage"] }
        ]
      },
      {
        month: 19,
        title: "Month 19 - Industrial Automation",
        courses: [
          { code: "EEE 513", name: "Industrial Automation", credits: 3, status: "pending", topics: ["PLC Programming", "SCADA", "Industrial Networks"] },
          { code: "ENG 501", name: "Professional Ethics", credits: 2, status: "pending", topics: ["Engineering Ethics", "Professional Conduct", "Social Responsibility"] },
          { code: "EEE 515", name: "Project II (Implementation)", credits: 4, status: "pending", topics: ["System Implementation", "Testing", "Documentation"] }
        ]
      },
      {
        month: 20,
        title: "Month 20 - Entrepreneurship",
        courses: [
          { code: "ENT 501", name: "Entrepreneurship", credits: 2, status: "pending", topics: ["Business Planning", "Startup Management", "Funding"] },
          { code: "EEE 517", name: "Advanced Topics in Electronics", credits: 3, status: "pending", topics: ["Emerging Technologies", "Research Trends", "Innovations"] },
          { code: "EEE 519", name: "System Integration", credits: 3, status: "pending", topics: ["System Design", "Integration Methods", "Validation"] }
        ]
      },
      {
        month: 21,
        title: "Month 21 - Advanced Power Systems",
        courses: [
          { code: "EEE 521", name: "Power Quality", credits: 3, status: "pending", topics: ["Harmonics", "Power Factor", "Voltage Stability"] },
          { code: "EEE 523", name: "Smart Grid Technologies", credits: 3, status: "pending", topics: ["Smart Meters", "Grid Automation", "Energy Management"] },
          { code: "EEE 525", name: "High Voltage Engineering", credits: 3, status: "pending", topics: ["Insulation", "Breakdown", "Testing"] }
        ]
      },
      {
        month: 22,
        title: "Month 22 - Advanced Communications",
        courses: [
          { code: "EEE 527", name: "Satellite Communications", credits: 3, status: "pending", topics: ["Orbit Mechanics", "Satellite Systems", "Earth Stations"] },
          { code: "EEE 529", name: "Mobile Communications", credits: 3, status: "pending", topics: ["Cellular Systems", "5G/6G", "Mobile Networks"] },
          { code: "EEE 531", name: "Network Security", credits: 3, status: "pending", topics: ["Cryptography", "Network Defense", "Security Protocols"] }
        ]
      },
      {
        month: 23,
        title: "Month 23 - Control Applications",
        courses: [
          { code: "EEE 533", name: "Robotics & Automation", credits: 4, status: "pending", topics: ["Robot Kinematics", "Control Systems", "Automation"] },
          { code: "EEE 535", name: "Process Control", credits: 3, status: "pending", topics: ["Industrial Processes", "Control Strategies", "Optimization"] },
          { code: "EEE 537", name: "Mechatronics", credits: 3, status: "pending", topics: ["Mechanical Systems", "Electronics", "Control Integration"] }
        ]
      },
      {
        month: 24,
        title: "Month 24 - Final Projects",
        courses: [
          { code: "EEE 539", name: "Final Year Project I", credits: 6, status: "pending", topics: ["Project Planning", "Design", "Implementation"] },
          { code: "EEE 541", name: "Technical Elective I", credits: 3, status: "pending", topics: ["Specialized Topic", "Advanced Study", "Research"] },
          { code: "EEE 543", name: "Technical Elective II", credits: 3, status: "pending", topics: ["Specialized Topic", "Advanced Study", "Research"] }
        ]
      }
    ],
    year3: [
      {
        month: 25,
        title: "Month 25 - Advanced Electronics",
        courses: [
          { code: "EEE 601", name: "Nanoelectronics", credits: 3, status: "pending", topics: ["Nanomaterials", "Quantum Devices", "Molecular Electronics"] },
          { code: "EEE 603", name: "Analog CMOS Design", credits: 4, status: "pending", topics: ["CMOS Circuits", "Layout Techniques", "Simulation"] },
          { code: "EEE 605", name: "Mixed-Signal Design", credits: 4, status: "pending", topics: ["ADC/DAC", "Data Converters", "Interface Circuits"] }
        ]
      },
      {
        month: 26,
        title: "Month 26 - Power Electronics Applications",
        courses: [
          { code: "EEE 607", name: "Power Management ICs", credits: 3, status: "pending", topics: ["Voltage Regulators", "Power ICs", "Management Systems"] },
          { code: "EEE 609", name: "Electric Vehicle Technology", credits: 3, status: "pending", topics: ["EV Systems", "Battery Management", "Charging Infrastructure"] },
          { code: "EEE 611", name: "Renewable Energy Integration", credits: 3, status: "pending", topics: ["Grid Integration", "Energy Storage", "Power Electronics"] }
        ]
      },
      {
        month: 27,
        title: "Month 27 - Advanced Communications",
        courses: [
          { code: "EEE 613", name: "Optical Network Design", credits: 3, status: "pending", topics: ["Fiber Networks", "DWDM", "Network Design"] },
          { code: "EEE 615", name: "Wireless Network Design", credits: 3, status: "pending", topics: ["Network Planning", "Optimization", "Performance Analysis"] },
          { code: "EEE 617", name: "IoT Communications", credits: 3, status: "pending", topics: ["IoT Protocols", "Wireless Sensors", "Network Architecture"] }
        ]
      },
      {
        month: 28,
        title: "Month 28 - Control Systems Applications",
        courses: [
          { code: "EEE 619", name: "Advanced Control Theory", credits: 3, status: "pending", topics: ["Nonlinear Control", "Adaptive Control", "Intelligent Control"] },
          { code: "EEE 621", name: "System Identification", credits: 3, status: "pending", topics: ["Model Estimation", "Parameter Identification", "Validation"] },
          { code: "EEE 623", name: "Digital Control Systems", credits: 3, status: "pending", topics: ["Discrete Systems", "Digital Implementation", "Real-time Control"] }
        ]
      },
      {
        month: 29,
        title: "Month 29 - Professional Development",
        courses: [
          { code: "EEE 625", name: "Engineering Leadership", credits: 2, status: "pending", topics: ["Team Leadership", "Project Management", "Decision Making"] },
          { code: "EEE 627", name: "Technical Writing", credits: 2, status: "pending", topics: ["Research Papers", "Technical Reports", "Documentation"] },
          { code: "EEE 629", name: "Industry Standards", credits: 2, status: "pending", topics: ["IEEE Standards", "Safety Codes", "Compliance"] }
        ]
      },
      {
        month: 30,
        title: "Month 30 - Research Methods",
        courses: [
          { code: "EEE 631", name: "Research Methodology", credits: 3, status: "pending", topics: ["Research Design", "Data Analysis", "Publication"] },
          { code: "EEE 633", name: "Advanced Laboratory", credits: 3, status: "pending", topics: ["Experimental Design", "Instrumentation", "Data Analysis"] },
          { code: "EEE 635", name: "Seminar Series", credits: 2, status: "pending", topics: ["Technical Presentations", "Research Discussion", "Professional Development"] }
        ]
      },
      {
        month: 31,
        title: "Month 31 - Specialized Topics I",
        courses: [
          { code: "EEE 637", name: "Biomedical Electronics", credits: 3, status: "pending", topics: ["Medical Devices", "Biosensors", "Healthcare Systems"] },
          { code: "EEE 639", name: "Radar Systems", credits: 3, status: "pending", topics: ["Radar Principles", "System Design", "Applications"] },
          { code: "EEE 641", name: "Digital Image Processing", credits: 3, status: "pending", topics: ["Image Analysis", "Computer Vision", "Applications"] }
        ]
      },
      {
        month: 32,
        title: "Month 32 - Specialized Topics II",
        courses: [
          { code: "EEE 643", name: "VLSI Testing", credits: 3, status: "pending", topics: ["Test Methods", "Fault Analysis", "DFT"] },
          { code: "EEE 645", name: "Embedded Security", credits: 3, status: "pending", topics: ["Hardware Security", "Cryptographic ICs", "Secure Systems"] },
          { code: "EEE 647", name: "Power System Economics", credits: 3, status: "pending", topics: ["Energy Markets", "Pricing", "Economic Dispatch"] }
        ]
      },
      {
        month: 33,
        title: "Month 33 - Capstone Project I",
        courses: [
          { code: "EEE 649", name: "Capstone Project I", credits: 6, status: "pending", topics: ["Project Definition", "Literature Review", "Design Phase"] },
          { code: "EEE 651", name: "Technical Elective III", credits: 3, status: "pending", topics: ["Advanced Specialization", "Research Topic", "Industry Focus"] }
        ]
      },
      {
        month: 34,
        title: "Month 34 - Capstone Project II",
        courses: [
          { code: "EEE 653", name: "Capstone Project II", credits: 6, status: "pending", topics: ["Implementation", "Testing", "Validation"] },
          { code: "EEE 655", name: "Professional Practice", credits: 2, status: "pending", topics: ["Industry Practices", "Ethical Considerations", "Career Development"] }
        ]
      },
      {
        month: 35,
        title: "Month 35 - Industry Preparation",
        courses: [
          { code: "EEE 657", name: "Industry Internship", credits: 6, status: "pending", topics: ["Industry Experience", "Professional Skills", "Networking"] },
          { code: "EEE 659", name: "Career Development", credits: 2, status: "pending", topics: ["Resume Building", "Interview Skills", "Job Search"] }
        ]
      },
      {
        month: 36,
        title: "Month 36 - Final Review & Transition",
        courses: [
          { code: "EEE 661", name: "Thesis Defense", credits: 4, status: "pending", topics: ["Research Presentation", "Defense Preparation", "Documentation"] },
          { code: "EEE 663", name: "Professional Certification", credits: 2, status: "pending", topics: ["Certification Exams", "Professional Recognition", "Career Advancement"] },
          { code: "EEE 665", name: "Alumni Transition", credits: 2, status: "pending", topics: ["Networking", "Continuing Education", "Professional Growth"] }
        ]
      }
    ]
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-700 border-green-200';
      case 'in-progress': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'pending': return 'bg-gray-100 text-gray-700 border-gray-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getCourseIcon = (code) => {
    if (code.includes('MTH')) return Calculator;
    if (code.includes('PHY')) return Gauge;
    if (code.includes('CHM')) return BookOpen;
    if (code.includes('CSC')) return Code;
    if (code.includes('EEE')) return CircuitBoard;
    if (code.includes('ENG')) return Settings;
    if (code.includes('IND')) return Users;
    if (code.includes('ENT')) return Target;
    return BookOpen;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Electrical & Electronics Engineering Curriculum</h1>
            <p className="text-gray-600 mt-1">ATBU Bauchi - Electronics Specialization (3-Year Program)</p>
          </div>
          <div className="flex items-center space-x-3 mt-4 lg:mt-0">
            <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              <Download className="h-4 w-4" />
              <span>Export Curriculum</span>
            </button>
          </div>
        </div>
      </div>

      {/* Year Navigation */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <div className="flex space-x-2 overflow-x-auto">
          {[1, 2, 3].map((year) => (
            <button
              key={year}
              onClick={() => setActiveYear(year)}
              className={`flex-shrink-0 px-6 py-3 rounded-lg font-medium transition-colors ${
                activeYear === year
                  ? 'bg-alx-red text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Year {year}
            </button>
          ))}
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Courses', value: '72', icon: BookOpen },
          { label: 'Completed', value: '36', icon: CheckCircle },
          { label: 'In Progress', value: '12', icon: Clock },
          { label: 'Credits', value: '210', icon: Award }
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

      {/* Curriculum Content */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Year {activeYear} Curriculum</h2>
          
          <div className="space-y-8">
            {curriculum[`year${activeYear}`].map((semester, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-gray-900">{semester.title}</h3>
                  <div className="text-sm text-gray-500">
                    {semester.courses.filter(c => c.status === 'completed').length}/{semester.courses.length} completed
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {semester.courses.map((course, courseIndex) => {
                    const CourseIcon = getCourseIcon(course.code);
                    return (
                      <div
                        key={courseIndex}
                        className={`border rounded-lg p-4 hover:shadow-md transition-shadow ${getStatusColor(course.status)}`}
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center space-x-3">
                            <div className="p-2 bg-white rounded-lg">
                              <CourseIcon className="h-4 w-4 text-gray-600" />
                            </div>
                            <div>
                              <div className="font-mono text-sm text-gray-600">{course.code}</div>
                              <div className="font-medium text-gray-900">{course.name}</div>
                            </div>
                          </div>
                          <div className="text-sm text-gray-500">{course.credits} CR</div>
                        </div>

                        <div className="flex flex-wrap gap-1 mb-3">
                          {course.topics.slice(0, 3).map((topic, topicIndex) => (
                            <span
                              key={topicIndex}
                              className="bg-white bg-opacity-50 text-gray-700 px-2 py-1 rounded text-xs"
                            >
                              {topic}
                            </span>
                          ))}
                          {course.topics.length > 3 && (
                            <span className="text-xs text-gray-500">
                              +{course.topics.length - 3} more
                            </span>
                          )}
                        </div>

                        <div className="flex items-center justify-between">
                          <span className={`px-2 py-1 text-xs rounded-full ${
                            course.status === 'completed' ? 'bg-green-500 text-white' :
                            course.status === 'in-progress' ? 'bg-blue-500 text-white' :
                            'bg-gray-300 text-gray-700'
                          }`}>
                            {course.status}
                          </span>
                          <button className="flex items-center space-x-1 text-alx-red hover:text-red-700 transition-colors">
                            <Play className="h-3 w-3" />
                            <span className="text-sm">Study</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Engineering Tools</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { name: 'Circuit Simulator', icon: CircuitBoard, description: 'Simulate electronic circuits' },
            { name: 'MATLAB Online', icon: Calculator, description: 'Numerical computing' },
            { name: 'PCB Designer', icon: Cpu, description: 'Design circuit boards' },
            { name: 'Lab Manuals', icon: BookOpen, description: 'Laboratory experiments' }
          ].map((tool, index) => {
            const Icon = tool.icon;
            return (
              <button
                key={index}
                className="flex flex-col items-center p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-alx-red hover:bg-red-50 transition-colors text-center"
              >
                <Icon className="h-8 w-8 text-gray-400 mb-2" />
                <span className="font-medium text-gray-700">{tool.name}</span>
                <span className="text-sm text-gray-500 mt-1">{tool.description}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default EEECurriculum;