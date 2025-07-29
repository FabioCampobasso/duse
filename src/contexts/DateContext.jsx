import React, { createContext, useContext, useState, useEffect } from 'react';
import { releasePreviewDate, releaseDate } from '../../movie_details.js';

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

  // Parse dates from movie_details
  const parseDate = (dateString) => {
    const [day, month, year] = dateString.split('.');
    return new Date(year, month - 1, day);
  };

  const previewDate = parseDate(releasePreviewDate);
  const releaseDateParsed = parseDate(releaseDate);

  // Calculate position date based on current date
  const getPositionDate = () => {

    const today = new Date(); // MODIFICA DATAAAAA ---- inserire qui la data: new Date('2025-08-30');-------------------------------------------------------------------------------------------------------------------------------------

    console.log('Data odierna formattata:', today.toLocaleDateString('it-IT'));
    
    // Add one day margin after preview date
    const previewDatePlusMargin = new Date(previewDate);
    previewDatePlusMargin.setDate(previewDatePlusMargin.getDate() + 2); // +2 days from preview (9th -> 11th)
    
    if (today < previewDate) {
      // Before preview: position on preview date
      return previewDate;
    } else if (today >= previewDatePlusMargin && today < releaseDateParsed) {
      // After preview + margin and before release: position on release date
      return releaseDateParsed;
    } else {
      // Either in the margin period or after release: use current date
      return today;
    }
  };
  
  // Recalculate position date when currentDate changes
  const [positionDate, setPositionDate] = useState(getPositionDate());
  
  useEffect(() => {
    setPositionDate(getPositionDate());
  }, [currentDate, isDebugMode]);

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
    positionDate,
    setDebugDate,
    resetToToday,
    isDebugMode,
    previewDate,
    releaseDateParsed
  };

  return (
    <DateContext.Provider value={value}>
      {children}
    </DateContext.Provider>
  );
};