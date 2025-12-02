// src/components/RecipeCard.jsx
import React from 'react';

const RecipeCard = ({ recipe, onToggleFavorite }) => {
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow p-5 border border-gray-100">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-bold text-gray-800">{recipe.name}</h3>
          <div className="flex items-center gap-3 mt-2">
            <span className="text-sm text-gray-600 flex items-center">
              ⏱️ {recipe.time} min
            </span>
            <span className="text-sm text-gray-600 flex items-center">
              👥 {recipe.serves}
            </span>
            <span className={`px-2 py-1 rounded text-xs font-medium ${
              recipe.difficulty === 'Easy' ? 'bg-green-100 text-green-800' :
              recipe.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
              'bg-red-100 text-red-800'
            }`}>
              {recipe.difficulty}
            </span>
          </div>
        </div>
        
        <button
          onClick={() => onToggleFavorite(recipe.id)}
          className="text-2xl hover:scale-110 transition-transform"
          aria-label={recipe.favorite ? "Remove from favorites" : "Add to favorites"}
        >
          {recipe.favorite ? '❤️' : '🤍'}
        </button>
      </div>

      <div className="mb-4">
        <h4 className="font-semibold text-gray-700 mb-2">Ingredients</h4>
        <p className="text-gray-600 text-sm">{recipe.ingredients}</p>
      </div>

      <div className="mb-4">
        <h4 className="font-semibold text-gray-700 mb-2">Instructions</h4>
        <p className="text-gray-600 text-sm">{recipe.instructions}</p>
      </div>

      <div className="pt-4 border-t border-gray-100 flex justify-between items-center">
        <span className="bg-gray-100 px-3 py-1 rounded-full text-sm">
          {recipe.category}
        </span>
        <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
          View Details →
        </button>
      </div>
    </div>
  );
};

// Don't forget this export!
export default RecipeCard;