import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12 px-6 sm:px-10 lg:px-16">
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">
          {/* Information Column */}
          <div className="lg:col-span-1">
            <h3 className="font-bold text-lg mb-4 text-gray-300">Information</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Our Story</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Press</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Blog</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Contact Us</a></li>
            </ul>
          </div>

          {/* Talrn Column */}
          <div className="lg:col-span-1">
            <h3 className="font-bold text-lg mb-4 text-gray-300">Talrn</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">View iOS Profiles</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Discover</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Get Verified</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Remote Jobs</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Resources</a></li>
            </ul>
          </div>

          {/* Vendor Column */}
          <div className="lg:col-span-1">
            <h3 className="font-bold text-lg mb-4 text-gray-300">Vendor</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Apply As Vendor</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Vendor Login</a></li>
            </ul>
          </div>

          {/* Social Column */}
          <div className="lg:col-span-1">
            <h3 className="font-bold text-lg mb-4 text-gray-300">Social</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">LinkedIn</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Twitter</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">GitHub</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Instagram</a></li>
            </ul>
          </div>

          {/* Logo/Brand Section */}
          <div className="lg:col-span-1">
            <div className="bg-blue-600 text-white p-6 rounded-lg text-center">
              <h3 className="text-2xl font-bold mb-2">Talrn</h3>
              <p className="text-sm text-blue-100">Top iOS Talent Network</p>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-700 pt-8">
          {/* Copyright and Links */}
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-400 text-sm text-center md:text-left">
              <p>© 2022 - 2025 Talrn - Labor Omnia Vinelt by CG Advantage</p>
            </div>
            <div className="flex space-x-6">
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Terms of Use</a>
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Privacy Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;