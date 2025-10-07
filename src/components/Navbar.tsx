import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import logo from '../assets/logo-pondok.png'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Pendaftaran', path: '/pendaftaran' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-[#064420] shadow-lg fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
        <Link to="/" className="flex items-center space-x-2">
        <img src={logo} alt="Logo Pondok" className="w-10 h-10 object-contain" />
        <span className="text-white font-bold text-xl">Miftahul Ulum</span>
        </Link>


          {/* Menu besar (desktop) */}
          <div className="hidden md:flex space-x-8 items-center">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`${
                  isActive(item.path)
                    ? 'text-white border-b-2 border-white'
                    : 'text-gray-200 hover:text-white'
                } transition-all duration-300 pb-1`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Tombol hamburger (mobile) */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Menu mobile */}
      {isOpen && (
        <div className="md:hidden bg-[#064420] border-t border-green-700">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={`${
                  isActive(item.path)
                    ? 'bg-green-700 text-white'
                    : 'text-gray-200 hover:bg-green-700 hover:text-white'
                } block px-3 py-2 rounded-md text-base font-medium transition-colors duration-300`}
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
