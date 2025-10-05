import React from 'react';

const OutSourcing = () => {
  return (
    <div className="my-10 py-12 px-8 sm:px-12 lg:px-16 border border-gray-200 bg-blue-600 text-white rounded-2xl shadow-lg flex flex-col lg:flex-row justify-between items-center">
      {/* Left Content */}
      <div className="text-center lg:text-left mb-6 lg:mb-0">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-4">
          Start your outsourcing<br />
          <span className="text-blue-600">journey today</span>
        </h2>
        
        {/* Features List */}
        <div className="flex flex-col sm:flex-row lg:flex-col gap-4 sm:gap-6 lg:gap-3 mt-6">
          <div className="flex items-center text-lg text-white">
            <span className="text-2xl mr-3">☉</span>
            Independent
             <span className="text-2xl mr-2 ml-20" >☉</span>
             Secure
             <span className="text-2xl mr-2 ml-20" >☉</span>
             Transparent
          </div>
          
            
         
          
        </div>
      </div>

      {/* Right Content - Button */}
      <div className="lg:text-right">
        <button className="px-8 py-4 bg-white text-black text-lg font-semibold rounded-xl hover:bg-blue-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl">
          View Profiles
        </button>
      </div>
    </div>
  );
};

export default OutSourcing;