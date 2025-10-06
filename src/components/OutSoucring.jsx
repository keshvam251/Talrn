import React from 'react';

const OutSourcing = () => {
  return (
    // Adjusted padding for better mobile view
    <div className="my-10 py-12 px-6 sm:px-12 lg:px-16 bg-blue-600 text-white rounded-2xl shadow-lg flex flex-col lg:flex-row justify-between items-center gap-8 lg:gap-4">
      
      {/* Left Content */}
      <div className="text-center lg:text-left w-full">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-4">
          Start your outsourcing<br />
          {/* Fixed text color to be visible against the blue background */}
          <span className="text-blue-200">journey today</span>
        </h2>
        
        {/* Features List - Rebuilt for responsiveness */}
        <div className="mt-8 flex flex-col sm:flex-row sm:justify-center lg:justify-start gap-y-4 gap-x-8">
          <div className="flex items-center justify-center sm:justify-start text-lg">
            <span className="text-2xl mr-3 text-blue-300">✓</span>
            <span>Independent</span>
          </div>
          <div className="flex items-center justify-center sm:justify-start text-lg">
            <span className="text-2xl mr-3 text-blue-300">✓</span>
            <span>Secure</span>
          </div>
          <div className="flex items-center justify-center sm:justify-start text-lg">
            <span className="text-2xl mr-3 text-blue-300">✓</span>
            <span>Transparent</span>
          </div>
        </div>
      </div>

      {/* Right Content - Button */}
      <div className="w-full lg:w-auto flex-shrink-0">
        {/* Made button full-width on mobile, auto-width on large screens */}
        <button className="w-full lg:w-auto px-8 py-4 bg-white text-blue-600 text-lg font-semibold rounded-xl hover:bg-gray-200 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl">
          View Profiles
        </button>
      </div>
    </div>
  );
};

export default OutSourcing;
