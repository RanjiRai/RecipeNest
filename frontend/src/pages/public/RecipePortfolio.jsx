import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Filter } from 'lucide-react';
import RecipeCard from '../../components/RecipeCard';
import { getFavoritesByUser } from '../../services/favoriteService';
import { getRecipes } from '../../services/recipeService';
import { getImageUrl } from '../../services/api';

const RecipePortfolio = () => {
  const [recipes, setRecipes] = useState([]);
  const [favoritesMap, setFavoritesMap] = useState({});
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [filters, setFilters] = useState({
    category: '',
    maxTime: '',
    servings: ''
  });
  const [searchParams] = useSearchParams();
  const category = searchParams.get('category');
  const userId = localStorage.getItem('userId');

  useEffect(() => {
    if (userId) {
      getFavoritesByUser(userId).then(favs => {
        const map = (favs || []).reduce((acc, f) => ({ ...acc, [f.recipeId]: f.id }), {});
        setFavoritesMap(map);
      }).catch(console.error);
    }
  }, [userId]);

  useEffect(() => {
    setLoading(true);
    getRecipes(category).then(data => {
      let fetchedRecipes = data || [];
      
      if (category) {
        fetchedRecipes = fetchedRecipes.filter(r => 
          r.categoryName.toLowerCase() === category.toLowerCase() || 
          (r.categorySlug && r.categorySlug.toLowerCase() === category.toLowerCase())
        );
      }

      setRecipes(fetchedRecipes.map(r => ({
        id: r.id,
        title: r.title,
        author: r.chefName || 'Unknown Chef',
        image: getImageUrl(r.imageUrl) || 'https://images.unsplash.com/photo-1495195129352-aec3297a992e?q=80&w=2070&auto=format&fit=crop',
        description: r.description,
        category: r.categoryName,
        ingredients: r.ingredients,
        tags: ['Recipe'],
        time: `${r.cookTimeMinutes} min`,
        servings: `${r.servings} servings`,
        calories: 'N/A'
      })));
    }).catch(console.error)
      .finally(() => setLoading(false));
  }, [category]);

  const pageTitle = category 
    ? `${category.charAt(0).toUpperCase() + category.slice(1)} Recipes` 
    : 'Explore Recipes';

  const filteredRecipes = recipes.filter(recipe => {
    // 1. Search term
    const matchesSearch = !searchTerm || 
      [recipe.title, recipe.description, recipe.category, recipe.author, recipe.ingredients]
        .some(val => val && val.toLowerCase().includes(searchTerm.toLowerCase()));
        
    // 2. Filters
    const matchesCategory = !filters.category || recipe.category === filters.category;
    
    const recipeTime = parseInt(recipe.time) || 0;
    const matchesTime = !filters.maxTime || recipeTime <= parseInt(filters.maxTime);
    
    const recipeServings = parseInt(recipe.servings) || 0;
    const matchesServings = !filters.servings || recipeServings === parseInt(filters.servings);
    
    return matchesSearch && matchesCategory && matchesTime && matchesServings;
  });

  return (
    <div className="py-20 px-6 max-w-7xl mx-auto">
      <div className="mb-12">
        <h1 className="text-[2rem] md:text-[2.5rem] font-bold mb-2 text-[#111827] text-center">{pageTitle}</h1>
        
        <div className="flex flex-col sm:flex-row gap-4 mt-6 mb-12 relative">
          <div className="flex-1 relative bg-white rounded-[20px] sm:rounded-[50px] p-4 sm:p-[0.4rem] shadow-[0_10px_30px_rgba(0,0,0,0.05)] border border-[#e5e7eb] flex flex-row items-center">
            <Search className="hidden sm:block absolute left-6 top-1/2 -translate-y-1/2 text-[#6b7280]" size={20} />
            <input 
              type="text" 
              placeholder="Search recipes, ingredients..." 
              className="flex-1 border-none bg-transparent py-3 px-4 sm:pl-14 text-[1rem] outline-none" 
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />
          </div>
          <button 
            className={`flex items-center justify-center gap-2 px-[1.25rem] py-[0.6rem] border border-[#d1d5db] rounded-lg font-medium text-[0.9rem] transition-all hover:bg-[#f9fafb] cursor-pointer no-underline bg-white ${isFilterOpen ? 'active' : ''}`}
            onClick={() => setIsFilterOpen(!isFilterOpen)}
          >
            <Filter size={18} /> Filters
          </button>

          {isFilterOpen && (
            <div className="absolute top-full right-0 mt-3 bg-white border border-[#e5e7eb] rounded-xl p-6 shadow-xl z-[50] min-w-[280px]">
              <div className="mb-6">
                <label className="block text-sm font-bold mb-2 text-[#111827]">Category</label>
                <select 
                  className="w-full p-3 border border-[#d1d5db] rounded-xl text-sm text-[#111827] bg-white transition-all focus:border-[#ea580c] outline-none" 
                  value={filters.category}
                  onChange={e => setFilters({...filters, category: e.target.value})}
                >
                  <option value="">All Categories</option>
                  {Array.from(new Set(recipes.map(r => r.category))).filter(Boolean).map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div className="mb-6">
                <label className="block text-sm font-bold mb-2 text-[#111827]">Max Cook Time</label>
                <select 
                  className="w-full p-3 border border-[#d1d5db] rounded-xl text-sm text-[#111827] bg-white transition-all focus:border-[#ea580c] outline-none" 
                  value={filters.maxTime}
                  onChange={e => setFilters({...filters, maxTime: e.target.value})}
                >
                  <option value="">Any Time</option>
                  <option value="15">Under 15 mins</option>
                  <option value="30">Under 30 mins</option>
                  <option value="60">Under 1 hour</option>
                </select>
              </div>
              <div className="mb-8">
                <label className="block text-sm font-bold mb-2 text-[#111827]">Servings</label>
                <input 
                  type="number" 
                  className="w-full p-3 border border-[#d1d5db] rounded-xl text-sm text-[#111827] bg-white transition-all focus:border-[#ea580c] outline-none" 
                  placeholder="e.g. 4"
                  value={filters.servings}
                  onChange={e => setFilters({...filters, servings: e.target.value})}
                />
              </div>
              <button 
                className="w-full bg-[#f3f4f6] text-[#374151] p-3 rounded-xl font-bold text-sm transition-all hover:bg-[#e5e7eb] flex items-center justify-center"
                onClick={() => setFilters({category: '', maxTime: '', servings: ''})}
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {loading ? <p>Loading...</p> : filteredRecipes.map(recipe => (
          <RecipeCard 
            key={recipe.id} 
            {...recipe} 
            isFavorited={!!favoritesMap[recipe.id]} 
            favoriteId={favoritesMap[recipe.id]}
          />
        ))}
        {!loading && filteredRecipes.length === 0 && (
          <div className="col-span-full text-center py-20 text-[#6b7280]">
            No recipes match your search and filters.
          </div>
        )}
      </div>
    </div>
  );
};

export default RecipePortfolio;
