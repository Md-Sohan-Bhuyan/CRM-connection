import React, { useState } from "react";
import {
  FaBars,
  FaTimes,
  FaChartLine,
  FaSearch,
  FaBell,
  FaEnvelope,
  FaUser,
  FaChevronDown,
  FaCog,
  FaSignOutAlt,
  FaHome,
  FaAddressBook,
  FaHandshake,
  FaTasks,
  FaChartPie,
  FaSignInAlt,
  FaRegistered
} from "react-icons/fa";
import { BsMoon, BsSun } from "react-icons/bs";

const Navbar = ({ isLoggedIn = false, user = null }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const currentUser = user || { name: "Guest User", initials: "GU" };

  const toggleMobile = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  const toggleProfile = () => setIsProfileOpen(!isProfileOpen);
  const toggleDarkMode = () => setDarkMode(!darkMode);

  // 🔒 PROTECTED FEATURE HANDLER
  const handleProtectedClick = (e) => {
    if (!isLoggedIn) {
      e.preventDefault();
      alert("Please sign in to access this feature.");
      window.location.href = "/login";
    }
  };

  return (
    <nav
      className={`${
        darkMode ? "bg-gray-900" : "bg-gradient-to-r from-blue-800 to-indigo-900"
      } shadow-lg backdrop-blur-md bg-opacity-80 sticky top-0 z-50`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 3 Column Layout → Left / Center / Right */}
        <div className="flex justify-between items-center h-16">

          {/* LEFT → LOGO */}
          <div className="flex items-center space-x-3">
            <FaChartLine className="text-2xl text-white" />
            <span className="text-white text-xl font-bold tracking-wide">
              CRM Connection
            </span>
          </div>

          {/* CENTER → MENU ITEMS */}
          <div className="hidden md:flex items-center space-x-6 mx-auto">

            {/* Menu with icons */}
            <a
              href="/dashboard"
              onClick={handleProtectedClick}
              className="flex items-center text-gray-300 hover:text-white hover:bg-blue-700 px-3 py-2 rounded-md"
            >
              <FaHome className="mr-2" /> Dashboard
            </a>

            <a
              href="/leads"
              onClick={handleProtectedClick}
              className="flex items-center text-gray-300 hover:text-white hover:bg-blue-700 px-3 py-2 rounded-md"
            >
              <FaAddressBook className="mr-2" /> Leads
            </a>

            <a
              href="/contacts"
              onClick={handleProtectedClick}
              className="flex items-center text-gray-300 hover:text-white hover:bg-blue-700 px-3 py-2 rounded-md"
            >
              <FaUser className="mr-2" /> Contacts
            </a>

            <a
              href="/deals"
              onClick={handleProtectedClick}
              className="flex items-center text-gray-300 hover:text-white hover:bg-blue-700 px-3 py-2 rounded-md"
            >
              <FaHandshake className="mr-2" /> Deals
            </a>

            <a
              href="/tasks"
              onClick={handleProtectedClick}
              className="flex items-center text-gray-300 hover:text-white hover:bg-blue-700 px-3 py-2 rounded-md"
            >
              <FaTasks className="mr-2" /> Tasks
            </a>

            <a
              href="/reports"
              onClick={handleProtectedClick}
              className="flex items-center text-gray-300 hover:text-white hover:bg-blue-700 px-3 py-2 rounded-md"
            >
              <FaChartPie className="mr-2" /> Reports
            </a>

          </div>

          {/* RIGHT → SIGNIN / SIGNUP / DARK MODE */}
          <div className="hidden md:flex items-center space-x-4">

            {/* Dark Mode Toggle */}
            <button
              onClick={toggleDarkMode}
              className="text-gray-300 hover:text-white p-2"
            >
              {darkMode ? <BsSun size={20} /> : <BsMoon size={20} />}
            </button>

            {/* If Logged In */}
            {isLoggedIn && (
              <>
                <button className="relative text-gray-300 hover:text-white">
                  <FaBell className="text-lg" />
                  <span className="absolute top-0 right-0 bg-red-500 w-2 h-2 rounded-full"></span>
                </button>

                <button className="relative text-gray-300 hover:text-white">
                  <FaEnvelope className="text-lg" />
                  <span className="absolute top-0 right-0 bg-red-500 w-2 h-2 rounded-full"></span>
                </button>

                <div className="relative">
                  <button
                    onClick={toggleProfile}
                    className="flex items-center text-gray-300 hover:text-white space-x-2"
                  >
                    <div className="h-8 w-8 rounded-full bg-blue-600 flex items-center justify-center">
                      <span className="text-white">{currentUser.initials}</span>
                    </div>
                    <FaChevronDown />
                  </button>

                  {isProfileOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2">
                      <a className="flex items-center px-4 py-2 text-sm hover:bg-gray-100">
                        <FaUser className="mr-2" /> Profile
                      </a>
                      <a className="flex items-center px-4 py-2 text-sm hover:bg-gray-100">
                        <FaCog className="mr-2" /> Settings
                      </a>
                      <div className="border-t my-1"></div>
                      <a className="flex items-center px-4 py-2 text-sm hover:bg-gray-100">
                        <FaSignOutAlt className="mr-2" /> Logout
                      </a>
                    </div>
                  )}
                </div>
              </>
            )}

            {/* Guest Mode */}
            {!isLoggedIn && (
              <>
                <a
                  href="/login"
                  className="text-gray-300 hover:text-white px-3 py-2 rounded-md"
                >
                    <FaSignInAlt className="inline mr-2 " />
                  Sign In
                </a>

                <a
                  href="/register"
                  className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-500"
                >
                    
                  Sign Up
                </a>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={toggleMobile}
              className="text-gray-300 hover:text-white p-2"
            >
              {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-blue-900 p-3 space-y-2">

          {["Dashboard", "Leads", "Contacts", "Deals", "Tasks", "Reports"].map(
            (item) => (
              <a
                key={item}
                href={`/${item.toLowerCase()}`}
                onClick={handleProtectedClick}
                className="block text-gray-300 hover:text-white hover:bg-blue-700 px-3 py-2 rounded-md"
              >
                {item}
              </a>
            )
          )}

          <button
            onClick={toggleDarkMode}
            className="text-gray-300 hover:text-white px-3 py-2 rounded-md flex items-center"
          >
            {darkMode ? <BsSun className="mr-2" /> : <BsMoon className="mr-2" />}
            Toggle Theme
          </button>

          {!isLoggedIn && (
            <>
              <a
                href="/login"
                className="block text-gray-300 hover:text-white px-3 py-2 rounded-md"
              >
                Sign In
              </a>
              <a
                href="/register"
                className="block bg-blue-600 text-white px-3 py-2 rounded-md hover:bg-blue-500"
              >
                Sign Up
              </a>
            </>
          )}

        </div>
      )}
    </nav>
  );
};

export default Navbar;
