import React from "react";

const Hero = () => {
  return (
    <div className="bg-gray-950 pt-5 pb-5">
      <div className="text-center px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
  <h1 className="text-3xl sm:text-4xl md:text-5xl font-medium text-sky-200/90 mb-4 sm:mb-6">
    Pass Your Next Certification Exam Fast
  </h1>
  <h4 className="text-base sm:text-lg md:text-2xl text-gray-200 space-y-2 sm:space-y-3">
    <span className="block">
      IT Certification Practice Tests. Instant Download
    </span>
    <span className="block">
      Accurate & Verified Exam Questions & Answers by IT Experts, 99.6% Exam Pass Rate
    </span>
    <span className="block">
      15 years in the business, more than 1.2M happy customers.
    </span>
  </h4>
</div>
      <div className="flex justify-center mt-6 ">
        <div className="flex flex-col-2 sm:flex-row gap-2 items-center">
  <input
    type="text"
    placeholder="Search Your Exam"
    className="input input-bordered h-15 text-lg sm:w-50 md:w-90 lg:w-150"
  />
  <button className="bg-lime-600 text-gray-200 font-semibold px-6 h-14 hover:bg-lime-700 transition text-xl">
    Search
  </button>
</div>
      </div>
    </div>
  );
};

export default Hero;
