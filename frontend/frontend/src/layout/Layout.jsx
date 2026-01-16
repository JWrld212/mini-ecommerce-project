// src/layout/Layout.jsx
import React from "react";
import Nav from "../component/secondary component/nav/Nav";
import Footer from "../component/secondary component/footer/Footer";
import { Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Nav /> {/* ✅ Global Navbar */}
      
      <main className="flex-grow">
        <Outlet /> {/* ✅ Page content will render here */}
      </main>

      <Footer /> {/* ✅ Global Footer */}
    </div>
  );
};

export default Layout;
