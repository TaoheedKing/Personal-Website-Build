import React, { useState, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';
import Button from '../Button';
import { scrollToSection } from '../../utils/scrollUtils';

// Hero Section Component
const HeroSection = () => {
  const [currentRole, setCurrentRole] = useState(0);
  const roles = ['Software Engineer', 'Full-Stack Developer', 'Problem Solver', 'Tech Enthusiast'];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="hero" className="min-h-screen flex items-center bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid md:grid-cols-2 gap-16 items-center">
        <div className="animate-fade-in-up text-left max-w-xl">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-teal-600 bg-clip-text text-transparent">
              Taoheed King
            </span>
          </h1>
          
          <div className="text-2xl md:text-3xl text-gray-300 mb-8 h-10">
            <span className="transition-all duration-500">
              {roles[currentRole]}
            </span>
          </div>
          
          <p className="text-lg md:text-xl text-gray-300 mb-12 max-w-3xl leading-relaxed">
            Passionate about creating elegant solutions to complex problems. 
            I build modern web applications with clean code, thoughtful architecture, 
            and exceptional user experiences. Ready to bring innovative ideas to life.
          </p>
          
          
          <div className="flex flex-col sm:flex-row gap-6 items-start">
            <Button 
              size="lg"
              onClick={() => scrollToSection('projects')}
              className="group"
            >
              View My Work
              <ChevronDown className="ml-2 group-hover:translate-y-1 transition-transform" size={20} />
            </Button>
            <Button 
              variant="outline"
              size="lg"
              onClick={() => scrollToSection('contact')}
            >
              Get In Touch
            </Button>
          </div>
        </div>
        
        <div className="hidden md:flex justify-center items-center">
          <div className="relative w-96 h-96 animate-float">
            <div className="relative w-full h-full rounded-xl overflow-hidden shadow-2xl border-2 border-gray-600 hover:border-blue-500 transition-all duration-300 group">
              <img
                src="/profile.jpg"
                alt="Taoheed King portrait"
                className="w-full h-full object-contain object-center transition-all duration-500 group-hover:scale-105 group-hover:brightness-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
            <div className="absolute -inset-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl opacity-0 group-hover:opacity-30 blur-xl transition-opacity duration-500 -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

