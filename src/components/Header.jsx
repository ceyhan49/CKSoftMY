import React, { useState } from 'react';
import logo from '../assets/kaya-logo.svg';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo Section */}
        <div className="flex items-center space-x-3">
          <img src={logo} alt="Kaya Logo" className="h-10 w-10" />
          <span className="text-2xl font-bold text-gray-800 tracking-tight">KAYA</span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-8">
          <a href="#home" className="text-gray-600 hover:text-indigo-600 font-medium transition duration-300">Home</a>
          <a href="#about" className="text-gray-600 hover:text-indigo-600 font-medium transition duration-300">About Us</a>
          <a href="#services" className="text-gray-600 hover:text-indigo-600 font-medium transition duration-300">Services</a>
          <a href="#contact" className="text-gray-600 hover:text-indigo-600 font-medium transition duration-300">Contact</a>
        </nav>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="text-gray-600 hover:text-indigo-600 focus:outline-none"
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white px-4 pt-2 pb-4 shadow-inner">
          <a href="#home" className="block py-2 text-gray-600 hover:text-indigo-600 font-medium" onClick={() => setIsOpen(false)}>Home</a>
          <a href="#about" className="block py-2 text-gray-600 hover:text-indigo-600 font-medium" onClick={() => setIsOpen(false)}>About Us</a>
          <a href="#services" className="block py-2 text-gray-600 hover:text-indigo-600 font-medium" onClick={() => setIsOpen(false)}>Services</a>
          <a href="#contact" className="block py-2 text-gray-600 hover:text-indigo-600 font-medium" onClick={() => setIsOpen(false)}>Contact</a>
        </div>
      )}
    </header>
  );
};

export default Header;
