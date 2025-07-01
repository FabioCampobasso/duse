import React, { useState } from 'react';
import { useDateContext } from '../contexts/DateContext';
import { format } from 'date-fns';
import { it } from 'date-fns/locale';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

export const DebugDatePicker = () => {
  const { currentDate, setDebugDate, resetToToday, isDebugMode } = useDateContext();
  const [isOpen, setIsOpen] = useState(false);

  if (!isDebugMode) {
    return null;
  }

  return (
    <div className="fixed bottom-3 left-1/2 transform -translate-x-1/2 z-50 w-[90vw]">
      <div className="bg-gray-800 text-white p-3 rounded shadow-lg w-full">
        <p className="text-xs text-gray-300 mb-2 text-center">Seleziona la data per vedere il comportamento dell'applicazione nelle diverse date</p>
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={format(currentDate, 'dd/MM/yyyy', { locale: it })}
            onClick={() => setIsOpen(!isOpen)}
            readOnly
            className="bg-gray-700 text-white px-3 py-2 rounded text-sm cursor-pointer hover:bg-gray-600 transition-colors flex-1"
            placeholder="Seleziona data"
          />
          <button
            onClick={resetToToday}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors text-sm"
          >
            Oggi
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