// src/components/Header.jsx
import React from 'react';

const Header = () => {
  return (
    <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-4xl font-bold mb-2">🍳 Recipe Finder</h1>
        <p className="text-lg text-white/90">Discover and save amazing recipes</p>
        <div className="mt-4 flex justify-center space-x-4">
          <span className="bg-white/20 px-3 py-1 rounded-full text-sm">🥘 100+ Recipes</span>
          <span className="bg-white/20 px-3 py-1 rounded-full text-sm">⭐ Chef Rated</span>
          <span className="bg-white/20 px-3 py-1 rounded-full text-sm">⚡ Quick & Easy</span>
        </div>
      </div>
    </header>
  );
};

// Don't forget this export!
export default Header;