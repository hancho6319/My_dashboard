import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { DashboardProvider } from './context/DashboardContext';
import Layout from './components/Layout/Layout';
import Dashboard from './pages/Dashboard';
import Projects from './pages/Projects';
import Sandbox from './pages/Sandbox';
import Progress from './pages/Progress';
import Research from './pages/Research';
import Login from './pages/Login';

function App() {
  return (
    <DashboardProvider>
      <Router>
        <div className="App bg-alx-dark min-h-screen">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/*" element={<Layout />}>
              <Route index element={<Dashboard />} />
              <Route path="projects" element={<Projects />} />
              <Route path="sandbox" element={<Sandbox />} />
              <Route path="progress" element={<Progress />} />
              <Route path="research" element={<Research />} />
            </Route>
          </Routes>
        </div>
      </Router>
    </DashboardProvider>
  );
}

export default App;