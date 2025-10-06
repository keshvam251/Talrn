// src/components/HeroSection.jsx
import React, { useState, useEffect } from "react";
import FeatureCard from "./FeaturedCard";

// Enhanced card data with icons and additional properties
const cardData = [
  {
    title: "Featured works on Talrn",
    description: "Explore the best works delivered by developers",
    href: "#",
    icon: "⭐",
    gradient: "from-blue-600 to-blue-600",
    delay: "0",
  },
  {
    title: "See all profiles on Talrn",
    description: "Discover top developer profiles available on Talrn",
    href: "#",
    icon: "👨‍💻",
    gradient: "from-blue-600 to-blue-600",
    delay: "200",
  },
  {
    title: "Apply as a developer",
    description: "Start your journey as a developer with Talrn",
    href: "#",
    icon: "🚀",
    gradient: "from-blue-600 to-blue-600",
    delay: "400",
  },
];

const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="relative bg-black text-white py-8 px-4 sm:py-12 sm:px-6 lg:px-8 xl:px-16 overflow-hidden rounded-none sm:rounded-2xl shadow-2xl my-0 min-h-[500px] sm:min-h-[580px] lg:h-[580px] flex items-center border-0 sm:border border-gray-800">
      
      {/* Background Section */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {/* Main Background Image */}
        <div className="absolute inset-0">
          <img
            src="/bg1.png"
            alt="iPhone background"
            className="w-full h-full object-cover object-center"
          />
        </div>

        {/* Gradient Overlays for Better Readability */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/60 to-black/80 sm:from-black/70 sm:via-black/50 sm:to-black/70"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/90"></div>

        {/* Animated Background Elements - Smaller on Mobile */}
        <div className="absolute top-1/4 left-4 sm:left-1/4 w-32 h-32 sm:w-48 sm:h-48 lg:w-64 lg:h-64 bg-blue-500/10 rounded-full blur-xl sm:blur-2xl lg:blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-4 sm:right-1/4 w-48 h-48 sm:w-64 sm:h-64 lg:w-96 lg:h-96 bg-purple-500/10 rounded-full blur-xl sm:blur-2xl lg:blur-3xl animate-pulse delay-1000"></div>

        {/* Grid Pattern Overlay - Lighter on Mobile */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] sm:bg-[size:64px_64px]"></div>
      </div>

      {/* Content Wrapper */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-2 sm:px-0">
        {/* Main Headline - Responsive Typography */}
        <div
          className={`transform transition-all duration-1000 text-center sm:text-left ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <h1 className="text-2xl xs:text-3xl sm:text-4xl md:text-4xl lg:text-4xl xl:text-5xl font-bold leading-tight tracking-tight mb-4 sm:mb-6 max-w-4xl mx-auto sm:mx-0">
            The world's largest network of{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-500 to-cyan-400 block sm:inline">
              top iOS talent
            </span>
          </h1>

          {/* Subtitle - Responsive Sizing */}
          <p className="text-base sm:text-lg lg:text-xl text-gray-300 mb-6 sm:mb-8 max-w-2xl mx-auto sm:mx-0 leading-relaxed px-2 sm:px-0">
            Save{" "}
            <span className="font-bold text-green-400">70% on staff costs</span>
            , while driving innovation & growth.
            <span className="block text-blue-300 font-semibold mt-1 sm:mt-2 text-sm sm:text-base">
              Guaranteed.
            </span>
          </p>
        </div>

        {/* Feature Cards Grid - Responsive Layout */}
        <div
          className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-6 transform transition-all duration-1000 delay-300 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          {cardData.map((card, index) => (
            <div
              key={index}
              className={`transform transition-all duration-300 hover:scale-105 hover:-translate-y-1 ${
                index === 1 ? "sm:hidden lg:block" : "" // Hide middle card on tablet, show on mobile and desktop
              }`}
            >
              <FeatureCard
                title={card.title}
                description={card.description}
                href={card.href}
                icon={card.icon}
                gradient={card.gradient}
                // Add mobile-specific props if needed
                isMobile={true}
              />
            </div>
          ))}
        </div>

        {/* Additional Mobile CTA Button */}
        <div className="sm:hidden mt-6 transform transition-all duration-1000 delay-700 text-center">
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition-all duration-300 shadow-lg transform hover:scale-105">
            Get Started Today
          </button>
        </div>
      </div>

      {/* Floating Elements - Responsive Positioning & Sizing */}
      <div className="absolute top-4 right-4 sm:top-8 sm:right-8 w-8 h-8 sm:w-12 sm:h-12 lg:w-16 lg:h-16 bg-yellow-400/20 rounded-full blur-lg sm:blur-xl animate-bounce"></div>
      <div className="absolute bottom-8 left-4 sm:bottom-16 sm:left-8 w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 bg-cyan-400/20 rounded-full blur-lg sm:blur-xl animate-bounce delay-500"></div>
      
      {/* Additional Mobile-only Floating Element */}
      <div className="sm:hidden absolute top-1/2 right-1/4 w-6 h-6 bg-purple-400/20 rounded-full blur-md animate-pulse delay-700"></div>
    </div>
  );
};

export default HeroSection;