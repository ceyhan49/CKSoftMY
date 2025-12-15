import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-gray-300 py-8">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Brand */}
        <div>
          <h3 className="text-xl font-bold text-white mb-4">KAYA</h3>
          <p className="text-sm">
            Solid foundations for your technology needs. Bringing together the best of Malaysian and Turkish heritage.
          </p>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">Contact Us</h4>
          <p className="mb-2 text-sm">
            <span className="block font-medium">Malaysia:</span>
            No.3 Jalan PUJ 6/6, Taman Puncak Jalil,<br />
            Bandar Putra Permai, 43300,<br />
            Seri Kembangan Selangor.
          </p>
          <div className="mt-4 text-sm">
            <p className="flex items-center mb-1">
              <span className="w-20 font-medium">Phone (MY):</span>
              <a href="https://wa.me/60193510146" className="hover:text-white transition">+60 19-351 0146</a>
            </p>
            <p className="flex items-center">
              <span className="w-20 font-medium">Phone (SG):</span>
              <a href="tel:+89310293" className="hover:text-white transition">+89310293</a>
            </p>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">Links</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#home" className="hover:text-white transition">Home</a></li>
            <li><a href="#about" className="hover:text-white transition">About Us</a></li>
            <li><a href="#services" className="hover:text-white transition">Services</a></li>
            <li><a href="#contact" className="hover:text-white transition">Contact</a></li>
          </ul>
        </div>
      </div>
      
      <div className="border-t border-gray-700 mt-8 pt-6 text-center text-sm">
        <p>&copy; {new Date().getFullYear()} Kaya Software. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
