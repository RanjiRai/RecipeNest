import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import RecipeCard from '../../components/RecipeCard';
import { getFavoritesByUser } from '../../services/favoriteService';
import { Heart } from 'lucide-react';

const UserFavorites = () => {
  const [favoriteRecipes, setFavoriteRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const userId = localStorage.getItem('userId');

  const handleFavoriteToggle = (recipeId, isFavorited) => {
    if (!isFavorited) {
      setFavoriteRecipes(prev => prev.filter(r => r.id !== recipeId));
    }
  };

  useEffect(() => {
    if (!userId) {
      setLoading(false);
      return;
    }
    getFavoritesByUser(userId)
      .then(data => {
        setFavoriteRecipes((data || []).map(f => ({
          id: f.recipeId,
          favoriteId: f.id,
          title: f.recipeTitle,
          author: 'Unknown Chef', // Backend could be updated to include this
          image: f.recipeImageUrl || 'https://images.unsplash.com/photo-1495195129352-aec3297a992e?q=80&w=2070&auto=format&fit=crop',
          description: f.recipeDescription || '',
          category: f.categoryName || 'Favorite',
          tags: ['Favorite'],
          time: f.cookTimeMinutes ? `${f.cookTimeMinutes} min` : '-',
          servings: f.servings ? `${f.servings} servings` : '-',
          calories: 'N/A'
        })));
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [userId]);

  if (loading) return <div className="max-w-[1200px] mx-auto px-6 w-full py-20 text-center">Loading...</div>;

  return (
    <div className="flex flex-col min-h-[calc(100vh-64px)] bg-[#f9fafb]">
      
      <div className="max-w-[1200px] mx-auto px-6 w-full py-12">
        <div className="mb-12">
          <div className="flex items-center gap-[0.75rem] mb-4">
            <div className="bg-[#fff7ed] p-3 rounded-full text-[#ea580c]">
              <Heart size={28} fill="currentColor" />
            </div>
            <h1 className="text-3xl font-bold">My Favorites</h1>
          </div>
          <p className="text-[#6b7280] max-w-2xl">
            Here are all the recipes you've saved to your personal collection. 
            You can access them anytime and anywhere.
          </p>
        </div>

        {favoriteRecipes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {favoriteRecipes.map((recipe) => (
              <RecipeCard 
                key={recipe.id} 
                {...recipe} 
                isFavorited={true} 
                favoriteId={recipe.favoriteId}
                onToggleFavorite={handleFavoriteToggle} 
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-[#f9fafb] rounded-2xl border-2 border-dashed border-[#e5e7eb]">
            <Heart size={64} className="mx-auto text-gray-300 mb-4" />
            <h2 className="text-xl font-semibold mb-2">No favorites yet</h2>
            <p className="text-[#6b7280] mb-6">Start exploring recipes and save the ones you love!</p>
            <Link to="/recipes" className="inline-flex items-center justify-center gap-[0.4rem] bg-[#ea580c] text-white p-[0.625rem_1.25rem] rounded-lg text-[0.875rem] font-semibold border-none cursor-pointer transition-all hover:bg-[#c2410c] no-underline">Browse Recipes</Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserFavorites;
