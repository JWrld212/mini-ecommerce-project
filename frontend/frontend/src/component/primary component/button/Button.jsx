import React from "react";
import { motion } from "framer-motion";

const Button = ({ text, style, loading, children, ...rest }) => {
  // Shake animation
  const shake = {
    x: [0, -8, 8, -8, 8, 0], // moves left & right
    transition: { duration: 0.5 }, // 0.5s total
  };

  return (
    <motion.button
      whileTap={shake} // 🔥 trigger when clicked
      className={`${style} flex items-center justify-center rounded-md disabled:opacity-60`}
      disabled={loading}
      {...rest}
    >
      {loading ? (
        <span className="flex items-center gap-2">
          {/* Spinner */}
          <svg
            className="animate-spin h-5 w-5 text-white"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
            />
          </svg>
          Processing...
        </span>
      ) : (
        children || text
      )}
    </motion.button>
  );
};

export default Button;
