import React, { useState } from 'react';
import RotatingCardCarousel from '../RotatingCardCarousel';
import { createBrowserRouter } from 'react-router-dom';

// A simple chevron down icon component
const ChevronDownIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-4 w-4 ml-1 text-blue-600"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={3}
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
  </svg>
);

// Hamburger Menu Icon
const MenuIcon = () => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        className="h-6 w-6" 
        fill="none" 
        viewBox="0 0 24 24" 
        stroke="currentColor"
    >
        <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth={2} 
            d="M4 6h16M4 12h16m-7 6h7" 
        />
    </svg>
);

// Close Icon
const CloseIcon = () => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        className="h-6 w-6" 
        fill="none" 
        viewBox="0 0 24 24" 
        stroke="currentColor"
    >
        <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth={2} 
            d="M6 18L18 6M6 6l12 12" 
        />
    </svg>
);


export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Why', href: 'Why' },
    { name: 'Industries', href: '#', hasDropdown: true },
    { name: 'Find iOS Dev', href: '#' },
    { name: 'Apply as Vendor', href: '#' },
  ];

  return (
    <div className="bg-gray-100">

      <nav className="bg-white/80 backdrop-blur-md shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            
            {/* Logo */}
            <div className="flex-shrink-0">
              <a href="#" className="text-3xl font-bold text-blue-600">
                Talrn
              </a>
            </div>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex md:items-center md:space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-gray-700 hover:text-blue-600 font-medium flex items-center transition-colors duration-300"
                >
                  {link.name}
                  {link.hasDropdown && <ChevronDownIcon />}
                </a>
              ))}
            </div>

            {/* Desktop Action Buttons */}
            <div className="hidden md:flex items-center space-x-6">
              <a 
                href="#" 
                className="bg-blue-600 text-white font-semibold py-2 px-5 rounded-lg hover:bg-blue-700 transition-all duration-300 shadow-md"
              >
                Hire iOS Dev
              </a>
              <a 
                href="#" 
                className="text-gray-700 hover:text-blue-600 font-semibold transition-colors duration-300"
              >
                Login
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)} 
                className="text-gray-700 hover:text-blue-600 focus:outline-none"
              >
                {isMenuOpen ? <CloseIcon /> : <MenuIcon />}
              </button>
            </div>

          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden pb-4 px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-gray-700 hover:text-blue-600 font-medium flex items-center py-2 transition-colors duration-300"
                >
                  {link.name}
                  {link.hasDropdown && <ChevronDownIcon />}
                </a>
              ))}
              <div className="flex flex-col space-y-4 pt-4 border-t border-gray-200">
                <a 
                  href="#" 
                  className="w-full text-center bg-blue-600 text-white font-semibold py-2 px-5 rounded-lg hover:bg-blue-700 transition-all duration-300 shadow-md"
                >
                  Hire iOS Dev
                </a>
                <a 
                  href="#" 
                  className="w-full text-center text-gray-700 hover:text-blue-600 font-semibold transition-colors duration-300 py-2"
                >
                  Login
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>

    
    </div>
  );
}

