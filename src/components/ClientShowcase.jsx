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
    <div className="py-16 px-4 sm:px-8 lg:px-16 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-10 sm:mb-16 font-bold text-2xl sm:text-3xl leading-tight tracking-wide">
          We’ve helped 250+ clients{" "}
          <span className="text-blue-400">outsource</span> their software
          development. <br className="hidden sm:block" />
          And just to name a few...
          <p className="text-base sm:text-lg text-gray-600 mt-3 max-w-2xl mx-auto font-normal">
            Join hundreds of successful companies who trust our iOS talent to
            drive their innovation and growth.
          </p>
        </div>

        {/* Animated Client Scroller */}
        <div className="relative">
          {/* Gradient Overlays (hidden on phones for visibility) */}
          <div className="absolute left-0 top-0 w-12 sm:w-24 h-full bg-gradient-to-r from-white to-transparent z-10 hidden sm:block"></div>
          <div className="absolute right-0 top-0 w-12 sm:w-24 h-full bg-gradient-to-l from-white to-transparent z-10 hidden sm:block"></div>

          {/* Scrolling Container */}
          <div className="flex space-x-4 sm:space-x-8 animate-scroll sm:overflow-hidden overflow-x-auto snap-x snap-mandatory touch-pan-x">
            {duplicatedClients.map((client, index) => (
              <div
                key={index}
                className="flex-shrink-0 snap-center w-[85%] sm:w-60 md:w-72 lg:w-80 bg-gray-50 rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group"
              >
                {/* Client Logo Placeholder */}
                <div className="w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl mb-5 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <span className="text-white font-bold text-lg sm:text-xl">
                    {client.name.charAt(0)}
                  </span>
                </div>

                {/* Client Name */}
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2 sm:mb-3 group-hover:text-blue-600 transition-colors duration-300">
                  {client.name}
                </h3>

                {/* Engagement Duration */}
                <div className="flex items-center text-gray-600 text-sm sm:text-base">
                  <svg
                    className="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-green-500"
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
                <div className="mt-3 sm:mt-4 p-3 bg-green-50 rounded-lg border border-green-200">
                  <div className="flex items-center justify-between">
                    <span className="text-xs sm:text-sm text-green-800">
                      Success Rate
                    </span>
                    <span className="text-base sm:text-lg font-bold text-green-600">
                      95%
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(calc(-320px * 5));
          }
        }
        .animate-scroll {
          animation: scroll 40s linear infinite;
        }
        .animate-scroll:hover {
          animation-play-state: paused;
        }

        @media (max-width: 640px) {
          .animate-scroll {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
};

export default ClientShowcase;
