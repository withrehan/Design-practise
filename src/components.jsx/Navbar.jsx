import React from "react";
import Wripper from "../Wripper";
import { FaSearch, FaShoppingBasket, FaUser } from "react-icons/fa";

const Navbar = () => {
  return (
    <div className="w-full bg-gray-950">
      <Wripper>
        <div className="flex items-center justify-between px-2 sm:px-3 py-3">

          {/* Logo */}
          <div>
            <a className="text-xl sm:text-2xl sm:pr-2 md:text-3xl lg:text-4xl font-bold text-sky-500">
              ExamCollection
            </a>
          </div>

          {/* Search + Icons */}
          <div className="flex items-center gap-2 sm:gap-3">

            {/* Search */}
            <div className="relative">
              <input
                type="text"
                placeholder="Search"
                className="w-28 sm:w-36 md:w-44 lg:w-52 xl:w-60 
                pl-3 pr-8 py-1.5 text-sm 
                border rounded-md 
                focus:outline-none focus:ring-2 focus:ring-gray-300"
              />

              <FaSearch className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
            </div>

            {/* User */}
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-gray-900 hover:bg-gray-800 flex items-center justify-center text-white cursor-pointer">
              <FaUser className="text-sm sm:text-base" />
            </div>

            {/* Basket */}
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-gray-900 hover:bg-gray-800 flex items-center justify-center text-gray-300 cursor-pointer">
              <FaShoppingBasket className="text-sm sm:text-base" />
            </div>

          </div>
        </div>
      </Wripper>
    </div>
  );
};

export default Navbar;