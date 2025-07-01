import React, { useState } from "react";
import {
  movieTitle,
  releasePreviewDate,
  descriptionTextDate,
  detailsCast,
  fullSinossi,
} from "../movie_details.js";
import { formatAllDate } from "./services/date_formatter";
import { setReminder } from "./services/calendar_service";
import ResponsiveFooter from "./ResponsiveFooter.jsx";
import { ChevronLeft, ChevronRight, Bell } from "lucide-react";

function ShowPreview() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);

  const locandina_vert = new URL(
    `./img/${import.meta.env.VITE_BASE_PATH}-vert.jpg`,
    import.meta.url
  ).href;
  const locandina_orizz = new URL(
    `./img/${import.meta.env.VITE_BASE_PATH}-orizz.jpg`,
    import.meta.url
  ).href;

  const slides = [
    { id: 1, image: new URL("./img/cast/1.png", import.meta.url).href },
    { id: 2, image: new URL("./img/cast/2.png", import.meta.url).href },
    { id: 3, image: new URL("./img/cast/3.png", import.meta.url).href },
    { id: 4, image: new URL("./img/cast/4.png", import.meta.url).href },
    { id: 5, image: new URL("./img/cast/5.png", import.meta.url).href },
    { id: 6, image: new URL("./img/cast/6.png", import.meta.url).href },
    { id: 7, image: new URL("./img/cast/7.png", import.meta.url).href },
    { id: 8, image: new URL("./img/cast/8.png", import.meta.url).href },
  ];

  const handleSetReminder = () => {
    setReminder(formatAllDate(releasePreviewDate).reminder, () => {});
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const handleTouchStart = (e) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e) => {
    e.preventDefault();
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) {
      nextSlide();
    }
    if (isRightSwipe) {
      prevSlide();
    }
  };

  return (
    <main className="min-h-screen bg-zinc-900">
      <div className="lg:flex lg:min-h-screen">
        <div className="lg:bg-black lg:flex lg:flex-col lg:items-center lg:justify-center lg:p-8 lg:sticky lg:top-0 lg:h-screen lg:w-auto">
          <img
            src={locandina_orizz}
            className="w-full lg:hidden"
            style={{ objectFit: "cover" }}
          />
          <div className="hidden lg:flex lg:flex-col lg:items-start lg:gap-4 lg:max-w-md">
            <h1 className="text-zinc-100 font-bold text-4xl uppercase leading-none w-full">
              Tutta Colpa del Rock
            </h1>
            <p className="uppercase font-semibold text-xl leading-tight w-full">
              <span className="text-white block">Dal 28 agosto al cinema</span>
              <span className="text-yellow-400 block">in anteprima 9 e 10 agosto</span>
            </p>
            <img
              src={locandina_vert}
              className="lg:h-[75vh] lg:w-full lg:object-contain lg:object-left"
            />
          </div>
        </div>

        <div className="px-4 py-4 lg:flex-1 lg:p-14 xl:px-32 lg:m-3">
          <h1 className="text-zinc-100 font-bold text-center text-3xl mb-3 lg:hidden uppercase leading-none whitespace-pre-line">
            {movieTitle}
          </h1>
          <p className="text-center mb-4 lg:hidden w-full uppercase font-semibold text-lg leading-tight">
            <span className="text-white block">Dal 28 agosto al cinema</span>
            <span className="text-yellow-400 block">in anteprima 9 e 10 agosto</span>
          </p>
          <button
            onClick={handleSetReminder}
            className="bg-[#4488a4] text-white p-2 text-bold w-full rounded-xl mt-3 mb-6 flex items-center justify-center gap-2 lg:hidden"
          >
            <Bell size={16} className="bell-animate" />
            <span>Ricordamelo!</span>
          </button>

          <div className="text-left mb-10 text-zinc-100 lg:mb-12">
            <p className="text-base lg:text-lg preview-compact-line mb-4">
              <span className="font-bold">Regia:</span> Andrea Jublin
            </p>
            <p className="text-base lg:text-lg preview-compact-line">
              <span className="font-bold">Cast:</span>{" "}
              <span className="capitalize lowercase">{detailsCast}</span>
            </p>
          </div>

          <div className="mb-12">
            <div className="relative max-w-2xl mx-auto aspect-[3/2] overflow-hidden rounded-lg">
              <div
                className="absolute inset-0"
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
              >
                {slides.map((slide, index) => (
                  <div
                    key={slide.id}
                    className="absolute w-full h-full transition-transform duration-500 ease-in-out"
                    style={{
                      transform: `translateX(${100 * (index - currentSlide)}%)`,
                    }}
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
                <ChevronLeft />
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-0 top-1/2 -translate-y-1/2 text-white h-full px-2"
              >
                <ChevronRight />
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
          </div>

          <div className="mt-8 mb-12">
            <p className="text-zinc-300 preview-sinossi leading-relaxed text-justify preview-compact-line">
              {fullSinossi}
            </p>
          </div>
        </div>
      </div>
      <div className="lg:hidden">
        <ResponsiveFooter />
      </div>
    </main>
  );
}

export default ShowPreview;
