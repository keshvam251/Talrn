import React, { useState, useEffect } from "react";
import FeatureCard from "./Home/FeaturedCard";

const cardData = [
  {
    title: "Premium Plan",
    description: "$160 /month",
    href: "#",
    icon: "⭐",
    gradient: "from-blue-600 to-blue-600",
    buttonText: "Know More",
  },
  {
    title: "Standard Plan",
    description: "$120 /month",
    href: "#",
    icon: "👨‍💻",
    gradient: "from-blue-600 to-blue-600",
    buttonText: "Learn More",
  },
  {
    title: "Starter Plan",
    description: "$80 /month",
    href: "#",
    icon: "🚀",
    gradient: "from-blue-600 to-blue-600",
    buttonText: "Get Started",
  },
];

const Experience = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="relative bg-black text-white py-12 px-4 sm:px-8 lg:px-16 overflow-hidden rounded-2xl shadow-2xl my-0 min-h-[600px] flex flex-col justify-center border border-gray-800">
      {/* ===== Background ===== */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          src="/bgg1.png"
          alt="Background"
          className="w-full h-full object-cover object-center"
        />

        {/* Gradient overlays for better contrast */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/50 to-black/70"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/80"></div>

        {/* Blurred accent lights */}
        <div className="absolute top-1/4 left-1/4 w-32 sm:w-40 h-32 sm:h-40 bg-blue-500/15 rounded-full blur-2xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-40 sm:w-56 h-40 sm:h-56 bg-purple-500/15 rounded-full blur-2xl animate-pulse delay-1000"></div>

        {/* Optional subtle grid overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px]"></div>
      </div>

      {/* ===== Content ===== */}
      <div className="relative z-10 max-w-7xl mx-auto w-full text-center sm:text-left">
        {/* Heading */}
        <div
          className={`transform transition-all duration-1000 ${
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-10 opacity-0"
          }`}
        >
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-snug sm:leading-tight tracking-tight mb-4 max-w-4xl mx-auto sm:mx-0">
            Experience Talrn's managed services.{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-400 to-blue-400">
              top iOS talent
            </span>
          </h1>
          <p className="text-base sm:text-lg text-gray-300 mb-8 max-w-xl sm:max-w-2xl mx-auto sm:mx-0 leading-relaxed">
            Full-scale resource augmentation with a dedicated success manager to
            manage your team's performance. Book a free call with our team.
          </p>
        </div>

        {/* Cards */}
        <div
          className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 transform transition-all duration-1000 delay-500 ${
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-10 opacity-0"
          }`}
        >
          {cardData.map((card, index) => (
            <div
              key={index}
              className="transform transition-all duration-300 hover:scale-105 hover:-translate-y-1"
            >
              <FeatureCard
                title={card.title}
                description={card.description}
                href={card.href}
                icon={card.icon}
                gradient={card.gradient}
                buttonText={card.buttonText}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Floating lights */}
      <div className="absolute top-6 right-6 w-8 sm:w-10 h-8 sm:h-10 bg-yellow-400/20 rounded-full blur-xl animate-bounce"></div>
      <div className="absolute bottom-8 left-6 w-8 sm:w-10 h-8 sm:h-10 bg-cyan-400/20 rounded-full blur-xl animate-bounce delay-500"></div>
    </div>
  );
};

export default Experience;
