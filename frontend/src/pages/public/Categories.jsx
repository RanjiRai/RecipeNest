import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChefHat, Coffee, Pizza, Soup, Beef, Cookie, Utensils, Sandwich } from 'lucide-react';
import { getCategories } from '../../services/categoryService';

const Categories = () => {
  const visualMap = {
    'Breakfast': { icon: Coffee, color: '#f59e0b' },
    'Lunch': { icon: Sandwich, color: '#10b981' },
    'Dinner': { icon: Utensils, color: '#ef4444' },
    'Dessert': { icon: Cookie, color: '#ec4899' },
    'Appetizers': { icon: Soup, color: '#8b5cf6' },
    'Main Course': { icon: Beef, color: '#3b82f6' },
    'Salads': { icon: ChefHat, color: '#65a30d' },
    'Fast Food': { icon: Pizza, color: '#f97316' },
    'Italian': { icon: Pizza, color: '#ef4444' },
    'Baking': { icon: Cookie, color: '#f59e0b' },
    'Healthy': { icon: ChefHat, color: '#10b981' }
  };

  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCategories()
      .then(data => setCategories(data || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="categories-page py-20">
      <div className="max-w-7xl mx-auto px-6 w-full">
        <div className="section-header text-center mb-12">
          <h1 className="text-3xl font-bold mb-4">Explore by Category</h1>
          <p className="text-[#6b7280] max-w-2xl mx-auto">
            Discover a wide variety of recipes curated by our professional chefs across different categories and cuisines.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-4 sm:gap-8">
          {loading ? <p>Loading categories...</p> : categories.map((category, index) => {
            const visual = visualMap[category.name] || { icon: Utensils, color: '#f97316' };
            const Icon = visual.icon;
            return (
              <Link to={`/recipes?category=${category.slug}`} key={index} className="bg-white rounded-xl p-8 sm:p-12 text-center border border-[#e5e7eb] shadow-[0_4px_15px_rgba(0,0,0,0.05)] transition-all duration-300 flex flex-col items-center hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(0,0,0,0.1)] hover:border-[#ea580c]">
                <div className="w-[70px] h-[70px] rounded-full flex items-center justify-center mb-6" style={{ backgroundColor: `${visual.color}15`, color: visual.color }}>
                  <Icon size={32} />
                </div>
                <h3 className="text-[1.25rem] font-semibold mb-2 text-[#111827]">{category.name}</h3>
                <span className="text-[0.9rem] text-[#6b7280]">Explore</span>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Categories;
