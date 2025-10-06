import React from "react";

const News = () => {
  const newsLogos = [
    { src: "/NBC.png", alt: "NBC News" },
    { src: "/FOX.png", alt: "FOX News" },
    { src: "/CBSO.png", alt: "CBS News" },
    { src: "/USA today.png", alt: "USA Today" }
  ];

  return (
    <div className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        {/* Header Section - Responsive */}
        <div className="text-center mb-8 sm:mb-12">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
            <span className="text-blue-600">Talrn</span> in the news
          </h1>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            We are recognized as one of the leading platforms for{" "}
            <span className="block sm:inline">on-demand talent.</span>
          </p>
        </div>

        {/* Logos Grid - Responsive Layout */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 max-w-4xl mx-auto">
          {newsLogos.map((logo, index) => (
            <div 
              key={index}
              className="flex items-center justify-center p-4 sm:p-6 bg-gray-50 rounded-xl sm:rounded-2xl border border-gray-200 hover:border-blue-300 transition-all duration-300 hover:shadow-lg transform hover:scale-105"
            >
              <img
                src={logo.src}
                alt={logo.alt}
                className="w-20 h-20 sm:w-28 sm:h-28 lg:w-32 lg:h-32 object-contain filter grayscale hover:grayscale-0 transition-all duration-300"
              />
            </div>
          ))}
        </div>

        {/* Alternative: Horizontal Scroller for Mobile */}
        <div className="lg:hidden mt-6">
          <div className="flex space-x-4 overflow-x-auto pb-4 -mx-4 px-4 scrollbar-hide">
            {newsLogos.map((logo, index) => (
              <div 
                key={index}
                className="flex-shrink-0 w-32 h-32 flex items-center justify-center bg-gray-50 rounded-xl border border-gray-200 p-4"
              >
                <img
                  src={logo.src}
                  alt={logo.alt}
                  className="w-20 h-20 object-contain"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Trust Badge */}
        <div className="text-center mt-8 sm:mt-12">
          <div className="inline-flex items-center bg-blue-50 px-4 sm:px-6 py-3 rounded-full border border-blue-200">
            <svg
              className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span className="text-blue-800 font-semibold text-sm sm:text-base">
              Trusted by leading media outlets worldwide
            </span>
          </div>
        </div>
      </div>

      {/* Custom CSS for hiding scrollbar */}
      <style jsx>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
};

export default News;