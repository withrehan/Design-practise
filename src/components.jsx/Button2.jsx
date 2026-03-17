import React from "react";
import Wripper from "../Wripper";
import { Link } from "react-router-dom";

const Button2 = () => {
  return (
    <div className="w-full bg-blue-400 text-amber-100">
      <Wripper>
        <div className="p-3 flex flex-nowrap gap-1 sm:gap-4 lg:gap-4 items-center overflow-x-auto">

          {/* Title */}
          <h1 className=" text-sm sm:text-base sm:pr-4  md:text-lg lg:text-2xl font-medium flex-nowrap">
            Practice Exams:
          </h1>

          {/* Desktop only buttons */}
          <Link to="/Microsoft" className="  hover:text-blue-900 sm:px-1 md:px-1 px-2 py-1 text-sm lg:text-xl transition-colors duration-200">Microsoft</Link>
          <Link to="/Cisco" className="   hover:text-blue-900 sm:px-1 md:px-1 px-2 py-1 text-sm lg:text-xl transition-colors duration-200">Cisco</Link>
          <Link to="/CompTIA" className="  hover:text-blue-900 sm:px-1 md:px-1 lg:px-2 xl:px-2 2xl:px-2 py-1 text-sm lg:text-xl transition-colors duration-200">CompTIA</Link>
          <Link to="/Amazon" className="  hover:text-blue-900 sm:px-1 md:px-1 px-2 py-1 text-sm lg:text-xl transition-colors duration-200">Amazon</Link>

          {/* Google button - always visible */}
          <Link to="/gogle" className="hover:text-blue-900 lg:px-2 xl:px-2 2xl:px-2 py-1 text-sm sm:text-base md:text-lg lg:text-xl transition-colors duration-200">
            Google
          </Link>

          {/* Other desktop buttons */}
          <a href="" className="  hover:text-blue-900 px-2 py-1 text-sm lg:text-xl transition-colors duration-200">Fortinet</a>
          <a href="" className="  hover:text-blue-900 px-2 py-1 text-sm lg:text-xl transition-colors duration-200">PMI</a>
          <a href="" className="  hover:text-blue-900 px-2 py-1 text-sm lg:text-xl transition-colors duration-200">Servise Now</a>
          <a href="" className=" hover:text-blue-900 px-2 py-1 text-sm lg:text-xl transition-colors duration-200">About</a>

        </div>
      </Wripper>
    </div>
  );
};

export default Button2;