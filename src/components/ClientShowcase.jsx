// src/components/ClientShowcase.jsx
import React from "react";

const ClientShowcase = () => {
  const clients = [
    { name: "Buyhive", duration: "12 month engagement", logo: "/bg1.png" },
    { name: "Mogul", duration: "12 month engagement" },
    { name: "Bracketology", duration: "12 month engagement" },
    { name: "RXR", duration: "12 month engagement" },
    { name: "Remoteshare", duration: "12 month engagement" },
    { name: "Assuricare", duration: "12 month engagement" },
    { name: "Arkstone", duration: "12 month engagement" },
    { name: "Videobomb", duration: "12 month engagement" },
    { name: "Farechild", duration: "12 month engagement" },
    { name: "Aurum", duration: "12 month engagement" },
  ];

  const duplicatedClients = [...clients, ...clients];

  return (
    <div className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 xl:px-16 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-8 sm:mb-12 lg:mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
            We've helped <span className="text-blue-600">250+ clients</span>{" "}
            <span className="text-blue-400">outsource</span> their software development
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
            And just to name a few... Join hundreds of successful companies who trust our iOS talent.
          </p>
        </div>

        {/* Mobile Horizontal Scroll (visible only on mobile) */}
        <div className="lg:hidden relative">
          <div className="flex space-x-4 overflow-x-auto pb-4 -mx-4 px-4 scrollbar-hide snap-x snap-mandatory">
            {clients.slice(0, 6).map((client, index) => (
              <div
                key={index}
                className="flex-shrink-0 snap-center w-64 bg-gray-50 rounded-xl p-5 border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300"
              >
                {/* Client Logo */}
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl mb-4 flex items-center justify-center">
                  <span className="text-white font-bold text-base">
                    {client.name.charAt(0)}
                  </span>
                </div>

                {/* Client Name */}
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {client.name}
                </h3>

                {/* Engagement Duration */}
                <div className="flex items-center text-gray-600 text-sm mb-3">
                  <svg
                    className="w-4 h-4 mr-1 text-green-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <span className="font-medium">{client.duration}</span>
                </div>

                {/* Success Metric */}
                <div className="p-2 bg-green-50 rounded border border-green-200">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-green-800">Success Rate</span>
                    <span className="text-sm font-bold text-green-600">95%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {/* Scroll indicator for mobile */}
          <div className="text-center mt-4 text-sm text-gray-500">
            ← Scroll to see more →
          </div>
        </div>

        {/* Desktop Auto-scroll (hidden on mobile) */}
        <div className="hidden lg:block relative">
          {/* Gradient Overlays */}
          <div className="absolute left-0 top-0 w-24 h-full bg-gradient-to-r from-white to-transparent z-10"></div>
          <div className="absolute right-0 top-0 w-24 h-full bg-gradient-to-l from-white to-transparent z-10"></div>

          {/* Scrolling Container */}
          <div className="flex space-x-6 animate-scroll">
            {duplicatedClients.map((client, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-72 bg-gray-50 rounded-2xl p-7 border border-gray-200 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group"
              >
                {/* Client Logo */}
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl mb-6 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <span className="text-white font-bold text-xl">
                    {client.name.charAt(0)}
                  </span>
                </div>

                {/* Client Name */}
                <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-300">
                  {client.name}
                </h3>

                {/* Engagement Duration */}
                <div className="flex items-center text-gray-600">
                  <svg
                    className="w-5 h-5 mr-2 text-green-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <span className="font-semibold">{client.duration}</span>
                </div>

                {/* Success Metric */}
                <div className="mt-4 p-3 bg-green-50 rounded-lg border border-green-200">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-green-800">Success Rate</span>
                    <span className="text-lg font-bold text-green-600">95%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tablet Grid (hidden on mobile and desktop) */}
        <div className="hidden sm:block lg:hidden">
          <div className="grid grid-cols-2 gap-4 md:gap-6 max-w-4xl mx-auto">
            {clients.slice(0, 6).map((client, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-xl p-5 border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 transform hover:-translate-y-1"
              >
                {/* Client Logo */}
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl mb-4 flex items-center justify-center">
                  <span className="text-white font-bold text-base">
                    {client.name.charAt(0)}
                  </span>
                </div>

                {/* Client Name */}
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {client.name}
                </h3>

                {/* Engagement Duration */}
                <div className="flex items-center text-gray-600 text-sm mb-3">
                  <svg
                    className="w-4 h-4 mr-1 text-green-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <span className="font-medium">{client.duration}</span>
                </div>

                {/* Success Metric */}
                <div className="p-2 bg-green-50 rounded border border-green-200">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-green-800">Success Rate</span>
                    <span className="text-sm font-bold text-green-600">95%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="text-center mt-10 sm:mt-12 lg:mt-16">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 max-w-2xl mx-auto">
            <div className="text-center p-3 sm:p-4">
              <div className="text-xl sm:text-2xl font-bold text-blue-600">250+</div>
              <div className="text-xs sm:text-sm text-gray-600 mt-1">Happy Clients</div>
            </div>
            <div className="text-center p-3 sm:p-4">
              <div className="text-xl sm:text-2xl font-bold text-green-600">95%</div>
              <div className="text-xs sm:text-sm text-gray-600 mt-1">Success Rate</div>
            </div>
            <div className="text-center p-3 sm:p-4">
              <div className="text-xl sm:text-2xl font-bold text-purple-600">12M+</div>
              <div className="text-xs sm:text-sm text-gray-600 mt-1">Hours Delivered</div>
            </div>
            <div className="text-center p-3 sm:p-4">
              <div className="text-xl sm:text-2xl font-bold text-orange-600">24h</div>
              <div className="text-xs sm:text-sm text-gray-600 mt-1">Avg. Response</div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(calc(-288px * 5));
          }
        }
        .animate-scroll {
          animation: scroll 40s linear infinite;
        }
        .animate-scroll:hover {
          animation-play-state: paused;
        }

        /* Hide scrollbar for mobile horizontal scroll */
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }

        /* Snap scrolling for mobile */
        .snap-x {
          scroll-snap-type: x mandatory;
        }
        .snap-mandatory {
          scroll-snap-stop: always;
        }
        .snap-center {
          scroll-snap-align: center;
        }
      `}</style>
    </div>
  );
};

export default ClientShowcase;