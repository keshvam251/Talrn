import React, { useMemo, useState, useEffect } from "react";

const DEVELOPERS = [
  {
    id: 1,
    name: "Garg R",
    role: "Senior iOS Developer",
    company: "Worked on PayTM",
    imageUrl: "/i1.webp",
    link: "/developers/garg-r",
  },
  {
    id: 2,
    name: "Pradhan R",
    role: "Lead iOS Developer",
    company: "Worked on Standard Chartered",
    imageUrl: "/i2.webp",
    link: "/developers/pradhan-r",
  },
  {
    id: 3,
    name: "Diouf O",
    role: "Senior iOS Developer",
    company: "Worked at Apple",
    imageUrl: "/i3.avif",
    link: "/developers/diouf-o",
  },
  {
    id: 4,
    name: "Aisha K",
    role: "iOS Architect",
    company: "Worked on Microsoft",
    imageUrl: "/i4.avif",
    link: "/developers/aisha-k",
  },
  {
    id: 5,
    name: "Kenji T",
    role: "Junior iOS Dev",
    company: "Worked on Nintendo",
    imageUrl: "/i5.webp",
    link: "/developers/kenji-t",
  },
  {
    id: 6,
    name: "Elena Z",
    role: "Senior iOS Dev",
    company: "Worked on Google",
    imageUrl: "/i4.avif",
    link: "/developers/elena-z",
  },
];

const UP_EXIT = "z-40 scale-100 opacity-0 translate-x-0 -translate-y-[150%]";

// ✅ Helper function to set slot styles dynamically
const getSlotStyles = (visibleCards) => {
  if (visibleCards === 1) {
    return {
      primary: "z-30 scale-100 opacity-100 translate-x-0 translate-y-0 shadow-xl",
      secondary: "opacity-0 pointer-events-none",
      tertiary: "opacity-0 pointer-events-none",
      offscreen_entry: "opacity-0 pointer-events-none",
    };
  } else if (visibleCards === 2) {
    return {
      primary: "z-30 scale-100 opacity-100 translate-x-0 translate-y-0 shadow-xl",
      secondary:
        "z-20 scale-[0.95] opacity-90 translate-x-[17rem] translate-y-4 shadow-md",
      tertiary: "opacity-0 pointer-events-none",
      offscreen_entry: "opacity-0 pointer-events-none",
    };
  } else {
    // Desktop (3 visible)
    return {
      primary: "z-30 scale-100 opacity-100 translate-x-0 translate-y-0 shadow-xl",
      secondary:
        "z-20 scale-[0.96] opacity-90 translate-x-[18rem] translate-y-4 shadow-md",
      tertiary:
        "z-10 scale-[0.92] opacity-70 translate-x-[36rem] translate-y-8 shadow-sm",
      offscreen_entry:
        "z-0 scale-[0.9] opacity-0 translate-x-[54rem] translate-y-8",
    };
  }
};

const CarouselCard = ({ developer, slotStyle }) => {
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
      className={` overflow-hidden absolute top-0 left-0 w-64 min-h-[380px] pb-4 flex flex-col items-start
      bg-white rounded-xl border border-gray-100 transition-all duration-700 ease-in-out transform
      cursor-pointer hover:scale-[1.02] active:scale-[0.98] ${slotStyle}`}
      style={{ willChange: "transform, opacity" }}
    >
      <div className="w-full h-auto mb-4 rounded-t-xl overflow-hidden aspect-square">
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
  const [visibleCards, setVisibleCards] = useState(3);
  const items = DEVELOPERS;
  const transitionDuration = 700;

  // ✅ Detect screen size
  useEffect(() => {
    const updateVisibleCards = () => {
      if (window.innerWidth < 640) setVisibleCards(1);
      else if (window.innerWidth < 1024) setVisibleCards(2);
      else setVisibleCards(3);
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
        <CarouselCard key={item.id} developer={item} slotStyle={slotStyle} />
      );
    });
  }, [index, items, exitingId, SLOT_STYLES]);

  return (
    <div
      className="relative mx-auto min-h-[28rem] w-full sm:w-[40rem] lg:w-[52rem]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="absolute inset-0 overflow-visible">{renderItems}</div>
      {/* Right fade overlay */}
      <div className="absolute inset-y-0 right-0 w-1/5 bg-gradient-to-l from-gray-50 to-transparent pointer-events-none"></div>
    </div>
  );
};

export default RotatingCardCarousel;