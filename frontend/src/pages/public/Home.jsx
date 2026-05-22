import { Link } from 'react-router-dom';
import { Search, ChevronDown, ChefHat, Heart, MessageCircle, Pizza, Croissant, Salad, Coffee, Utensils } from 'lucide-react';
import RecipeCard from '../../components/RecipeCard';
import { useState, useEffect } from 'react';
import { getRecipes, getTrendingRecipes } from '../../services/recipeService';
import { getCategories } from '../../services/categoryService';
import { getFavoritesByUser } from '../../services/favoriteService';
import { getImageUrl } from '../../services/api';
const Home = () => {
  const IconMap = {
    Pizza: Pizza,
    Croissant: Croissant,
    Salad: Salad,
    Coffee: Coffee,
    Utensils: Utensils
  };

  const [recipes, setRecipes] = useState([]);
  const [trendingRecipes, setTrendingRecipes] = useState([]);
  const [favoritesMap, setFavoritesMap] = useState({});
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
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
    const fetchData = async () => {
      try {
        const [recipesData, categoriesData, trendingData] = await Promise.all([
          getRecipes(),
          getCategories(),
          getTrendingRecipes()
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
        setTrendingRecipes((trendingData || []).map(r => ({
          id: r.id,
          title: r.title,
          author: r.chefName || 'Unknown Chef',
          image: getImageUrl(r.imageUrl) || 'https://images.unsplash.com/photo-1495195129352-aec3297a992e?q=80&w=2070&auto=format&fit=crop',
          description: r.description,
          category: r.categoryName,
          tags: ['Trending'],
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

  if (loading) return <div className="text-center py-20">Loading...</div>;

  return (
    <div className="flex flex-col min-h-screen">
      <section 
        className="relative h-[85vh] min-h-[600px] bg-cover bg-center flex items-center justify-center text-white"
        style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url('https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=2000&auto=format&fit=crop')` }}
      >
        <div className="relative z-[2] max-w-[900px] px-8 text-center mt-[-20px]">
          <h1 className="text-[3rem] md:text-[4.5rem] font-black leading-[1.1] mb-6 tracking-tight">
            Welcome to <span className="text-[#ea580c]">RecipeNest</span>
          </h1>
          <p className="text-[1.1rem] md:text-[1.35rem] leading-relaxed mb-12 opacity-90 max-w-[700px] mx-auto font-medium">
            Explore thousands of world-class recipes from professional chefs
            and a passionate community of food lovers.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link to="/register" className="bg-[#ea580c] text-white px-10 py-5 rounded-xl text-lg font-bold shadow-xl shadow-[#ea580c]/30 hover:bg-[#c2410c] hover:-translate-y-1 transition-all duration-300">Get Started</Link>
            <Link to="/recipes" className="bg-white/10 backdrop-blur-md text-white border-2 border-white/30 px-10 py-5 rounded-xl text-lg font-bold hover:bg-white hover:text-[#111827] hover:-translate-y-1 transition-all duration-300">Explore Recipes</Link>
          </div>
        </div>
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-70">
          <ChevronDown size={32} />
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          <div className="flex flex-col items-center text-center group">
            <div className="w-20 h-20 bg-[#fff7ed] text-[#ea580c] rounded-3xl flex items-center justify-center mb-8 transition-all duration-300 group-hover:bg-[#ea580c] group-hover:text-white group-hover:rotate-6 shadow-sm">
              <ChefHat size={36} />
            </div>
            <h3 className="text-[1.5rem] font-bold mb-4 text-[#111827]">Top Rated Chefs</h3>
            <p className="text-[#6b7280] text-[1.05rem] leading-relaxed">Follow professional chefs and discover their secret recipes and techniques.</p>
          </div>
          
          <div className="flex flex-col items-center text-center group">
            <div className="w-20 h-20 bg-[#fff7ed] text-[#ea580c] rounded-3xl flex items-center justify-center mb-8 transition-all duration-300 group-hover:bg-[#ea580c] group-hover:text-white group-hover:-rotate-6 shadow-sm">
              <Heart size={36} />
            </div>
            <h3 className="text-[1.5rem] font-bold mb-4 text-[#111827]">Save Favorites</h3>
            <p className="text-[#6b7280] text-[1.05rem] leading-relaxed">Build your personal cookbook by saving recipes you love for later.</p>
          </div>
          
          <div className="flex flex-col items-center text-center group">
            <div className="w-20 h-20 bg-[#fff7ed] text-[#ea580c] rounded-3xl flex items-center justify-center mb-8 transition-all duration-300 group-hover:bg-[#ea580c] group-hover:text-white group-hover:rotate-6 shadow-sm">
              <MessageCircle size={36} />
            </div>
            <h3 className="text-[1.5rem] font-bold mb-4 text-[#111827]">Share & Review</h3>
            <p className="text-[#6b7280] text-[1.05rem] leading-relaxed">Share your culinary creations and leave reviews to help the community.</p>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="text-left">
              <h2 className="text-[2.5rem] font-black text-[#111827] mb-4 tracking-tight">Browse by Category</h2>
              <p className="text-[#6b7280] text-[1.15rem] max-w-[500px] leading-relaxed">Explore recipes organized by cuisine type and meal category</p>
            </div>
            <Link to="/categories" className="text-[#ea580c] font-bold text-[1.1rem] hover:underline transition-all">View all categories &rarr;</Link>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {categories.slice(0, 5).map((category, index) => {
              const iconName = category.name === 'Italian' ? 'Pizza' : category.name === 'Baking' ? 'Croissant' : category.name === 'Healthy' ? 'Salad' : category.name === 'Breakfast' ? 'Coffee' : 'Utensils';
              const CategoryIcon = IconMap[iconName] || Utensils;
              return (
                <Link to={`/recipes?category=${category.slug}`} key={index} className="group bg-[#f9fafb] p-10 rounded-2xl text-center border border-[#e5e7eb] transition-all duration-300 hover:bg-white hover:shadow-2xl hover:shadow-[#ea580c]/10 hover:border-[#ea580c] hover:-translate-y-2">
                  <div className="w-[72px] h-[72px] bg-white text-[#ea580c] rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm group-hover:bg-[#ea580c] group-hover:text-white transition-all duration-300">
                    <CategoryIcon size={32} />
                  </div>
                  <h4 className="font-bold text-[1.25rem] text-[#111827] group-hover:text-[#ea580c] transition-colors">{category.name}</h4>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* Search Section */}
      <section className="py-24 bg-[#f9fafb] border-y border-[#e5e7eb]">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-[2.5rem] font-black text-[#111827] mb-4 tracking-tight">Find exactly what you're craving</h2>
          <p className="text-[#6b7280] text-[1.15rem] mb-12">Search through our extensive library of hand-crafted recipes.</p>
          <div className="flex flex-col md:flex-row max-w-[800px] mx-auto relative bg-white rounded-[50px] p-2 shadow-xl shadow-[#ea580c]/5 border border-[#e5e7eb]">
            <Search className="hidden md:block absolute left-8 top-1/2 -translate-y-1/2 text-[#9ca3af]" size={24} />
            <input type="text" placeholder="Search for 'risotto', 'vegan', or 'gluten-free'..." className="flex-1 border-none bg-transparent py-4 px-6 md:pl-20 text-[1.1rem] outline-none placeholder:text-[#9ca3af]" />
            <button className="bg-[#ea580c] text-white py-4 px-10 rounded-full font-bold text-[1.1rem] shadow-md hover:bg-[#c2410c] hover:-translate-y-1 transition-all whitespace-nowrap mt-4 md:mt-0">Search Recipes</button>
          </div>
        </div>
      </section>

      {/* Trending Section */}
      <section className="py-32 max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="text-left">
            <h2 className="text-[2.5rem] font-black text-[#111827] mb-4 tracking-tight">Trending Now</h2>
            <p className="text-[#6b7280] text-[1.15rem] max-w-[500px] leading-relaxed">The most loved recipes from our community this week</p>
          </div>
          <Link to="/recipes" className="text-[#ea580c] font-bold text-[1.1rem] hover:underline transition-all">View all recipes &rarr;</Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {trendingRecipes.length > 0 ? trendingRecipes.map((recipe) => (
            <RecipeCard 
              key={recipe.id} 
              {...recipe} 
              isFavorited={!!favoritesMap[recipe.id]} 
              favoriteId={favoritesMap[recipe.id]}
            />
          )) : (
            <div className="col-span-3 text-center py-10">
              <p className="text-[#6b7280] text-[1.1rem]">No trending recipes right now. Check back later!</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Banner Section */}
      <section className="bg-gradient-to-r from-[#ea580c] to-[#f97316] py-24 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 backdrop-blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full -ml-24 -mb-24 backdrop-blur-3xl"></div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-[2]">
          <div className="max-w-[800px] mx-auto text-center">
            <h2 className="text-[3rem] font-black mb-6 tracking-tight leading-tight">Share your culinary journey</h2>
            <p className="text-[1.25rem] opacity-90 mb-10 leading-relaxed font-medium">
              Join thousands of food lovers and chefs. Create your profile, upload recipes, and get feedback from the community.
            </p>
            <div className="flex justify-center">
              <Link to="/register" className="inline-block bg-white text-[#ea580c] py-5 px-12 rounded-xl font-bold text-lg shadow-xl shadow-black/10 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/20 transition-all duration-300">Create Free Account</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
