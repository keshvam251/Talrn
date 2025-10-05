import React from "react";

const News = () => {
  return (
    <div>
      <div className="text-3xl font-semibold">
        <span className="text-blue-600 text-3xl mr-3">Talrn</span>
        in the news
      </div>
      <p className="text-gray-600">
        We are recognized as one of the leading platforms for <br />
        on-demand talent.
      </p>
      <div className="mt-12 flex justify-center">
          <img
            src="/NBC.png"
            alt="News background"
            className="w-44 h-44 object-cover  shadow-lg"
          />
          <img
            src="/FOX.png"
            alt="News background"
            className="w-444 h-44 object-cover  shadow-lg ml-40"
          />
          <img
            src="/CBSO.png"
            alt="News background"
            className="w-44 h-44 object-cover  shadow-lg ml-40"
          />
          <img
            src="/USA today.png"
            alt="News background"
            className="w-44 h-44 object-cover  shadow-lg ml-40"
          />
        </div>
       
    </div>
  );
};

export default News;
