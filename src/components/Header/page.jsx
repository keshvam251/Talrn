// src/components/Header/page.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

// Icons (define them properly)
const ChevronDownIcon = () => (
  <svg className="h-4 w-4 ml-1 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
  </svg>
);

const MenuIcon = () => (
  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
  </svg>
);

const CloseIcon = () => (
  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
);

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Why', href: '/why' },
    { name: 'Industries', href: '/industries', hasDropdown: true },
    { name: 'Find iOS Dev', href: '/developers' },
    { name: 'Apply as Vendor', href: '/apply-vendor' },
  ];

  // Close mobile menu when clicking outside
  React.useEffect(() => {
    const handleClickOutside = (event) => {
      if (isMenuOpen && !event.target.closest('nav')) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [isMenuOpen]);

  return (
    <nav className="bg-white/95 backdrop-blur-md shadow-sm sticky top-0 z-50 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          
          {/* Logo - Smaller on mobile */}
          <div className="flex-shrink-0">
            <Link 
              to="/" 
              className="text-2xl md:text-3xl font-bold text-blue-600 hover:text-blue-700 transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Talrn
            </Link>
          </div>

          {/* Desktop Navigation Links - Hidden on mobile */}
          <div className="hidden md:flex md:items-center md:space-x-6 lg:space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className="text-gray-700 hover:text-blue-600 font-medium flex items-center transition-colors duration-300 text-sm lg:text-base"
              >
                {link.name}
                {link.hasDropdown && <ChevronDownIcon />}
              </Link>
            ))}
          </div>

          {/* Desktop Action Buttons - Hidden on mobile */}
          <div className="hidden md:flex items-center space-x-4 lg:space-x-6">
            <Link
              to="/hire-ios-dev"
              className="bg-blue-600 text-white font-semibold py-2 px-4 lg:px-5 rounded-lg hover:bg-blue-700 transition-all duration-300 shadow-md text-sm lg:text-base whitespace-nowrap"
            >
              Hire iOS Dev
            </Link>
            <Link
              to="/login"
              className="text-gray-700 hover:text-blue-600 font-semibold transition-colors duration-300 text-sm lg:text-base"
            >
              Login
            </Link>
          </div>

          {/* Mobile Menu Button - Visible only on mobile */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={(e) => {
                e.stopPropagation();
                setIsMenuOpen(!isMenuOpen);
              }}
              className="text-gray-700 hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 p-2 rounded-lg transition-colors"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>

        {/* Mobile Menu - Full screen overlay */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-16 left-0 right-0 bg-white border-t border-gray-200 shadow-xl">
            {/* Mobile Navigation Links */}
            <div className="px-4 pt-4 pb-6 space-y-3">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className="block py-3 px-4 text-gray-700 hover:text-blue-600 hover:bg-blue-50 font-medium rounded-lg transition-all duration-300 flex items-center justify-between border border-transparent hover:border-blue-100"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <span className="text-base">{link.name}</span>
                  {link.hasDropdown && <ChevronDownIcon />}
                </Link>
              ))}
            </div>

            {/* Mobile Action Buttons */}
            <div className="px-4 pt-4 pb-6 border-t border-gray-200 space-y-3 bg-gray-50 rounded-b-lg">
              <Link
                to="/hire-ios-dev"
                className="block w-full text-center bg-blue-600 text-white font-semibold py-3 px-4 rounded-lg hover:bg-blue-700 transition-all duration-300 shadow-md text-base"
                onClick={() => setIsMenuOpen(false)}
              >
                Hire iOS Dev
              </Link>
              <Link
                to="/login"
                className="block w-full text-center text-gray-700 hover:text-blue-600 font-semibold transition-colors duration-300 py-3 text-base border border-gray-300 rounded-lg hover:border-blue-300 hover:bg-blue-50"
                onClick={() => setIsMenuOpen(false)}
              >
                Login
              </Link>
            </div>

            {/* Additional Mobile Info */}
            <div className="px-4 py-4 bg-gray-100 border-t border-gray-200">
              <div className="text-center text-sm text-gray-600">
                <p>Need help? Contact us</p>
                <p className="text-blue-600 font-medium">support@talrn.com</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Backdrop overlay for mobile menu */}
      {isMenuOpen && (
        <div 
          className="md:hidden fixed inset-0 bg-black bg-opacity-50 z-40 top-16"
          onClick={() => setIsMenuOpen(false)}
        />
      )}
    </nav>
  );
}