import React, { useMemo, useState, useEffect } from "react";

const DEVELOPERS = [
  {
    id: 1,
    name: "Garg R",
    role: "Senior iOS Developer",
    company: "Worked on PayTM",
    imageUrl: "/dev1.png",
    link: "/developers/garg-r",
  },
  {
    id: 2,
    name: "Pradhan R",
    role: "Lead iOS Developer",
    company: "Worked on Standard Chartered",
    imageUrl: "/dev2.png",
    link: "/developers/pradhan-r",
  },
  {
    id: 3,
    name: "Diouf O",
    role: "Senior iOS Developer",
    company: "Worked at Apple",
    imageUrl: "/dev3.png",
    link: "/developers/diouf-o",
  },
  {
    id: 4,
    name: "Aisha K",
    role: "iOS Architect",
    company: "Worked on Microsoft",
    imageUrl: "/dev1.png",
    link: "/developers/aisha-k",
  },
  {
    id: 5,
    name: "Kenji T",
    role: "Junior iOS Dev",
    company: "Worked on Nintendo",
    imageUrl: "/dev2.png",
    link: "/developers/kenji-t",
  },
  {
    id: 6,
    name: "Elena Z",
    role: "Senior iOS Dev",
    company: "Worked on Google",
    imageUrl: "/dev3.png",
    link: "/developers/elena-z",
  },
];

const UP_EXIT = "z-40 scale-100 opacity-0 translate-x-0 -translate-y-[150%]";

// ✅ Mobile-optimized slot styles
const getSlotStyles = (visibleCards) => {
  if (visibleCards === 1) {
    // Mobile - single card centered with proper mobile sizing
    return {
      primary: "z-30 scale-100 opacity-100 translate-x-0 translate-y-0 shadow-lg mx-auto",
      secondary: "opacity-0 pointer-events-none",
      tertiary: "opacity-0 pointer-events-none",
      offscreen_entry: "opacity-0 pointer-events-none",
    };
  } else if (visibleCards === 2) {
    // Tablet - two cards
    return {
      primary: "z-30 scale-100 opacity-100 translate-x-0 translate-y-0 shadow-xl",
      secondary: "z-20 scale-[0.90] opacity-90 translate-x-[12rem] translate-y-4 shadow-md",
      tertiary: "opacity-0 pointer-events-none",
      offscreen_entry: "opacity-0 pointer-events-none",
    };
  } else {
    // Desktop - three cards
    return {
      primary: "z-30 scale-100 opacity-100 translate-x-0 translate-y-0 shadow-xl",
      secondary: "z-20 scale-[0.94] opacity-90 translate-x-[15rem] translate-y-4 shadow-md",
      tertiary: "z-10 scale-[0.88] opacity-70 translate-x-[30rem] translate-y-8 shadow-sm",
      offscreen_entry: "z-0 scale-[0.85] opacity-0 translate-x-[45rem] translate-y-8",
    };
  }
};

const CarouselCard = ({ developer, slotStyle, isMobile }) => {
  const handleImageError = (e) => {
    e.target.onerror = null;
    e.target.src = "https://placehold.co/300x380/94a3b8/ffffff?text=Image+Missing";
  };

  const handleClick = () => {
    if (developer.link) {
      window.location.href = developer.link;
    } else {
      console.warn("No link defined for developer:", developer.name);
    }
  };

  return (
    <div
      onClick={handleClick}
      className={`absolute top-0 w-[280px] sm:w-60 md:w-64 min-h-[320px] sm:min-h-[340px] pb-4 flex flex-col items-start
      bg-white rounded-xl border border-gray-100 transition-all duration-700 ease-in-out transform
      cursor-pointer hover:scale-[1.02] active:scale-[0.98] ${slotStyle} ${
        isMobile ? 'left-1/2 transform -translate-x-1/2' : 'left-0'
      }`}
      style={{ willChange: "transform, opacity" }}
    >
      <div className="w-full h-auto mb-3 rounded-t-xl overflow-hidden aspect-square">
        <img
          src={developer.imageUrl}
          alt={developer.name}
          className="w-full h-full object-cover"
          onError={handleImageError}
        />
      </div>
      <div className="px-4">
        <p className="font-semibold text-gray-800 text-lg leading-snug">
          {developer.name}
        </p>
        <p className="text-blue-600 text-sm mt-0.5">{developer.role}</p>
        <p className="text-gray-500 text-sm mt-2">
          Worked on{" "}
          <span className="font-medium text-gray-700">
            {developer.company
              .replace("Worked on ", "")
              .replace("Worked at ", "")}
          </span>
        </p>
      </div>
    </div>
  );
};

