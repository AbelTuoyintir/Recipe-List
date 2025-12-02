// src/components/SearchBar.jsx
import React from 'react';

const SearchBar = ({ 
  searchTerm, 
  setSearchTerm, 
  showFavorites, 
  setShowFavorites,
  difficultyFilter,
  setDifficultyFilter 
}) => {
  const clearFilters = () => {
    setSearchTerm('');
    setShowFavorites(false);
    setDifficultyFilter('all');
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-5 mb-6">
      <div className="flex flex-col md:flex-row gap-4 mb-4">
        {/* Search Input */}
        <div className="flex-1 relative">
          <input
            type="text"
            placeholder="🔍 Search recipes by name or ingredients..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-3 pl-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
            >
              ✕
            </button>
          )}
        </div>

        {/* Filters */}
        <div className="flex gap-3">
          <button
            onClick={() => setShowFavorites(!showFavorites)}
            className={`flex items-center px-4 py-3 rounded-lg border ${
              showFavorites 
                ? 'bg-red-50 border-red-200 text-red-600' 
                : 'bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100'
            }`}
          >
            <span className="mr-2">{showFavorites ? '❤️' : '🤍'}</span>
            Favorites
          </button>

          <select
            value={difficultyFilter}
            onChange={(e) => setDifficultyFilter(e.target.value)}
            className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="all">All Difficulties</option>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>
        </div>
      </div>

      {/* Active Filters Display */}
      {(searchTerm || showFavorites || difficultyFilter !== 'all') && (
        <div className="border-t border-gray-100 pt-4">
          <div className="flex items-center flex-wrap gap-2">
            <span className="text-sm text-gray-600">Active filters:</span>
            
            {searchTerm && (
              <span className="inline-flex items-center bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-sm">
                Search: "{searchTerm}"
                <button 
                  onClick={() => setSearchTerm('')} 
                  className="ml-2 text-blue-400 hover:text-blue-600"
                >
                  ✕
                </button>
              </span>
            )}
            
            {showFavorites && (
              <span className="inline-flex items-center bg-red-50 text-red-600 px-3 py-1 rounded-full text-sm">
                Favorites Only
                <button 
                  onClick={() => setShowFavorites(false)} 
                  className="ml-2 text-red-400 hover:text-red-600"
                >
                  ✕
                </button>
              </span>
            )}
            
            {difficultyFilter !== 'all' && (
              <span className="inline-flex items-center bg-green-50 text-green-600 px-3 py-1 rounded-full text-sm">
                {difficultyFilter} Only
                <button 
                  onClick={() => setDifficultyFilter('all')} 
                  className="ml-2 text-green-400 hover:text-green-600"
                >
                  ✕
                </button>
              </span>
            )}
            
            <button 
              onClick={clearFilters}
              className="text-sm text-gray-500 hover:text-gray-700 ml-2"
            >
              Clear all filters
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// Don't forget this export!
export default SearchBar;