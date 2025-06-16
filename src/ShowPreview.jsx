import React, { useState } from "react";
import {
  sinossiShort,
  sinossiRest,
  movieTitle,
  releaseDate,
  detailsCast
} from "../movie_details.js";
import { formatAllDate } from "./services/date_formatter";
import { setReminder } from './services/calendar_service';
import ResponsiveFooter from "./ResponsiveFooter.jsx";
import { ChevronLeft, ChevronRight, Bell } from 'lucide-react';
import Sinossi from "./Sinossi"

function ShowPreview() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  const locandina_vert = new URL(
    `/img-test/${import.meta.env.VITE_BASE_PATH}-vert.jpg`,
    import.meta.url
  ).href;
  const locandina_orizz = new URL(
    `/img-test/${import.meta.env.VITE_BASE_PATH}-orizz.jpg`,
    import.meta.url
  ).href;

  const slides = [
    { id: 1, image: "https://placehold.co/600x400" },
    { id: 2, image: "https://placehold.co/1200x400" },
    { id: 3, image: "https://placehold.co/1200x400" },
    { id: 4, image: "https://placehold.co/200x1200" },
  ];

  const handleSetReminder = () => {
    setReminder(formatAllDate(releaseDate).reminder, () => {});
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  return (
    <main className="d-flex flex-column">
      <div className="flex flex-col lg:flex-row">
        <header className="w-full bg-zinc-900 flex lg:pb-24 justify-center items-center lg:items-start lg:p-8 lg:px-12 h-full lg:h-screen lg:fixed lg:w-1/4 lg:overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none'] min-width-custom">
          <div className="w-full">
            <img
              src={locandina_orizz}
              className="w-full h-full shadow-lg mx-auto mt-1 lg:hidden"
              style={{ objectFit: "cover" }}
            />
            <img
              src={locandina_vert}
              className="hidden lg:block w-full h-full shadow-lg mx-auto max-width-custom"
              style={{ objectFit: "cover" }}
            />
            <h1 className="text-zinc-100 font-bold px-7 text-center text-3xl mt-3 mb-2 lg:text-4xl lg:text-left lg:mb-5 uppercase leading-none">
              {movieTitle}
            </h1>
            <p className="text-white text-center mb-2 w-full uppercase text-regular-it">
              {formatAllDate(releaseDate).info}
            </p>
            <div className="lg:block pt-1 pb-6 px-7 lg:px-0 lg:pb-12 ">
              <Sinossi isExpanded={isExpanded} setIsExpanded={setIsExpanded} />
              <button 
  onClick={handleSetReminder}
  className="bg-rose-600 text-white p-2 text-bold w-full rounded-xl mt-3 flex items-center justify-center gap-2"
>
<Bell size={16} className="bell-animate" /> 
  <span>Ricordamelo!</span>
</button>
            </div>
          </div>
        </header>

        <div className="w-full lg:ml-[25%]  flex flex-col">
          <div className="p-8 lg:p-24 lg:pt-8 bg-zinc-300 min-h-[50vh] lg:min-h-screen">
            <h1 className=" bg-zinc-600 text-zinc-100 text-bold text-lg lg:text-2xl text-center mb-1 rounded-lg">
              REGIA
            </h1>
            <h1 className="text-zinc-600 text-justify correct-sillab-justify mb-4 mt-2 text-center text-lg text-bold">
            Gabriele Muccino
            </h1>
            <h1 className="bg-zinc-600 text-zinc-100 text-bold text-lg lg:text-2xl text-center mb-4 rounded-lg">
              IL CAST
            </h1>
            <div className="relative max-w-2xl mx-auto aspect-[4/3] overflow-hidden rounded-lg">
              <div className="absolute inset-0">
                {slides.map((slide, index) => (
                  <div
                    key={slide.id}
                    className="absolute w-full h-full transition-transform duration-500 ease-in-out"
                    style={{ transform: `translateX(${100 * (index - currentSlide)}%)` }}
                  >
                    <img
                      src={slide.image}
                      alt={slide.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
              
              <button
                onClick={prevSlide}
                className="absolute left-0 top-1/2 -translate-y-1/2 text-white h-full px-2"
              >
                <ChevronLeft/>
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-0 top-1/2 -translate-y-1/2 text-white h-full px-2"
              >
               <ChevronRight/>
              </button>
              
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {slides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-2 h-2 rounded-full ${
                      index === currentSlide ? "bg-white" : "bg-white/50"
                    }`}
                  />
                ))}
              </div>
            </div>
            <h1 className="text-zinc-700 text-justify  correct-sillab-justify mt-4 text-center text-md text-bold">
              {detailsCast}
            </h1>
          </div>
          <ResponsiveFooter />
        </div>
      </div>
    </main>
  );
}

export default ShowPreview;