const RotatingCardCarousel = () => {
  const [index, setIndex] = useState(0);
  const [exitingId, setExitingId] = useState(null);
  const [isPaused, setIsPaused] = useState(false);
  const [visibleCards, setVisibleCards] = useState(1); // Start with mobile first
  const items = DEVELOPERS;
  const transitionDuration = 700;

  // ✅ Detect screen size
  useEffect(() => {
    const updateVisibleCards = () => {
      if (window.innerWidth < 768) {
        setVisibleCards(1); // Mobile
      } else if (window.innerWidth < 1024) {
        setVisibleCards(2); // Tablet
      } else {
        setVisibleCards(3); // Desktop
      }
    };

    updateVisibleCards();
    window.addEventListener("resize", updateVisibleCards);
    return () => window.removeEventListener("resize", updateVisibleCards);
  }, []);

  // ✅ Auto-rotate carousel
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      const currentExitingId = items[index].id;
      setExitingId(currentExitingId);
      setTimeout(() => {
        setExitingId(null);
        setIndex((prevIndex) => (prevIndex + 1) % items.length);
      }, transitionDuration);
    }, 3500);
    return () => clearInterval(timer);
  }, [isPaused, index, items, transitionDuration]);

  const SLOT_STYLES = getSlotStyles(visibleCards);

  const renderItems = useMemo(() => {
    const primaryIndex = index;
    const secondaryIndex = (index + 1) % items.length;
    const tertiaryIndex = (index + 2) % items.length;

    return items.map((item, i) => {
      let slotStyle;
      if (item.id === exitingId) slotStyle = UP_EXIT;
      else if (i === primaryIndex) slotStyle = SLOT_STYLES.primary;
      else if (i === secondaryIndex) slotStyle = SLOT_STYLES.secondary;
      else if (i === tertiaryIndex) slotStyle = SLOT_STYLES.tertiary;
      else slotStyle = SLOT_STYLES.offscreen_entry;

      return (
        <CarouselCard 
          key={item.id} 
          developer={item} 
          slotStyle={slotStyle}
          isMobile={visibleCards === 1}
        />
      );
    });
  }, [index, items, exitingId, SLOT_STYLES, visibleCards]);

  // Mobile touch handlers
  const [touchStart, setTouchStart] = useState(0);

  const handleTouchStart = (e) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = (e) => {
    const touchEnd = e.changedTouches[0].clientX;
    if (touchStart - touchEnd > 50) {
      // Swipe left - next
      handleNext();
    } else if (touchEnd - touchStart > 50) {
      // Swipe right - previous
      handlePrevious();
    }
  };

  const handleNext = () => {
    const currentExitingId = items[index].id;
    setExitingId(currentExitingId);
    setTimeout(() => {
      setExitingId(null);
      setIndex((prevIndex) => (prevIndex + 1) % items.length);
    }, transitionDuration / 2);
  };

  const handlePrevious = () => {
    const currentExitingId = items[index].id;
    setExitingId(currentExitingId);
    setTimeout(() => {
      setExitingId(null);
      setIndex((prevIndex) => (prevIndex - 1 + items.length) % items.length);
    }, transitionDuration / 2);
  };

  return (
    <div className="w-full px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Featured <span className="text-blue-600">iOS Developers</span>
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
            Discover top iOS talent from leading companies worldwide
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative mx-auto">
          {/* Mobile Navigation Dots */}
          {visibleCards === 1 && (
            <div className="flex justify-center space-x-2 mb-6">
              {items.map((_, dotIndex) => (
                <button
                  key={dotIndex}
                  onClick={() => {
                    const currentExitingId = items[index].id;
                    setExitingId(currentExitingId);
                    setTimeout(() => {
                      setExitingId(null);
                      setIndex(dotIndex);
                    }, transitionDuration / 2);
                  }}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    dotIndex === index ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          )}

          {/* Main Carousel */}
          <div
            className={`relative mx-auto ${
              visibleCards === 1 
                ? 'w-full max-w-[280px] h-[360px]' 
                : visibleCards === 2 
                ? 'w-full max-w-[40rem] h-[340px]'
                : 'w-full max-w-[52rem] h-[340px]'
            }`}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div className="absolute inset-0 overflow-visible">{renderItems}</div>
            
            {/* Right fade overlay - hidden on mobile */}
            {visibleCards > 1 && (
              <div className="absolute inset-y-0 right-0 w-1/5 bg-gradient-to-l from-gray-50 to-transparent pointer-events-none"></div>
            )}
          </div>

          {/* Mobile Navigation Arrows */}
          {visibleCards === 1 && (
            <div className="flex justify-between items-center mt-6 px-4">
              <button
                onClick={handlePrevious}
                className="p-3 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors shadow-sm"
              >
                <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              
              <span className="text-sm text-gray-600 font-medium">
                {index + 1} / {items.length}
              </span>
              
              <button
                onClick={handleNext}
                className="p-3 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors shadow-sm"
              >
                <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RotatingCardCarousel;