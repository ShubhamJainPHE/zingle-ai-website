'use client';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <div className="text-2xl font-bold text-gray-900">
              Zingle<span className="text-blue-600">AI</span>
            </div>
          </div>

          <nav className="hidden md:flex space-x-8">
            <a href="#problem" className="text-gray-700 hover:text-blue-600 transition-colors">Problem</a>
            <a href="#solution" className="text-gray-700 hover:text-blue-600 transition-colors">Solution</a>
            <a href="#value-props" className="text-gray-700 hover:text-blue-600 transition-colors">Benefits</a>
            <a href="#use-cases" className="text-gray-700 hover:text-blue-600 transition-colors">Use Cases</a>
            <a href="#security" className="text-gray-700 hover:text-blue-600 transition-colors">Security</a>
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            <button className="px-4 py-2 text-blue-600 hover:text-blue-700 transition-colors">
              Book Demo
            </button>
            <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              Get Extension
            </button>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-blue-600"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <nav className="flex flex-col space-y-4">
              <a href="#problem" className="text-gray-700 hover:text-blue-600 transition-colors">Problem</a>
              <a href="#solution" className="text-gray-700 hover:text-blue-600 transition-colors">Solution</a>
              <a href="#value-props" className="text-gray-700 hover:text-blue-600 transition-colors">Benefits</a>
              <a href="#use-cases" className="text-gray-700 hover:text-blue-600 transition-colors">Use Cases</a>
              <a href="#security" className="text-gray-700 hover:text-blue-600 transition-colors">Security</a>
              <div className="flex flex-col space-y-2 pt-4">
                <button className="px-4 py-2 text-blue-600 hover:text-blue-700 transition-colors">
                  Book Demo
                </button>
                <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  Get Extension
                </button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}