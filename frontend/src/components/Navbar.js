import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FaBars,
  FaTimes,
  FaUserGraduate,
  FaHome,
  FaPlus,
  
} from "react-icons/fa";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);
  const isActive = (path) => location.pathname === path;

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "liquid-glass-dark py-2" : "bg-transparent py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl blur-lg opacity-75 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative bg-gradient-to-r from-indigo-500 to-purple-600 p-3 rounded-xl">
                <FaUserGraduate className="text-white text-xl" />
              </div>
            </div>
            <div className="hidden sm:block">
              <span className="text-white font-bold text-xl glow-text">
                AttendX
              </span>
              <p className="text-xs text-indigo-200">Smart Attendance System</p>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-2">
            <NavLink
              to="/"
              active={isActive("/")}
              icon={<FaHome />}
              text="Dashboard"
            />
            <NavLink
              to="/tambah"
              active={isActive("/tambah")}
              icon={<FaPlus />}
              text="New Record"
            />
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden relative p-3 rounded-xl liquid-glass hover:bg-white/20 transition-all"
          >
            <div
              className={`transform transition-transform duration-300 ${
                isOpen ? "rotate-180" : ""
              }`}
            >
              {isOpen ? (
                <FaTimes className="text-white text-xl" />
              ) : (
                <FaBars className="text-white text-xl" />
              )}
            </div>
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out ${
            isOpen ? "max-h-96 opacity-100 mt-4" : "max-h-0 opacity-0"
          }`}
        >
          <div className="liquid-glass rounded-2xl p-4 space-y-2">
            <MobileNavLink
              to="/"
              onClick={() => setIsOpen(false)}
              active={isActive("/")}
              icon={<FaHome />}
              text="Dashboard"
            />
            <MobileNavLink
              to="/tambah"
              onClick={() => setIsOpen(false)}
              active={isActive("/tambah")}
              icon={<FaPlus />}
              text="New Record"
            />
          </div>
        </div>
      </div>
    </nav>
  );
};

const NavLink = ({ to, active, icon, text }) => (
  <Link
    to={to}
    className={`flex items-center space-x-2 px-5 py-3 rounded-xl font-medium transition-all duration-300 ${
      active
        ? "bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/30"
        : "text-white/80 hover:text-white hover:bg-white/10"
    }`}
  >
    <span className={active ? "animate-pulse" : ""}>{icon}</span>
    <span>{text}</span>
  </Link>
);

const MobileNavLink = ({ to, onClick, active, icon, text }) => (
  <Link
    to={to}
    onClick={onClick}
    className={`flex items-center space-x-3 px-4 py-3 rounded-xl font-medium transition-all ${
      active
        ? "bg-gradient-to-r from-indigo-500 to-purple-600 text-white"
        : "text-white/80 hover:bg-white/10"
    }`}
  >
    {icon}
    <span>{text}</span>
  </Link>
);

export default Navbar;
