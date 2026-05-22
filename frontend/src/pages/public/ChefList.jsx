import { useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import ChefCard from '../../components/ChefCard';
import { getChefs } from '../../services/chefService';

const ChefList = () => {
  const [chefs, setChefs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    getChefs().then(data => {
      setChefs((data || []).map(c => ({
        id: c.id,
        name: c.fullName,
        bio: c.bio || 'Passionate chef sharing recipes on RecipeNest.',
        avatar: c.profileImageUrl || 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=150&h=150&fit=crop'
      })));
    }).catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const filteredChefs = chefs.filter(chef => {
    if (!searchTerm) return true;
    const term = searchTerm.toLowerCase();
    return (
      (chef.name && chef.name.toLowerCase().includes(term)) ||
      (chef.bio && chef.bio.toLowerCase().includes(term)) ||
      (chef.specialties && chef.specialties.join(', ').toLowerCase().includes(term))
    );
  });

  return (
    <div className="py-20 px-6 max-w-7xl mx-auto">
      <div className="mb-12 text-center">
        <h1 className="text-[2rem] md:text-[2.5rem] font-bold mb-2 text-[#111827]">Meet Our Chefs</h1>
        <p className="text-[#6b7280] text-[1.1rem] mb-8">Talented culinary experts sharing their best creations.</p>
        
        <div className="flex flex-col md:flex-row max-w-[600px] mx-auto relative bg-white rounded-[20px] md:rounded-[50px] p-4 md:p-[0.4rem] shadow-[0_10px_30px_rgba(0,0,0,0.05)] border border-[#e5e7eb]">
          <Search className="hidden md:block absolute left-6 top-1/2 -translate-y-1/2 text-[#6b7280]" size={20} />
          <input 
            type="text" 
            placeholder="Find a chef..." 
            className="flex-1 border-none bg-transparent py-3 md:py-3 px-4 md:px-4 md:pl-14 text-[1rem] outline-none" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {loading ? <p>Loading chefs...</p> : filteredChefs.map(chef => (
          <ChefCard key={chef.id} {...chef} />
        ))}
        {!loading && filteredChefs.length === 0 && (
          <div className="col-span-full text-center py-12 text-[#6b7280]">
            No chefs match your search.
          </div>
        )}
      </div>
    </div>
  );
};

export default ChefList;
