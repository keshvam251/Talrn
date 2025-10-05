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
<div className="relative bg-black text-white py-12 px-6 sm:px-10 lg:px-16 overflow-hidden rounded-2xl shadow-2xl my-0 h-[580px] flex items-center border border-gray-800">
      <div className="absolute inset-0 z-0 overflow-hidden">

        <div className="absolute inset-0">
          <img
            src="/bg1.png"
            alt="iPhone background"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Animated gradient overlays */}
       

        {/* Animated background elements */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>

        {/* Grid pattern overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px]"></div>
      </div>

      {/* Content Wrapper */}
      <div className="relative z-10 max-w-7xl mx-auto w-full">
        {/* Animated Main Headline - Reduced spacing */}
        <div
          className={`transform transition-all duration-1000 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <h1 className="text-3xl sm:text-4xl lg:text-4xl font-bold leading-tight tracking-tight mb-4 max-w-4xl">
            The world's largest network of{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-500 to-cyan-400">
              top iOS talent
            </span>
          </h1>

          {/* Enhanced Subtitle - Reduced spacing */}
          <p className="text-lg sm:text-xl text-gray-300 mb-8 max-w-2xl leading-relaxed">
            Save{" "}
            <span className="font-bold text-green-400">70% on staff costs</span>
            , while driving innovation & growth.
            <span className="block text-blue-300 font-semibold mt-1">
              Guaranteed.
            </span>
          </p>
        </div>

        {/* Enhanced Feature Cards Grid - Reduced spacing */}
        <div
          className={`grid grid-cols-1 md:grid-cols-3 gap-4 transform transition-all duration-1000 delay-500 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          {cardData.map((card, index) => (
            <div
              key={index}
              className={`transform transition-all duration-500 hover:scale-105 hover:-translate-y-1`}
            >
              <FeatureCard
                title={card.title}
                description={card.description}
                href={card.href}
                icon={card.icon}
                gradient={card.gradient}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Floating elements - Smaller and positioned better */}
      <div className="absolute top-8 right-8 w-16 h-16 bg-yellow-400/20 rounded-full blur-xl animate-bounce"></div>
      <div className="absolute bottom-16 left-8 w-12 h-12 bg-cyan-400/20 rounded-full blur-xl animate-bounce delay-500"></div>
    </div>
  );
};

export default HeroSection;  