// src/components/ClientShowcase.jsx
import React from "react";

const ClientShowcase = () => {
  const clients = [
    { name: "Buyhive", duration: "12 month engagement" },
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

  // Duplicate the array for seamless loop
  const duplicatedClients = [...clients, ...clients];

  return (
    <div className="py-20 px-6 sm:px-10 lg:px-16 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 font-bold text-3xl tracking-wide">
          We’ve helped 250+ clients <span className="text-blue-400">outsource</span> their software development And
          just to name a few...
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Join hundreds of successful companies who trust our iOS talent to
            drive their innovation and growth
          </p>
        </div>

        {/* Animated Client Scroller */}
        <div className="relative">
          {/* Gradient Overlays */}
          <div className="absolute left-0 top-0 w-24 h-full bg-gradient-to-r from-white to-transparent z-10"></div>
          <div className="absolute right-0 top-0 w-24 h-full bg-gradient-to-l from-white to-transparent z-10"></div>

          {/* Scrolling Container */}
          <div className="flex space-x-8 animate-scroll">
            {duplicatedClients.map((client, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-80 bg-gray-50 rounded-2xl p-8 border border-gray-200 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group"
              >
                {/* Client Logo Placeholder */}
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl mb-6 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <span className="text-white font-bold text-lg">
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
                    <span className="text-lg font-bold text-green-600">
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
      `}</style>
    </div>
  );
};

export default ClientShowcase;
