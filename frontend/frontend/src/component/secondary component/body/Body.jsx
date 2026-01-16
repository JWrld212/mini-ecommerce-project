import React, { useState } from "react";
import joe from "../../../assets/images/bgimage.jpg";
import { FaSearch, FaChevronDown } from "react-icons/fa";

const Body = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div
        className="w-full h-[90vh] bg-cover bg-center flex items-center justify-center relative"
        style={{ backgroundImage: `url(${joe})` }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/70"></div>

        {/* Text container */}
        <div className="relative flex flex-col items-center text-center gap-4 px-6">
          <p className="text-3xl md:text-5xl text-white font-bold">
            Unlock the Best Deal Today
          </p>
          <p className="text-xl md:text-2xl text-white font-medium max-w-3xl">
            With our innovative platform, you can effortlessly browse through a
            vast array of products, comparing prices from leading retailers.
          </p>
        </div>

        {/* Floating bottom div */}
        <div
          className="
            absolute left-1/2 bottom-0 
            transform -translate-x-1/2 translate-y-1/2 
            w-[90%] h-[12vh] 
            bg-gray-300 
            flex items-center justify-between
            rounded-lg shadow-lg
            z-20 px-6
          "
        >
          {/* Search Bar */}
          <div className="flex items-center w-[70%] bg-white rounded-full px-4 py-2 shadow">
            <input
              type="text"
              placeholder="Search for products..."
              className="flex-grow outline-none px-2 text-gray-700"
            />
            <FaSearch size={20} className="text-gray-500 cursor-pointer" />
          </div>

          {/* Divider (Vertical Line) */}
          <div className="w-[2px] h-12 bg-gray-400 mx-4"></div>

          {/* Categories Dropdown */}
          <div className="relative cursor-pointer flex items-center gap-2">
            <span
              className="font-medium text-black flex items-center gap-1"
              onClick={() => setOpen(!open)}
            >
             All Categories <FaChevronDown size={16} className="text-gray-600" />
            </span>

            {/* Dropdown menu */}
            {open && (
              <ul className="absolute top-full right-0 mt-2 w-40 bg-white shadow-md rounded-md z-50">
                <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                  Electronics
                </li>
                <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                  Fashion
                </li>
                <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                  Groceries
                </li>
                <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                  Home
                </li>
                <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                  Toys
                </li>
              </ul>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Body;
