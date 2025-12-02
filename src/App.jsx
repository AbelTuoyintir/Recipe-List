// src/App.jsx
import React, { useState } from 'react';
import Header from './components/Header';
import RecipeForm from './components/RecipeForm';
import RecipeList from './components/RecipeList';
import SearchBar from './components/SearchBar';

function App() {
  // Initial recipes data
  const [recipes, setRecipes] = useState([
    {
      id: 1,
      name: 'Spaghetti Carbonara',
      ingredients: 'Spaghetti, Eggs, Pancetta, Parmesan, Black Pepper',
      instructions: '1. Cook pasta 2. Mix eggs and cheese 3. Combine with pasta 4. Add pancetta',
      time: 20,
      serves: 4,
      difficulty: 'Easy',
      category: 'Main Course',
      favorite: true
    },
    {
      id: 2,
      name: 'Chocolate Chip Cookies',
      ingredients: 'Flour, Butter, Sugar, Chocolate Chips, Eggs, Vanilla',
      instructions: '1. Mix dry ingredients 2. Cream butter and sugar 3. Combine and add chips 4. Bake at 350°F',
      time: 25,
      serves: 12,
      difficulty: 'Medium',
      category: 'Dessert',
      favorite: true
    },
    {
      id: 3,
      name: 'Vegetable Stir Fry',
      ingredients: 'Broccoli, Carrots, Bell Peppers, Soy Sauce, Garlic, Ginger',
      instructions: '1. Chop vegetables 2. Stir-fry in hot oil 3. Add sauce 4. Serve with rice',
      time: 15,
      serves: 2,
      difficulty: 'Easy',
      category: 'Main Course',
      favorite: false
    }
  ]);

  // State for search and filters
  const [searchTerm, setSearchTerm] = useState('');
  const [showFavorites, setShowFavorites] = useState(false);
  const [difficultyFilter, setDifficultyFilter] = useState('all');

  // Function to add a new recipe
  const addRecipe = (newRecipe) => {
    setRecipes([newRecipe, ...recipes]);
  };

  // Function to toggle favorite status
  const toggleFavorite = (id) => {
    setRecipes(recipes.map(recipe =>
      recipe.id === id ? { ...recipe, favorite: !recipe.favorite } : recipe
    ));
  };

  // Filter recipes based on search and filters
  const filteredRecipes = recipes.filter(recipe => {
    const matchesSearch = recipe.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         recipe.ingredients.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFavorites = !showFavorites || recipe.favorite;
    const matchesDifficulty = difficultyFilter === 'all' || recipe.difficulty === difficultyFilter;
    
    return matchesSearch && matchesFavorites && matchesDifficulty;
  });

  // Calculate statistics
  const totalRecipes = recipes.length;
  const favoriteRecipes = recipes.filter(r => r.favorite).length;
  const easyRecipes = recipes.filter(r => r.difficulty === 'Easy').length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Header />
      
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Statistics Bar */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-lg p-4 shadow-sm text-center">
            <div className="text-2xl font-bold text-blue-600">{totalRecipes}</div>
            <div className="text-sm text-gray-600">Total Recipes</div>
          </div>
          <div className="bg-white rounded-lg p-4 shadow-sm text-center">
            <div className="text-2xl font-bold text-red-500">{favoriteRecipes}</div>
            <div className="text-sm text-gray-600">Favorites</div>
          </div>
          <div className="bg-white rounded-lg p-4 shadow-sm text-center">
            <div className="text-2xl font-bold text-green-500">{easyRecipes}</div>
            <div className="text-sm text-gray-600">Easy Recipes</div>
          </div>
          <div className="bg-white rounded-lg p-4 shadow-sm text-center">
            <div className="text-2xl font-bold text-purple-500">{filteredRecipes.length}</div>
            <div className="text-sm text-gray-600">Currently Showing</div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Column - Recipe Form */}
          <div className="lg:w-1/3">
            <RecipeForm onAddRecipe={addRecipe} />
            
            {/* Tip Box */}
            <div className="bg-white rounded-xl shadow-md p-5 mt-6">
              <h3 className="font-bold text-gray-800 mb-3 flex items-center">
                <span className="text-yellow-500 mr-2">💡</span>
                Cooking Tips
              </h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  Always taste as you cook
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  Use fresh ingredients when possible
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  Don't overcrowd the pan
                </li>
              </ul>
            </div>
          </div>

          {/* Right Column - Search and Recipes */}
          <div className="lg:w-2/3">
            <SearchBar 
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              showFavorites={showFavorites}
              setShowFavorites={setShowFavorites}
              difficultyFilter={difficultyFilter}
              setDifficultyFilter={setDifficultyFilter}
            />
            
            <RecipeList 
              recipes={filteredRecipes} 
              onToggleFavorite={toggleFavorite}
            />
          </div>
        </div>
      </main>

      <footer className="bg-gray-800 text-white py-6 mt-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-400">
            🍳 Recipe Finder • Learn React Components • {new Date().getFullYear()}
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;