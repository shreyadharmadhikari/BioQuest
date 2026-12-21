// import bioQuestCover from "../assets/bioQuest-cover.jpg"; // 1. Removed curly braces!

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const carouselImages = [
    "https://images.unsplash.com/photo-1575550959106-5a7defe28b56?w=1000&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1646614565293-64028d70f6e6?w=1000&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1721923810860-c0855142acef?w=1000&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1486365227551-f3f90034a57c?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const [searchInput, setSearchInput] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  if (searchTerm !== "") {
    const cleanedSearchTerm = searchTerm
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .join(" ");

    if (cleanedSearchTerm) {
      navigate(`/explore?search=${encodeURIComponent(cleanedSearchTerm)}`);
    }
  }

  // Automatic slide transition
  useEffect(() => {
    if (!isAutoPlay) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % carouselImages.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isAutoPlay]);

  return (
    <>
      <section className="flex flex-col  md:flex-row justify-between  p-6 md:p-12 gap-8">
        {/* Left Column: Text & Search */}
        <div className="flex flex-col gap-4 md:w-1/2">
          <h1
            className="font-title text-4xl md:text-5xl relative z-50 bg-gradient-primary py-1 font-bold  text-shadow-xs"
            style={{
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              WebkitTextFillColor: "transparent",
              wordSpacing: "0.4rem",
            }}
          >
            A world of wonder, waiting to be discovered.
          </h1>
          <p className="text-primary-text-green/90 text-lg bg-none">
            Discover remarkable species, explore the diversity of life on Earth,
            and build your own field Journal along the way.
          </p>
          <div className="relative w-full">
            {/* The Search Input with right padding (pr-12) so text doesn't go under the icon */}
            <input
              type="search"
              placeholder="Search species..."
              className="w-full px-4 py-3 pr-12 rounded-xl border border-primary-text-green/20 bg-white focus:outline-none focus:ring-1 focus:ring-forest-green text-sm"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key.toLowerCase() === "enter") {
                  setSearchTerm(searchInput);
                }
              }}
            />

            {/* The Icon Positioned Absolutely on the Right */}
            <button
              type="submit"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-primary-text-green/60 hover:text-forest-green p-1 cursor-pointer"
              onClick={() => {
                setSearchTerm(searchInput);
              }}
            >
              {/* Example Search SVG Icon */}
              <svg
                className="w-5 h-5 stroke-2 hover:stroke-3 stroke-forest-green"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </button>
          </div>

          <p className="text-zinc-500 text-xs font-family-normal">
            For example: Tiger, Butterfly, Octopus, etc.
          </p>
        </div>

        {/* Right Column: Image Carousel */}
        <div
          className="relative w-full md:w-1/2 h-72 md:h-[420px] overflow-hidden rounded-2xl shadow-md"
          onMouseEnter={() => setIsAutoPlay(false)}
          onMouseLeave={() => setIsAutoPlay(true)}
        >
          {/* Images */}
          {carouselImages.map((image, index) => (
            <img
              key={image}
              src={image}
              alt={`BioQuest wildlife ${index + 1}`}
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
                currentIndex === index ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}

          {/* Previous Button */}
          <button
            onClick={() => {
              setCurrentIndex(
                (prev) =>
                  (prev - 1 + carouselImages.length) % carouselImages.length,
              );
            }}
            className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/40 text-white rounded-full w-10 h-10 hover:bg-black/60 transition"
            aria-label="Previous image"
          >
            &#10094;
          </button>

          {/* Next Button */}
          <button
            onClick={() => {
              setCurrentIndex((prev) => (prev + 1) % carouselImages.length);
            }}
            className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/40 text-white rounded-full w-10 h-10 hover:bg-black/60 transition"
            aria-label="Next image"
          >
            &#10095;
          </button>

          {/* Indicators */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {carouselImages.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                aria-label={`Go to image ${index + 1}`}
                className={`h-2.5 rounded-full transition-all ${
                  currentIndex === index ? "w-7 bg-white" : "w-2.5 bg-white/50"
                }`}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
