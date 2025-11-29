import React, { useState } from 'react';

const CareerToolSection = () => {
  const [isAnnual, setIsAnnual] = useState(true); 

  const togglePricing = () => {
    setIsAnnual(!isAnnual);
  };

  return (
    <div className="flex flex-col items-center justify-center px-4 py-10 sm:p-10 bg-white text-center">
     
      <div className="relative mb-8">
        <div className="py-2 px-4 sm:px-6 rounded-full border-4 border-double border-[#FFC0A8] bg-white shadow-lg flex items-center justify-center space-x-2">
          <span className="text-xs sm:text-sm md:text-base font-semibold text-gray-800">
            Best price ever
          </span>
      
          <div className="w-6 h-6 sm:w-8 sm:h-8 ml-2 sm:ml-3 rounded-full bg-gradient-to-r from-[#FF5733] to-[#FFA500] flex items-center justify-center">
            <svg
              className="w-3 h-3 sm:w-4 sm:h-4 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              ></path>
            </svg>
          </div>
        </div>
        
        <div className="absolute inset-0 rounded-full border border-[#FF5733] opacity-50 pointer-events-none"></div>
      </div>

      
      <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-medium text-black leading-tight max-w-[90%] sm:max-w-3xl md:max-w-4xl mb-10">
        Get hired faster with career tools approved by recruiters.
      </h1>

     
      <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4 mb-10">
        <p className="text-lg sm:text-2xl md:text-3xl font-normal text-gray-800">
          Annual Pricing <span className="block sm:inline">(save up to 24%)</span>
        </p>

    
        <button
          onClick={togglePricing}
          className={`relative w-14 h-8 sm:w-20 sm:h-10 rounded-full transition-all duration-300 ${
            isAnnual
              ? 'bg-gradient-to-r from-[#FF5733] to-[#F72585] shadow-lg'
              : 'bg-gray-300'
          } p-1 flex items-center`}
          aria-checked={isAnnual}
          role="switch"
        >
          <div
            className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-white shadow-md transform transition-transform duration-300 ease-in-out ${
              isAnnual ? 'translate-x-6 sm:translate-x-10' : 'translate-x-0'
            }`}
          ></div>
        </button>
      </div>

    
      <div className="relative mt-4 w-full flex justify-center">
         

     
        <div className="w-[90%] sm:w-auto py-3 sm:py-4 px-6 sm:px-20 md:px-32 lg:px-40 rounded-xl bg-gradient-to-r from-[#FF6347] to-[#FFA500] shadow-2xl">
          <p className="text-white text-sm sm:text-lg md:text-xl">
            Includes a consultation with our expert (a $210 value)
          </p>
        </div>
      </div>
    </div>
  );
};

export default CareerToolSection;