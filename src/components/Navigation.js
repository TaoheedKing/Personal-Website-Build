import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { scrollToSection } from '../utils/scrollUtils';

// Navigation Component
const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', href: 'hero' },
    { label: 'About', href: 'about' },
    { label: 'Projects', href: 'projects' },
    { label: 'Experience', href: 'experience' },
    { label: 'Contact', href: 'contact' }
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-gray-900/95 backdrop-blur-sm shadow-lg' : 'bg-gray-900'
    }`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex justify-between items-center py-4">
          <div className="text-2xl font-bold text-white">
            &lt;dev/&gt;
          </div>
          
          {/* Desktop Navigation - Hide completely for hamburger menu style */}
          <div className="hidden space-x-8">
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={() => scrollToSection(item.href)}
                className="text-gray-600 hover:text-blue-600 transition-colors duration-200"
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Hamburger Menu Button - Always visible */}
          <button
            className="p-2 text-white"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Hamburger Navigation Menu */}
        {isOpen && (
          <div className="fixed top-[64px] right-0 w-64 bg-gray-800 border-l border-gray-700 shadow-2xl z-50 max-h-[calc(100vh-64px)] overflow-hidden">
            <div className="flex flex-col h-full">
              <div className="py-4 space-y-1 flex-1">
                {navItems.map((item) => (
                  <button
                    key={item.href}
                    onClick={() => {
                      scrollToSection(item.href);
                      setIsOpen(false);
                    }}
                    className="block w-full text-left px-4 py-3 text-gray-300 hover:text-white hover:bg-gray-700 transition-colors duration-200"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <div className="px-4 py-4 border-t border-gray-700">
                <button className="w-full bg-white text-gray-900 px-6 py-2 rounded-full text-sm font-medium hover:bg-gray-200 transition-colors duration-200">
                  Hire me
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;

