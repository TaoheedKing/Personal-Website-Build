import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';

// Footer Component
const Footer = () => (
  <footer className="bg-gray-900 text-white py-12">
    <div className="max-w-6xl mx-auto px-4 sm:px-6">
      <div className="text-center">
        <div className="text-2xl font-bold mb-4 text-white">
          &lt;dev/&gt;
        </div>
        <p className="text-gray-400 mb-6">
          Built with intention, maintained with pride, and scaled with confidence.
        </p>
        <div className="flex justify-center space-x-6">
          <a href="https://github.com/TaoheedKing" target="_blank" rel="noopener noreferrer">
            <Github className="text-gray-400 hover:text-white cursor-pointer transition-colors" size={24} />
          </a>
          <a href="https://www.linkedin.com/in/taoheed-king/" target="_blank" rel="noopener noreferrer">
            <Linkedin className="text-gray-400 hover:text-white cursor-pointer transition-colors" size={24} />
          </a>
          <a href="mailto:taoheed.king.jobs@gmail.com">
            <Mail className="text-gray-400 hover:text-white cursor-pointer transition-colors" size={24} />
          </a>
        </div>
        <div className="mt-8 pt-8 border-t border-gray-800 text-gray-400 text-sm">
          © 2024 Taoheed King. All rights reserved.
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;

