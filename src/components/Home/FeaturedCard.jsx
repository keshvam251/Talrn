// src/components/Home/FeaturedCard.jsx
import React from "react";

const FeatureCard = ({ title, description, href, icon, gradient, buttonText }) => {
  return (
    <div
      className={`group relative block p-6 rounded-2xl shadow-lg transition-all duration-300 transform hover:-translate-y-1 bg-gradient-to-r ${gradient} text-white flex flex-col justify-between`}
    >
      <div>
        {/* Icon */}
        {icon && <div className="text-3xl mb-4">{icon}</div>}

        {/* Title & description */}
        <h3 className="text-xl font-semibold mb-2">{title}</h3>
        <p className="text-base mb-4">{description}</p>
      </div>

      {/* Button */}
      {buttonText && (
        <a
          href={href}
          className="mt-auto inline-block bg-white text-black font-semibold px-4 py-2 rounded-lg text-center hover:bg-blue-600 transition border border-white"
        >
          {buttonText}
        </a>
      )}
    </div>
  );
};

export default FeatureCard;
