import React from "react";
import { FaHeart, FaStar, FaPlus } from "react-icons/fa";

const ProductCard = ({ 
  image, 
  name, 
  vendor, 
  rating, 
  inStock, 
  price, 
  oldPrice 
}) => {
  return (
    <div
      className="
        w-full bg-white rounded-md  
        shadow-lg overflow-hidden relative flex flex-col
        transition-transform duration-300 ease-in-out
        md:hover:scale-105 md:hover:shadow-2xl
      "
    >
      {/* Wishlist Icon */}
      <div className="absolute top-2 left-2 bg-white rounded-full p-2 shadow cursor-pointer">
        <FaHeart className="text-gray-400 hover:text-red-500 transition" />
      </div>

      {/* Product Image */}
      <div className="w-full h-[180px] flex items-center justify-center bg-gray-100">
        <img src={image} alt={name} className="max-h-[160px] object-contain" />
      </div>

      {/* Card Body */}
      <div className="p-3 flex flex-col flex-1">
        <h3 className="font-semibold text-sm text-gray-800">{name}</h3>
        <p className="text-xs text-gray-500">{vendor}</p>

        {/* Rating + Stock */}
        <div className="flex items-center gap-2 text-xs text-gray-600 mt-1">
          <FaStar className="text-yellow-500" /> 
          <span>{rating}</span>
          <span>| {inStock ? "In stock" : "Out of stock"}</span>
        </div>

        {/* Price Section */}
        <div className="flex items-center justify-between mt-2">
          <div>
            <p className="text-red-600 font-bold text-lg">₦{price}</p>
            {oldPrice && (
              <p className="line-through text-gray-400 text-sm">₦{oldPrice}</p>
            )}
          </div>

          {/* Add to Cart */}
          <button className="bg-orange-500 text-white p-2 rounded-full hover:bg-orange-600 transition">
            <FaPlus size={14} />
          </button>
        </div>

        {/* Compare Price Button */}
        <button className="mt-3 bg-black text-white py-2 rounded-md text-sm font-medium hover:bg-gray-800 transition">
          Compare Price
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
