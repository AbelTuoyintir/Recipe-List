// src/components/RecipeList.jsx
import React from 'react';
import RecipeCard from './RecipeCard';

const RecipeList = ({ recipes, onToggleFavorite }) => {
  if (recipes.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">🍽️</div>
        <h3 className="text-2xl font-semibold text-gray-700 mb-2">No recipes found</h3>
        <p className="text-gray-500">
          Try adding some recipes or adjusting your search!
        </p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Recipes <span className="text-blue-600">({recipes.length})</span>
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {recipes.map(recipe => (
          <RecipeCard 
            key={recipe.id} 
            recipe={recipe} 
            onToggleFavorite={onToggleFavorite}
          />
        ))}
      </div>
    </div>
  );
};

// Don't forget this export!
export default RecipeList;