import React, { useState } from 'react';
import { useDateContext } from '../contexts/DateContext';
import { format } from 'date-fns';
import { it } from 'date-fns/locale';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

export const DebugDatePicker = () => {
  const { currentDate, setDebugDate, resetToToday, isDebugMode, previewMode, setPreviewMode } = useDateContext();
  const [isOpen, setIsOpen] = useState(false);

  if (!isDebugMode) {
    return null;
  }

  return (
    <div className="fixed bottom-3 left-1/2 transform -translate-x-1/2 z-50 w-[90vw] max-w-md">
      <div className="bg-gray-800 text-white p-3 rounded shadow-lg w-full">
        <p className="text-xs text-gray-300 mb-2 text-center">Debug Mode</p>
        <div className="flex flex-col sm:flex-row items-stretch gap-2">
          <div className="flex-1">
            <input
              type="text"
              value={format(currentDate, 'dd/MM/yyyy', { locale: it })}
              onClick={() => setIsOpen(!isOpen)}
              readOnly
              className="w-full bg-gray-700 text-white px-3 py-2 rounded text-sm cursor-pointer hover:bg-gray-600 transition-colors"
              placeholder="Seleziona data"
            />
          </div>
          <button
            onClick={() => setPreviewMode(!previewMode)}
            className={`px-4 py-2 rounded text-sm font-semibold transition-colors whitespace-nowrap ${
              previewMode 
                ? 'bg-yellow-600 hover:bg-yellow-700' 
                : 'bg-green-600 hover:bg-green-700'
            }`}
          >
            {previewMode ? '🎬 Preview' : '🎟️ Cinema'}
          </button>
        </div>
        {isOpen && (
          <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2">
            <div className="bg-white rounded shadow-xl">
              <DatePicker
                selected={currentDate}
                onChange={(date) => {
                  setDebugDate(date);
                  setIsOpen(false);
                }}
                inline
                locale={it}
                dateFormat="dd/MM/yyyy"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};