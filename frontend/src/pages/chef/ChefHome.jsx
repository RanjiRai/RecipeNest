import { Link } from 'react-router-dom';
import { Search, ChefHat, Heart, MessageCircle, Pizza, Croissant, Salad, Coffee, Utensils } from 'lucide-react';
import RecipeCard from '../../components/RecipeCard';
import { useState, useEffect } from 'react';
import { getRecipes } from '../../services/recipeService';
import { getCategories } from '../../services/categoryService';
import { getFavoritesByUser } from '../../services/favoriteService';
import { getImageUrl } from '../../services/api';

const ChefHome = () => {
  const IconMap = {
    Pizza: Pizza,
    Croissant: Croissant,
    Salad: Salad,
    Coffee: Coffee,
    Utensils: Utensils
  };

  const userName = localStorage.getItem('userName') || 'Chef Gordon';
  const firstName = userName.split(' ')[0];
  const userId = localStorage.getItem('userId');

  const [recipes, setRecipes] = useState([]);
  const [favoritesMap, setFavoritesMap] = useState({});
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (userId) {
      getFavoritesByUser(userId).then(favs => {
        const map = (favs || []).reduce((acc, f) => ({ ...acc, [f.recipeId]: f.id }), {});
        setFavoritesMap(map);
      }).catch(console.error);
    }
  }, [userId]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [recipesData, categoriesData] = await Promise.all([
          getRecipes(),
          getCategories()
        ]);
        setRecipes((recipesData || []).map(r => ({
          id: r.id,
          title: r.title,
          author: r.chefName || 'Unknown Chef',
          image: getImageUrl(r.imageUrl) || 'https://images.unsplash.com/photo-1495195129352-aec3297a992e?q=80&w=2070&auto=format&fit=crop',
          description: r.description,
          category: r.categoryName,
          tags: ['Recipe'],
          time: `${r.cookTimeMinutes} min`,
          servings: `${r.servings} servings`,
          calories: 'N/A'
        })));
        setCategories(categoriesData || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[680px] bg-[linear-gradient(rgba(0,0,0,0.6),rgba(0,0,0,0.6)),url('https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center flex items-center justify-center text-white">
        <div className="relative z-[2] max-w-[800px] px-8 text-center">
          <h1 className="text-[2.5rem] md:text-[3.5rem] font-[800] leading-[1.2] mb-4 tracking-[-0.01em]">Welcome, <span className="text-[#ea580c]">{firstName}</span></h1>
          <p className="text-[1.2rem] leading-[1.6] mb-10 opacity-90 max-w-[600px] mx-auto">
            Your culinary stage awaits. Share your latest creations, manage your recipes, and inspire the community.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center mt-4">
            <Link to="/chef-dashboard" className="inline-flex items-center justify-center gap-2 bg-[#ea580c] text-white px-8 py-4 rounded-xl text-lg font-bold border-none cursor-pointer transition-all hover:bg-[#c2410c] hover:-translate-y-1 shadow-lg hover:shadow-[#ea580c]/20 no-underline">Chef Portal</Link>
            <Link to="/add-recipe" className="px-8 py-4 rounded-xl font-bold text-lg transition-all cursor-pointer no-underline !text-white border-2 border-white bg-transparent hover:!bg-white hover:!text-[#111827] hover:-translate-y-1">Add New Recipe</Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 mb-8 max-w-7xl mx-auto px-6 w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="text-center p-6">
            <div className="w-[56px] h-[56px] bg-[#fff7ed] text-[#ea580c] rounded-full flex items-center justify-center mx-auto mb-5"><ChefHat size={28} /></div>
            <h3 className="text-[1.25rem] font-bold mb-3 text-[#111827]">Build Your Brand</h3>
            <p className="text-[#6b7280] text-[0.95rem] leading-[1.5]">Connect with food lovers and grow your following on the platform.</p>
          </div>
          <div className="text-center p-6">
            <div className="w-[56px] h-[56px] bg-[#fff7ed] text-[#ea580c] rounded-full flex items-center justify-center mx-auto mb-5"><Heart size={28} /></div>
            <h3 className="text-[1.25rem] font-bold mb-3 text-[#111827]">Recipe Analytics</h3>
            <p className="text-[#6b7280] text-[0.95rem] leading-[1.5]">Track how many people are saving and loving your culinary creations.</p>
          </div>
          <div className="text-center p-6">
            <div className="w-[56px] h-[56px] bg-[#fff7ed] text-[#ea580c] rounded-full flex items-center justify-center mx-auto mb-5"><MessageCircle size={28} /></div>
            <h3 className="text-[1.25rem] font-bold mb-3 text-[#111827]">Direct Feedback</h3>
            <p className="text-[#6b7280] text-[0.95rem] leading-[1.5]">Engage with your fans through comments and reviews on your recipes.</p>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-24 bg-[#f9fafb]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center">
            <h2 className="text-[2.25rem] font-extrabold text-[#111827] mb-3">Explore Categories</h2>
            <p className="text-[#6b7280] text-[1.1rem] max-w-[600px] mx-auto">See what other chefs are cooking in your favorite categories</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5 mt-12">
            {categories.slice(0, 5).map((category, index) => {
              const iconName = category.name === 'Italian' ? 'Pizza' : category.name === 'Baking' ? 'Croissant' : category.name === 'Healthy' ? 'Salad' : category.name === 'Breakfast' ? 'Coffee' : 'Utensils';
              const CategoryIcon = IconMap[iconName] || Utensils;
              return (
                <Link to={`/recipes?category=${category.slug}`} key={index} className="bg-white p-[2rem_1rem] rounded-xl text-center shadow-[0_4px_15px_rgba(0,0,0,0.03)] transition-all duration-300 cursor-pointer border border-[#e5e7eb] min-w-0 hover:-translate-y-[5px] hover:shadow-[0_10px_25px_rgba(0,0,0,0.06)] hover:border-[#ea580c]">
                  <div className="w-[50px] h-[50px] bg-[#ea580c] rounded-full flex items-center justify-center mx-auto mb-5">
                    <CategoryIcon size={28} color="white" strokeWidth={2} />
                  </div>
                  <h4 className="font-bold text-[1.1rem] mb-1 text-[#111827]">{category.name}</h4>
                  <p className="text-[0.85rem] text-[#6b7280]">Explore</p>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* Search Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-[2.25rem] font-extrabold text-[#111827] mb-3">Find culinary inspiration</h2>
          <div className="flex flex-col md:flex-row max-w-[650px] mx-auto mt-10 relative bg-white rounded-[20px] md:rounded-[50px] p-4 md:p-[0.4rem] shadow-[0_10px_30px_rgba(0,0,0,0.05)] border border-[#e5e7eb]">
            <Search className="hidden md:block absolute left-6 top-1/2 -translate-y-1/2 text-[#6b7280]" size={20} />
            <input type="text" placeholder="Search for ingredients or trending techniques..." className="flex-1 border-none bg-transparent py-3 md:py-3 px-4 md:px-4 md:pl-14 text-[1rem] outline-none" />
            <button className="inline-flex items-center justify-center gap-[0.4rem] bg-[#ea580c] text-white p-[0.625rem_1.25rem] rounded-lg text-[0.875rem] font-semibold border-none cursor-pointer transition-all hover:bg-[#c2410c] no-underline mt-4 md:mt-0 w-full md:w-auto rounded-[50px] py-3 px-8 font-semibold">Search</button>
          </div>
        </div>
      </section>

      {/* Trending Section */}
      <section className="pb-32 max-w-7xl mx-auto px-6 w-full pt-20">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-[2.25rem] font-extrabold text-[#111827] mb-3">What's Cooking?</h2>
            <p className="text-[#6b7280] text-[1.1rem] max-w-[600px]">The latest and greatest recipes from your fellow chefs.</p>
          </div>
          <Link to="/recipes" className="text-[#ea580c] font-medium flex items-center gap-2 mb-2">
            View all recipes &rarr;
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {recipes.length > 0 ? recipes.slice(0, 3).map((recipe) => (
            <RecipeCard 
              key={recipe.id} 
              {...recipe} 
              isFavorited={!!favoritesMap[recipe.id]} 
              favoriteId={favoritesMap[recipe.id]}
            />
          )) : <p>No trending recipes found.</p>}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#ea580c] py-16 text-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-[2.25rem] font-extrabold mb-4">Ready to share something new?</h2>
          <p className="text-[1.1rem] opacity-90 mb-8 max-w-[700px] mx-auto">
            Upload your latest recipe and let the world taste your culinary genius.
          </p>
          <Link to="/add-recipe" className="inline-block bg-white text-[#ea580c] py-[0.9rem] px-8 rounded-lg font-bold transition-all duration-200 hover:-translate-y-[2px] hover:shadow-[0_5px_15px_rgba(0,0,0,0.1)]">Add a Recipe</Link>
        </div>
      </section>
    </div>
  );
};

export default ChefHome;
