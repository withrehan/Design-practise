import React from "react";
import Wripper from "../Wripper";
import { Link } from "react-router-dom";

const Button = () => {
  return (
    <div className="w-full bg-gray-950">
      <Wripper>
        <div className="flex flex-nowrap  items-center gap-1 sm:gap-2 lg:gap-2 overflow-x-auto lg:overflow-visible px-2">

          <Link className="hover:bg-gray-900 px-3 lg:px-5 py-3 text-sm sm:text-base lg:text-lg whitespace-nowrap" to="/Home">
            HOME
          </Link>

          <a className="hover:bg-gray-900 px-3 lg:px-5 py-3 text-sm sm:text-base lg:text-lg whitespace-nowrap" href="">
            PRIMIEM
          </a>

          <a className="hover:bg-gray-900 px-3 lg:px-5 py-3 text-sm sm:text-base lg:text-lg whitespace-nowrap" href="">
            NEW FILES
          </a>

          <a className="hover:bg-gray-900 px-3 lg:px-5 py-3 text-sm sm:text-base lg:text-lg whitespace-nowrap" href="">
            VEDIO COURSES
          </a>

          <a className="hover:bg-gray-900 px-3 lg:px-5 py-3 text-sm sm:text-base lg:text-lg whitespace-nowrap" href="">
            VOICE SIMULATOR
          </a>

          <a className="hover:bg-gray-900 px-3 lg:px-5 py-3 text-sm sm:text-base lg:text-lg whitespace-nowrap" href="">
            REQUEST EXAM
          </a>

          <a className="hover:bg-gray-900 px-3 lg:px-5 py-3 text-sm sm:text-base lg:text-lg whitespace-nowrap" href="">
            CONTENT US
          </a>

          <a className="hover:bg-gray-900 px-3 lg:px-5 py-3 text-sm sm:text-base lg:text-lg whitespace-nowrap" href="">
            FAQ
          </a>

        </div>
      </Wripper>
    </div>
  );
};

export default Button;