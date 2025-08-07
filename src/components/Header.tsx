import React, { useState } from 'react';
import { Menu, X, Zap } from 'lucide-react';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#" className="flex items-center space-x-3">
          <img 
            src="https://i.ibb.co/wrdpj9K/logo.png" 
            alt="Grant Electrical Logo" 
            className="w-10 h-10 object-contain"
          />
          <span className="text-xl font-bold text-royal-blue">Grant Electrical</span>
        </a>
        
        <nav className="hidden md:flex space-x-8">
          <a href="#services" className="text-gray-600 hover:text-royal-blue transition duration-300">Servicios</a>
          <a href="#products" className="text-gray-600 hover:text-royal-blue transition duration-300">Productos</a>
          <a href="#about" className="text-gray-600 hover:text-royal-blue transition duration-300">Sobre Nosotros</a>
          <a href="#contact" className="text-gray-600 hover:text-royal-blue transition duration-300">Contacto</a>
        </nav>
        
        <a href="#contact" className="hidden md:block bg-royal-blue text-electric-white px-5 py-2 rounded-lg font-semibold hover:bg-opacity-90 transition duration-300">
          Cotizar
        </a>
        
        <button 
          onClick={toggleMobileMenu}
          className="md:hidden text-royal-blue"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>
      
      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden px-6 pt-2 pb-4">
          <a href="#services" onClick={closeMobileMenu} className="block py-2 text-gray-600 hover:text-royal-blue">Servicios</a>
          <a href="#products" onClick={closeMobileMenu} className="block py-2 text-gray-600 hover:text-royal-blue">Productos</a>
          <a href="#about" onClick={closeMobileMenu} className="block py-2 text-gray-600 hover:text-royal-blue">Sobre Nosotros</a>
          <a href="#contact" onClick={closeMobileMenu} className="block py-2 text-gray-600 hover:text-royal-blue">Contacto</a>
          <a href="#contact" onClick={closeMobileMenu} className="block mt-2 w-full text-center bg-royal-blue text-electric-white px-5 py-2 rounded-lg font-semibold hover:bg-opacity-90">Cotizar</a>
        </div>
      )}
    </header>
  );
};

export default Header;