import React, { createContext, useContext, useState, useEffect } from 'react';

const DateContext = createContext();

export const useDateContext = () => {
  const context = useContext(DateContext);
  if (!context) {
    throw new Error('useDateContext must be used within a DateProvider');
  }
  return context;
};

export const DateProvider = ({ children }) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [isDebugMode] = useState(() => import.meta.env.VITE_DEBUG_MODE === 'true');

  // Reset to actual date when component mounts
  useEffect(() => {
    if (!isDebugMode) {
      setCurrentDate(new Date());
    }
  }, [isDebugMode]);

  const setDebugDate = (date) => {
    if (isDebugMode) {
      setCurrentDate(date);
    }
  };

  const resetToToday = () => {
    setCurrentDate(new Date());
  };

  const value = {
    currentDate,
    setDebugDate,
    resetToToday,
    isDebugMode
  };

  return (
    <DateContext.Provider value={value}>
      {children}
    </DateContext.Provider>
  );
};