import { Link, useNavigate } from 'react-router-dom';
import { Heart, Clock, Users, Flame } from 'lucide-react';
import { useState } from 'react';
import { createFavorite, deleteFavorite } from '../services/favoriteService';

const RecipeCard = ({ id, title, author, image, description, category, tags, time, servings, calories, isFavorited: initialFavorited, favoriteId: initialFavoriteId, onToggleFavorite }) => {
  const navigate = useNavigate();
  const [isFavorited, setIsFavorited] = useState(initialFavorited || false);
  const [favoriteId, setFavoriteId] = useState(initialFavoriteId || null);
  const [loading, setLoading] = useState(false);

  const handleFavoriteClick = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    const token = localStorage.getItem('token');
    if (!token) {
      alert('Please log in to save favorites');
      navigate('/login');
      return;
    }

    if (loading) return;

    try {
      setLoading(true);
      if (isFavorited && favoriteId) {
        await deleteFavorite(favoriteId);
        setIsFavorited(false);
        setFavoriteId(null);
        if (onToggleFavorite) onToggleFavorite(id, false);
      } else {
        const result = await createFavorite(id);
        setIsFavorited(true);
        setFavoriteId(result.id);
        if (onToggleFavorite) onToggleFavorite(id, true);
      }
    } catch (err) {
      console.error('Favorite action failed:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-lg shadow-black/5 flex flex-col transition-all duration-300 hover:shadow-2xl hover:shadow-black/10 hover:-translate-y-2 border border-[#f3f4f6] group">
      <div className="relative h-[240px] w-full overflow-hidden">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
          onError={(e) => {
            e.target.src = 'https://images.unsplash.com/photo-1495195129352-aec3297a992e?q=80&w=2070&auto=format&fit=crop';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60"></div>
        
        <button 
          className={`absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full w-10 h-10 flex items-center justify-center transition-all duration-300 shadow-sm hover:scale-110 ${isFavorited ? 'text-[#ef4444]' : 'text-[#6b7280] hover:text-[#ea580c]'}`}
          onClick={handleFavoriteClick}
          disabled={loading}
          title={isFavorited ? "Remove from favorites" : "Add to favorites"}
        >
          <Heart size={20} fill={isFavorited ? "currentColor" : "none"} className={isFavorited ? "scale-110 transition-transform" : "transition-transform"} />
        </button>
        
        <div className="absolute bottom-4 left-4 bg-[#ea580c] text-white py-1.5 px-4 rounded-full text-[0.8rem] font-bold tracking-wide uppercase shadow-md">
          {category}
        </div>
      </div>
      
      <div className="p-6 flex-1 flex flex-col">
        <Link to={`/recipes/${id}`} className="group-hover:text-[#ea580c] transition-colors">
          <h3 className="text-[1.35rem] font-bold mb-1 text-[#111827] line-clamp-1">{title}</h3>
        </Link>
        <p className="text-[0.95rem] text-[#6b7280] mb-4">by <span className="font-medium text-[#4b5563]">{author}</span></p>
        
        <p className="text-[1rem] text-[#4b5563] mb-6 line-clamp-2 leading-relaxed flex-1">{description}</p>
        
        <div className="flex flex-wrap gap-2 mb-2 mt-auto">
          {tags.map((tag, index) => (
            <span key={index} className="bg-[#f3f4f6] text-[#4b5563] py-1 px-3 rounded-full text-[0.8rem] font-medium border border-[#e5e7eb]">{tag}</span>
          ))}
        </div>
      </div>
      
      <div className="flex justify-between items-center py-4 px-6 border-t border-[#f3f4f6] bg-[#fdfdfd]">
        <div className="flex items-center gap-2 text-[0.9rem] text-[#6b7280] font-medium">
          <Clock size={18} className="text-[#ea580c]" />
          <span>{time}</span>
        </div>
        <div className="flex items-center gap-2 text-[0.9rem] text-[#6b7280] font-medium">
          <Users size={18} className="text-[#ea580c]" />
          <span>{servings}</span>
        </div>
        <div className="flex items-center gap-2 text-[0.9rem] text-[#6b7280] font-medium">
          <Flame size={18} className="text-[#ea580c]" />
          <span>{calories}</span>
        </div>
      </div>
    </div>

  );
};

export default RecipeCard;
