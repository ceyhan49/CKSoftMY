import React from 'react';
import logo from '../assets/kaya-logo.svg';

const Hero = () => {
  return (
    <section id="home" className="relative bg-gradient-to-r from-slate-900 to-slate-800 text-white py-24 md:py-32">
      {/* Pattern Overlay (Optional, subtle) */}
      <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
      
      <div className="container mx-auto px-4 relative z-10 flex flex-col md:flex-row items-center">
        <div className="md:w-1/2 mb-10 md:mb-0">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Built on <span className="text-teal-400">Solid Rock</span>,<br />
            Driven by Innovation.
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-lg">
            "Kaya" means Rock. We provide stable, reliable PC hardware solutions and are paving the way for the future of software quality assurance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#services" className="px-8 py-3 bg-teal-500 hover:bg-teal-600 text-white font-semibold rounded-lg transition duration-300 text-center shadow-lg">
              Explore Services
            </a>
            <a href="#contact" className="px-8 py-3 bg-transparent border-2 border-white hover:bg-white hover:text-slate-900 font-semibold rounded-lg transition duration-300 text-center">
              Contact Us
            </a>
          </div>
        </div>
        
        {/* Hero Visual/Illustration */}
        <div className="md:w-1/2 flex justify-center">
          {/* Abstract representation of stacked rocks or stability */}
          <div className="relative w-64 h-64 md:w-96 md:h-96">
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-teal-500 rounded-full blur-3xl opacity-20 animate-pulse"></div>
             <img 
              src={logo} 
              alt="Kaya Stacked Rock" 
              className="relative z-10 w-full h-full drop-shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
