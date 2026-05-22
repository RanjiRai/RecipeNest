import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Book, Heart, Eye, TrendingUp } from 'lucide-react';
import ChefSidebar from '../../components/ChefSidebar';
import { getMyChefRecipes } from '../../services/chefService';
import { getImageUrl } from '../../services/api';

const ChefDashboard = () => {
  const [recipes, setRecipes] = useState([]);
  const userId = localStorage.getItem('userId');

  useEffect(() => {
    if (userId) {
      getMyChefRecipes(userId).then(data => setRecipes(data || [])).catch(console.error);
    }
  }, [userId]);


  const chartData = [
    { day: 'Jan', pct: 30 },
    { day: 'Feb', pct: 50 },
    { day: 'Mar', pct: 40 },
    { day: 'Apr', pct: 75 },
    { day: 'May', pct: 60 },
    { day: 'Jun', pct: 95 },
    { day: 'Jul', pct: 80 },
    { day: 'Aug', pct: 55 },
    { day: 'Sep', pct: 70 },
    { day: 'Oct', pct: 85 },
    { day: 'Nov', pct: 65 },
    { day: 'Dec', pct: 90 },
  ];

  const stats = [
    { label: 'Total Recipes',   value: recipes.length.toString(),    trend: 'Overall total',    Icon: Book },
    { label: 'Total Likes',     value: '0',  trend: 'Not implemented',  Icon: Heart },
    { label: 'Total Views',     value: '0', trend: 'Not implemented',  Icon: Eye },
    { label: 'Engagement Rate', value: '0%', trend: 'Not implemented', Icon: TrendingUp },
  ];

  const recent = recipes.slice(-5).reverse();

  return (
  <div className="flex min-h-screen bg-[#f5f5f5]">
    <ChefSidebar />
    <main className="flex-1 p-10 bg-[#f9fafb] min-w-0">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-[#111827]">Dashboard</h1>
        <Link to="/add-recipe" className="inline-flex items-center justify-center gap-2 bg-[#ea580c] text-white px-6 py-3 rounded-xl text-sm font-bold shadow-md hover:bg-[#c2410c] hover:-translate-y-1 transition-all no-underline">
          + Add New Recipe
        </Link>
      </div>

      {/* 4 Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {stats.map(({ label, value, trend, Icon }) => (
          <div className="bg-white border border-[#e5e7eb] rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-300" key={label}>
            <div className="flex justify-between items-start mb-4">
              <span className="text-xs text-[#6b7280] font-bold uppercase tracking-wider">{label}</span>
              <Icon size={18} className="text-[#d1d5db]" />
            </div>
            <div className="text-3xl font-extrabold text-[#111827] mb-2">{value}</div>
            <div className="text-xs text-[#6b7280] font-medium">{trend}</div>
          </div>
        ))}
      </div>

      {/* Bottom Grid: Chart + Recent */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* Overview Chart */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-8 border border-[#e5e7eb] shadow-sm">
          <h3 className="text-lg font-bold text-[#111827] mb-8">Overview</h3>

          <div className="flex items-end gap-3 h-[200px]">
            {/* Y-axis */}
            <div className="flex flex-col justify-between h-full pb-6">
              {['1000', '750', '500', '250', '0'].map(v => (
                <span key={v} className="text-[10px] text-[#9ca3af] font-medium text-right w-8">{v}</span>
              ))}
            </div>

            {/* Bars */}
            <div className="flex-1 flex items-end gap-2 h-full">
              {chartData.map(({ day, pct }) => (
                <div key={day} className="flex-1 flex flex-col items-center justify-end h-full group">
                  <div 
                    className="w-full bg-[#ea580c] rounded-t-sm transition-all duration-300 group-hover:bg-[#c2410c]" 
                    style={{ height: `${pct}%` }} 
                  />
                  <span className="text-[10px] text-[#9ca3af] font-medium mt-2">{day}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Recipes */}
        <div className="bg-white rounded-2xl p-8 border border-[#e5e7eb] shadow-sm">
          <h3 className="text-lg font-bold text-[#111827] mb-2">Recent Recipes</h3>
          <p className="text-sm text-[#6b7280] mb-8">
            You have {recipes.length} total recipes.
          </p>

          <div className="space-y-2">
            {recent.map((r, i) => (
              <div key={i} className={`flex items-center gap-4 py-4 ${i < recent.length - 1 ? 'border-b border-[#f3f4f6]' : ''}`}>
                <img
                  src={getImageUrl(r.imageUrl) || 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=40&h=40&fit=crop'}
                  alt={r.title}
                  className="w-12 h-12 rounded-lg object-cover flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-[#111827] truncate m-0">
                    {r.title}
                  </p>
                  <p className="text-xs text-[#9ca3af] m-0">0 likes</p>
                </div>
                <Link
                  to="/chef-my-recipes"
                  className="text-sm font-bold text-[#ea580c] hover:underline"
                >
                  Edit
                </Link>
              </div>
            ))}
          </div>
        </div>

      </div>
    </main>
  </div>
  );
};

export default ChefDashboard;
