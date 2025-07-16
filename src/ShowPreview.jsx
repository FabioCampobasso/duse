import React, { useState } from "react";
import {
  movieTitle,
  releasePreviewDate,
  descriptionTextDate,
  detailsCast,
  fullSinossi,
  locandinaOrizzontale,
} from "../movie_details.js";
import { formatAllDate } from "./services/date_formatter";
import { setReminder } from "./services/calendar_service";
import ResponsiveFooter from "./ResponsiveFooter.jsx";
import { ChevronLeft, ChevronRight, Bell, Play, X } from "lucide-react";

function ShowPreview() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);
  const [showTrailer, setShowTrailer] = useState(false);

  const locandina_vert = new URL(
    `./img/${import.meta.env.VITE_BASE_PATH}-vert.jpg`,
    import.meta.url
  ).href;
  const locandina_orizz = new URL(
    `./img/${locandinaOrizzontale}`,
    import.meta.url
  ).href;
  const icTutti = new URL(
    `./img/IC-Tutti.png`,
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
      <div className="lg:min-h-screen lg:bg-gradient-to-b lg:from-[#4488a4] lg:via-zinc-800 lg:to-[#0e181d]">
        {/* Mobile Layout */}
        <div className="lg:hidden">
          {/* <img
            src={locandina_orizz}
            className="w-full"
            style={{ objectFit: "cover" }}
          /> */}
          {!showTrailer ? (
            <div 
              className="relative cursor-pointer"
              onClick={() => setShowTrailer(true)}
            >
              <img
                src={locandina_orizz}
                alt={movieTitle}
                className="w-full"
                style={{ objectFit: "cover" }}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-black bg-opacity-50 rounded-full p-4 play-pulse">
                  <Play size={40} fill="white" className="text-white" />
                </div>
              </div>
            </div>
          ) : (
            <div className="relative w-full aspect-video">
              <iframe
                src="https://www.youtube-nocookie.com/embed/P1S-tdHk1mY"
                title="Tutta Colpa del Rock - Trailer"
                className="w-full h-full"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
              <button
                onClick={() => setShowTrailer(false)}
                className="absolute top-2 right-2 bg-black bg-opacity-70 text-white rounded-full p-2 hover:bg-opacity-90 transition-all z-10"
              >
                <X size={20} />
              </button>
            </div>
          )}
        </div>

        {/* Desktop Layout */}
        <div className="hidden lg:block lg:container lg:mx-auto lg:px-8 lg:pt-8 lg:pb-12">
          {/* YouTube Video */}
          <div className="mb-8">
            {!showTrailer ? (
              <div 
                className="relative cursor-pointer rounded-lg shadow-2xl overflow-hidden"
                onClick={() => setShowTrailer(true)}
              >
                <img
                  src={locandina_orizz}
                  alt={movieTitle}
                  className="w-full"
                  style={{ objectFit: "cover" }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-black bg-opacity-50 rounded-full p-6 play-pulse">
                    <Play size={60} fill="white" className="text-white" />
                  </div>
                </div>
              </div>
            ) : (
              <div className="relative w-full aspect-video rounded-lg shadow-2xl overflow-hidden">
                <iframe
                  src="https://www.youtube-nocookie.com/embed/P1S-tdHk1mY"
                  title="Tutta Colpa del Rock - Trailer"
                  className="w-full h-full"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
                <button
                  onClick={() => setShowTrailer(false)}
                  className="absolute top-3 right-3 bg-black bg-opacity-70 text-white rounded-full p-3 hover:bg-opacity-90 transition-all z-10"
                >
                  <X size={24} />
                </button>
              </div>
            )}
          </div>

          {/* Three Column Layout - No overlay */}
          <div className="grid grid-cols-12 gap-8">
            {/* Left Column - Movie Info (5/12) */}
            <div className="col-span-5">
              <h1 className="text-zinc-100 font-bold text-5xl uppercase leading-none mb-4">
                {movieTitle}
              </h1>
              <div className="space-y-3 mb-6">
                <p className="text-zinc-300 text-sm">
                  <span className="font-bold text-white">Regia:</span> Andrea Jublin
                </p>
                <p className="text-zinc-300 text-sm">
                  <span className="font-bold text-white">Cast:</span>{" "}
                  <span className="capitalize lowercase">{detailsCast}</span>
                </p>
              </div>
              <div className="text-zinc-100 uppercase mb-4">
                <p className="text-white font-normal text-2xl">DAL 28 AGOSTO AL CINEMA</p>
                <p className="text-yellow-400 font-semibold text-xl">IN ANTEPRIMA 9 E 10 AGOSTO</p>
              </div>
              <div className="flex justify-start">
                <img src={icTutti} alt="Per tutti" className="h-6" />
              </div>
            </div>

            {/* Middle Column - Synopsis (3/12) */}
            <div className="col-span-3">
              <h3 className="text-zinc-100 font-semibold text-lg mb-4">Sinossi</h3>
              <p className="text-zinc-300 text-xs leading-relaxed text-justify">
                {fullSinossi}
              </p>
            </div>

            {/* Right Column - Photo Carousel (4/12) */}
            <div className="col-span-4">
              <h3 className="text-zinc-100 font-semibold text-lg mb-4">Foto</h3>
              <div className="relative aspect-[3/2] overflow-hidden rounded-lg">
                <div className="absolute inset-0">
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
                  className="absolute left-0 top-1/2 -translate-y-1/2 text-white h-full px-2">
                  <ChevronLeft />
                </button>
                <button
                  onClick={nextSlide}
                  className="absolute right-0 top-1/2 -translate-y-1/2 text-white h-full px-2">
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
          </div>
        </div>

        {/* Mobile Layout Content */}
        <div className="px-4 py-4 lg:hidden">
          <h1 className="text-zinc-100 font-bold text-center text-3xl mb-3 uppercase leading-none whitespace-pre-line">
            {movieTitle}
          </h1>
          <p className="text-center mb-2 w-full uppercase font-semibold text-lg leading-tight">
            <span className="text-white block">Dal 28 agosto al cinema</span>
            <span className="text-yellow-400 block">in anteprima 9 e 10 agosto</span>
          </p>
          <div className="flex justify-center mb-4">
            <img src={icTutti} alt="Per tutti" className="h-5" />
          </div>
          <button
            id={`reminder-button-${movieTitle.replace(/\s+/g, '-').toLowerCase()}`}
            onClick={handleSetReminder}
            className="bg-[#4488a4] text-white p-2 text-bold w-full rounded-xl mt-3 mb-6 flex items-center justify-center gap-2"
            data-movie-path={`/${window.location.pathname.substring(1)}`}
          >
            <Bell size={16} className="bell-animate click-through" />
            <span className="click-through">Ricordamelo!</span>
          </button>

          <div className="text-left mb-10 text-zinc-100">
            <p className="text-base preview-compact-line mb-4">
              <span className="font-bold text-white">Regia:</span> Andrea Jublin
            </p>
            <p className="text-base preview-compact-line">
              <span className="font-bold text-white">Cast:</span>{" "}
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
                className="absolute left-0 top-1/2 -translate-y-1/2 text-white h-full px-2">
                <ChevronLeft />
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-0 top-1/2 -translate-y-1/2 text-white h-full px-2">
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