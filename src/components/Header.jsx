import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';
import logo from '../assets/logo.png';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="bg-gray-900 shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 hover:opacity-80 transition-opacity" onClick={closeMenu}>
            <img src={logo} alt="Bostan Pizza Plus Logo" className="h-12 w-auto" />
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold text-white leading-tight">Bostan Pizza</h1>
              <p className="text-sm font-semibold text-orange-500 leading-tight">PLUS</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <Link 
              to="/" 
              className={`font-medium transition-colors duration-200 ${
                isActive('/') 
                  ? 'text-orange-500' 
                  : 'text-white hover:text-orange-500'
              }`}
            >
              Home
            </Link>
            <Link 
              to="/menu" 
              className={`font-medium transition-colors duration-200 ${
                isActive('/menu') 
                  ? 'text-orange-500' 
                  : 'text-white hover:text-orange-500'
              }`}
            >
              Menu
            </Link>
            <Link 
              to="/about" 
              className={`font-medium transition-colors duration-200 ${
                isActive('/about') 
                  ? 'text-orange-500' 
                  : 'text-white hover:text-orange-500'
              }`}
            >
              About
            </Link>
            <Link 
              to="/contact" 
              className={`font-medium transition-colors duration-200 ${
                isActive('/contact') 
                  ? 'text-orange-500' 
                  : 'text-white hover:text-orange-500'
              }`}
            >
              Contact
            </Link>
            <a 
              href="tel:03390336786" 
              className="ml-4 bg-orange-500 text-white px-6 py-2 rounded-lg hover:bg-orange-600 transition-all duration-200 font-semibold shadow-md hover:shadow-lg flex items-center gap-2"
            >
              <span>📞</span>
              <span>Call Now</span>
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center gap-3">
            <a 
              href="tel:03390336786" 
              className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition-colors font-semibold text-sm flex items-center gap-1"
            >
              <span>📞</span>
              <span className="hidden sm:inline">Call</span>
            </a>
            <button 
              onClick={toggleMenu}
              className="text-white hover:text-orange-500 p-2 transition-colors"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMenuOpen && (
          <div className="lg:hidden border-t border-gray-700 py-4 animate-in slide-in-from-top">
            <nav className="flex flex-col space-y-2">
              <Link 
                to="/" 
                onClick={closeMenu}
                className={`px-4 py-3 rounded-lg font-medium transition-all ${
                  isActive('/') 
                    ? 'bg-orange-500 text-white' 
                    : 'text-white hover:bg-gray-800 hover:text-orange-500'
                }`}
              >
                Home
              </Link>
              <Link 
                to="/menu" 
                onClick={closeMenu}
                className={`px-4 py-3 rounded-lg font-medium transition-all ${
                  isActive('/menu') 
                    ? 'bg-orange-500 text-white' 
                    : 'text-white hover:bg-gray-800 hover:text-orange-500'
                }`}
              >
                Menu
              </Link>
              <Link 
                to="/about" 
                onClick={closeMenu}
                className={`px-4 py-3 rounded-lg font-medium transition-all ${
                  isActive('/about') 
                    ? 'bg-orange-500 text-white' 
                    : 'text-white hover:bg-gray-800 hover:text-orange-500'
                }`}
              >
                About
              </Link>
              <Link 
                to="/contact" 
                onClick={closeMenu}
                className={`px-4 py-3 rounded-lg font-medium transition-all ${
                  isActive('/contact') 
                    ? 'bg-orange-500 text-white' 
                    : 'text-white hover:bg-gray-800 hover:text-orange-500'
                }`}
              >
                Contact
              </Link>
              <a 
                href="tel:03390336786" 
                onClick={closeMenu}
                className="mt-2 bg-orange-500 text-white px-4 py-3 rounded-lg hover:bg-orange-600 transition-colors font-semibold text-center flex items-center justify-center gap-2"
              >
                <span>📞</span>
                <span>Call Now</span>
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
