import React, { useState, useRef, useEffect, useContext } from "react";
import log from "../../../assets/images/log2.png";
import { FaShoppingCart, FaChevronDown } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../../context/AuthContext";
import { CartContext } from "../../../context/CartContext"; // 🛒 import cart context

const Nav = () => {
  const [open, setOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const navigate = useNavigate();
  const { user, logout } = useContext(AuthContext);
  const { cart } = useContext(CartContext); // 🛒 use cart context

  const categoriesRef = useRef(null);
  const authRef = useRef(null);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        categoriesRef.current &&
        !categoriesRef.current.contains(event.target)
      ) {
        setOpen(false);
      }
      if (authRef.current && !authRef.current.contains(event.target)) {
        setAuthOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Optional — auto refresh user data
  useEffect(() => {
    const interval = setInterval(() => {
      const storedUser = JSON.parse(localStorage.getItem("user"));
      if (storedUser && storedUser.name !== user?.name) {
        window.location.reload();
      }
    }, 5000);
    return () => clearInterval(interval);
  }, [user]);

  // 🛒 Calculate total quantity
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="w-full h-[17vh] bg-white flex items-center justify-around px-8 relative">
      {/* Logo */}
      <div className="w-[10%] cursor-pointer" onClick={() => navigate("/")}>
        <img className="w-full h-fit" src={log} alt="logo" />
      </div>

      {/* Navigation Links */}
      <ul className="flex gap-10 text-black font-semibold relative">
        <li
          className="cursor-pointer hover:text-gray-500"
          onClick={() => navigate("/")}
        >
          Home
        </li>
        <li
          className="cursor-pointer hover:text-gray-500"
          onClick={() => navigate("/products")}
        >
          Products
        </li>
        <li
          ref={categoriesRef}
          className="cursor-pointer hover:text-gray-500 flex items-center gap-1 relative"
          onClick={() => setOpen(!open)}
        >
          Categories <FaChevronDown size={14} />
          {open && (
            <ul className="absolute top-8 left-0 bg-white shadow-md rounded-md w-40 p-2 z-50">
              <li className="px-3 py-2 hover:bg-gray-100 cursor-pointer">
                Electronics
              </li>
              <li className="px-3 py-2 hover:bg-gray-100 cursor-pointer">
                Fashion
              </li>
              <li className="px-3 py-2 hover:bg-gray-100 cursor-pointer">
                Home & Kitchen
              </li>
            </ul>
          )}
        </li>
        <li className="cursor-pointer hover:text-gray-500">Saved</li>
      </ul>

      {/* 🛒 Cart Icon */}
      <div
        className="relative cursor-pointer text-black"
        onClick={() => navigate("/cart")}
      >
        <FaShoppingCart size={34} />
        {totalItems > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
            {totalItems}
          </span>
        )}
      </div>

      {/* ✅ Auth Section */}
      <div ref={authRef} className="relative">
        {user ? (
          <div className="flex items-center gap-3">
            <span className="font-semibold">Welcome, {user.name}</span>
            <button
              onClick={() => {
                logout();
                navigate("/login");
              }}
              className="bg-red-500 text-white px-3 py-1 rounded-md"
            >
              Logout
            </button>
          </div>
        ) : (
          <>
            <div
              onClick={() => setAuthOpen(!authOpen)}
              className="w-[150px] h-[7vh] bg-black text-white flex items-center justify-center font-sans cursor-pointer rounded-md"
            >
              Sign up <FaChevronDown className="ml-2" size={14} />
            </div>
            {authOpen && (
              <ul className="absolute top-12 right-0 bg-white shadow-md rounded-md w-40 p-2 text-black z-50">
                <li
                  onClick={() => navigate("/signup")}
                  className="px-3 py-2 hover:bg-gray-100 cursor-pointer"
                >
                  Sign up
                </li>
                <li
                  onClick={() => navigate("/login")}
                  className="px-3 py-2 hover:bg-gray-100 cursor-pointer"
                >
                  Login
                </li>
              </ul>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Nav;
