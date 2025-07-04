import React, { useState, useEffect, useRef, useMemo } from "react";
import { format, addDays, isBefore, startOfDay } from "date-fns";
import { it } from "date-fns/locale";
import { useDateContext } from "./contexts/DateContext";

function DateFilter({ selectedDate, handleDateChange }) {
  const [dates, setDates] = useState([]);
  const containerRef = useRef(null); // useRef per ottenere il riferimento al contenitore
  const { currentDate, positionDate } = useDateContext();
  const today = useMemo(() => startOfDay(currentDate), [currentDate]);

  useEffect(() => {
    const centerDate = positionDate || today;
    const newDates = Array.from({ length: 81 }, (_, index) =>
      format(addDays(centerDate, index - 40), "yyyy-MM-dd")
    );
    setDates(newDates);
  }, [positionDate, today]);

  useEffect(() => {
    if (containerRef.current && dates.length > 0) {
      // Small delay to ensure DOM is fully rendered
      setTimeout(() => {
        const container = containerRef.current;
        if (!container) return;
        
        const children = Array.from(container.children);
        const selectedIndex = children.findIndex(
          (child) => child.value === format(new Date(selectedDate), "yyyy-MM-dd")
        );
        
        if (selectedIndex >= 0) {
          const selectedElement = children[selectedIndex];
          const containerWidth = container.offsetWidth;
          const elementWidth = selectedElement.offsetWidth;
          const elementLeft = selectedElement.offsetLeft;
          
          // Calculate scroll position to center the element
          const scrollPosition = elementLeft - (containerWidth / 2) + (elementWidth / 2);
          
          container.scrollTo({
            left: scrollPosition,
            behavior: 'smooth'
          });
        }
      }, 100);
    }
  }, [selectedDate, dates]);

  const isSelectedDate = (date) => {
    return format(new Date(selectedDate), "yyyy-MM-dd") === date;
  };

  const handleDateClick = (date) => {
    handleDateChange(date);
  };

  const scrollableStyle = {
    display: "flex",
    overflowX: "auto",
    whiteSpace: "nowrap",
    scrollBehavior: "smooth",
  };

  return (
    <div ref={containerRef} style={scrollableStyle} className=" bg-slate-100">
      {dates.map((date) => (
        <button
          key={date}
          value={date}
          onClick={() => handleDateClick(date)}
          disabled={isBefore(new Date(date), 1)} //today al posto di 1
          className={`m-0 p-3  font-semibold text-sm lg:text-xl ${
            isBefore(new Date(date), today)
              ? "bg-zinc-200 text-zinc-300 border-x-2 border-x-white"
              : "text-zinc-500"
          } text-regular border-1 ${
            isSelectedDate(date)
              ? "border-x-2 border-x-white bg-[#4488a4] text-white text-bold"
              : "border-l-slate-200"
          }`}
        >
          {format(new Date(date), "d MMM", { locale: it })}
          <br />
          {format(new Date(date), "EEE", { locale: it })}
        </button>
      ))}
    </div>
  );
}

export default DateFilter;
