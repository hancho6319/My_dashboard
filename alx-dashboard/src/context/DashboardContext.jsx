import React, { createContext, useContext, useReducer, useEffect } from 'react';

const DashboardContext = createContext();

const initialState = {
  user: null,
  projects: [],
  currentProject: null,
  progress: {},
  isAuthenticated: false,
  sandboxCode: '',
  activeTab: 'dashboard'
};

function dashboardReducer(state, action) {
  switch (action.type) {
    case 'LOGIN':
      return {
        ...state,
        user: action.payload,
        isAuthenticated: true
      };
    case 'LOGOUT':
      return {
        ...initialState
      };
    case 'SET_PROJECTS':
      return {
        ...state,
        projects: action.payload
      };
    case 'SET_CURRENT_PROJECT':
      return {
        ...state,
        currentProject: action.payload
      };
    case 'UPDATE_PROGRESS':
      return {
        ...state,
        progress: {
          ...state.progress,
          [action.payload.projectId]: action.payload.progress
        }
      };
    case 'SET_SANDBOX_CODE':
      return {
        ...state,
        sandboxCode: action.payload
      };
    case 'SET_ACTIVE_TAB':
      return {
        ...state,
        activeTab: action.payload
      };
    default:
      return state;
  }
}

export function DashboardProvider({ children }) {
  const [state, dispatch] = useReducer(dashboardReducer, initialState);

  // Load data from localStorage on init
  useEffect(() => {
    const savedUser = localStorage.getItem('alx-user');
    const savedProgress = localStorage.getItem('alx-progress');
    
    if (savedUser) {
      dispatch({ type: 'LOGIN', payload: JSON.parse(savedUser) });
    }
    if (savedProgress) {
      dispatch({ type: 'UPDATE_PROGRESS', payload: JSON.parse(savedProgress) });
    }
  }, []);

  // Save progress to localStorage
  useEffect(() => {
    if (state.progress) {
      localStorage.setItem('alx-progress', JSON.stringify(state.progress));
    }
  }, [state.progress]);

  const value = {
    ...state,
    dispatch
  };

  return (
    <DashboardContext.Provider value={value}>
      {children}
    </DashboardContext.Provider>
  );
}

export const useDashboard = () => {
  const context = useContext(DashboardContext);
  if (!context) {
    throw new Error('useDashboard must be used within a DashboardProvider');
  }
  return context;
};