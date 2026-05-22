import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronLeft, Globe, Share2, Mail } from 'lucide-react';
import RecipeCard from '../../components/RecipeCard';
import { getChef, getChefRecipes } from '../../services/chefService';

const ChefProfile = () => {
  const { id } = useParams();
  const [chef, setChef] = useState(null);
  const [chefRecipes, setChefRecipes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      getChef(id),
      getChefRecipes(id)
    ]).then(([chefData, recipesData]) => {
      if(chefData) {
        setChef({
          id: chefData.id,
          name: chefData.fullName,
          bio: chefData.bio || 'Passionate chef sharing recipes on RecipeNest.',
          avatar: chefData.profileImageUrl || 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=150&h=150&fit=crop'
        });
      }
      setChefRecipes((recipesData || []).map(r => ({
        id: r.id,
        title: r.title,
        author: r.chefName || 'Unknown Chef',
        image: r.imageUrl || 'https://images.unsplash.com/photo-1495195129352-aec3297a992e?q=80&w=2070&auto=format&fit=crop',
        description: r.description,
        category: r.categoryName,
        tags: ['Recipe'],
        time: `${r.cookTimeMinutes} min`,
        servings: `${r.servings} servings`,
        calories: 'N/A'
      })));
    }).catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  const handleShare = async () => {
    const shareData = {
      title: chef?.name || 'Chef Profile',
      text: chef?.bio || 'Check out this chef on RecipeNest!',
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.error('Error sharing:', err);
      }
    } else {
      try {
        await navigator.clipboard.writeText(window.location.href);
        alert('Chef profile link copied to clipboard!');
      } catch (err) {
        console.error('Error copying to clipboard:', err);
      }
    }
  };

  if (loading) return <div className="max-w-[1200px] mx-auto px-6 w-full py-20">Loading...</div>;
  if (!chef) return <div className="max-w-[1200px] mx-auto px-6 w-full py-20">Chef not found</div>;

  return (
    <div className="max-w-[1200px] mx-auto px-6 w-full pt-8 pb-16">
      <Link to="/chefs" className="inline-flex items-center gap-1 text-[#6b7280] font-medium mb-6 transition-colors duration-200 hover:text-[#111827]">
        <ChevronLeft size={16} /> Back to Chefs
      </Link>

      <div className="bg-white rounded-[10px] overflow-hidden shadow-sm border border-[#e5e7eb] mb-12">
        <div className="h-[120px] bg-[#ffedd5]"></div>
        <div className="px-8 pb-8 sm:text-left text-center">
          <div className="flex flex-col sm:flex-row justify-between sm:items-end items-center mt-[-50px] mb-4 gap-4 sm:gap-0">
            <div className="w-[120px] h-[120px] rounded-full border-4 border-white overflow-hidden bg-white">
              <img src={chef.avatar} alt={chef.name} className="w-full h-full object-cover" />
            </div>
            <div className="flex gap-[0.75rem] sm:mb-4 mb-0">
              <button className="w-[40px] h-[40px] rounded-full border border-[#e5e7eb] flex items-center justify-center text-[#6b7280] transition-all duration-200 hover:text-[#111827] hover:bg-[#f3f4f6]"><Globe size={18} /></button>
              <button onClick={handleShare} className="w-[40px] h-[40px] rounded-full border border-[#e5e7eb] flex items-center justify-center text-[#6b7280] transition-all duration-200 hover:text-[#111827] hover:bg-[#f3f4f6]"><Share2 size={18} /></button>
              <button className="w-[40px] h-[40px] rounded-full border border-[#e5e7eb] flex items-center justify-center text-[#6b7280] transition-all duration-200 hover:text-[#111827] hover:bg-[#f3f4f6]"><Mail size={18} /></button>
            </div>
          </div>
          
          <h1 className="text-[2rem] font-bold mb-2">{chef.name}</h1>
          <p className="text-[#6b7280] text-[1.1rem]">{chef.bio}</p>
        </div>
      </div>

      <div className="mt-8">
        <h2 className="text-[2.25rem] font-extrabold text-[#111827] mb-3">Recipes by {chef.name}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {chefRecipes.length > 0 ? (
            chefRecipes.map(recipe => (
              <RecipeCard key={recipe.id} {...recipe} />
            ))
          ) : (
            <p className="text-[#6b7280]">No recipes found for this chef yet.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ChefProfile;
