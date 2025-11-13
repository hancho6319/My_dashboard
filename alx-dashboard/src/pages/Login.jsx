import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDashboard } from '../context/DashboardContext';
import { GraduationCap } from 'lucide-react';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const { dispatch } = useDashboard();
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    
    // Simulate login - in real app, this would be an API call
    const user = {
      id: 1,
      name: 'Haruna Auwalu',
      username: username,
      specialization: 'Frontend',
      cohort: 'ALX Africa',
      avatar: 'HA'
    };
    
    localStorage.setItem('alx-user', JSON.stringify(user));
    dispatch({ type: 'LOGIN', payload: user });
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-alx-dark flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg overflow-hidden">
        {/* Header */}
        <div className="bg-alx-red p-6 text-center">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <GraduationCap className="h-8 w-8 text-white" />
            <h1 className="text-2xl font-bold text-white">ALX SE Dashboard</h1>
          </div>
          <p className="text-white/90">Welcome back, Software Engineer</p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleLogin} className="p-6 space-y-6">
          <div>
            <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-2">
              Username
            </label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-alx-red focus:border-transparent"
              placeholder="Enter your username"
              required
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-alx-red focus:border-transparent"
              placeholder="Enter your password"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-alx-red text-white py-3 px-4 rounded-lg hover:bg-red-700 focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-colors font-medium"
          >
            Sign In to Dashboard
          </button>

          <div className="text-center">
            <p className="text-sm text-gray-600">
              Demo: Use any credentials to simulate login
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;