import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Eye, Pencil, Trash2 } from 'lucide-react';
import ChefSidebar from '../../components/ChefSidebar';
import { getMyChefRecipes } from '../../services/chefService';
import { deleteRecipe } from '../../services/recipeService';
import { getImageUrl } from '../../services/api';

const ChefMyRecipes = () => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const userId = localStorage.getItem('userId');

  const fetchRecipes = () => {
    if (!userId) return;
    setLoading(true);
    getMyChefRecipes(userId)
      .then(data => setRecipes(data || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchRecipes();
  }, [userId]);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this recipe?')) {
      try {
        await deleteRecipe(id);
        fetchRecipes();
      } catch (err) {
        alert('Failed to delete recipe');
      }
    }
  };

  return (
  <div className="flex min-h-screen bg-[#f5f5f5]">
    <ChefSidebar />
    <main className="flex-1 p-10 bg-[#f9fafb] min-w-0">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-[#111827]">My Recipes</h1>
        <Link to="/add-recipe" className="inline-flex items-center justify-center gap-2 bg-[#ea580c] text-white px-6 py-3 rounded-xl text-sm font-bold shadow-md hover:bg-[#c2410c] hover:-translate-y-1 transition-all no-underline">
          + Add New Recipe
        </Link>
      </div>

      <div className="bg-white rounded-2xl p-8 border border-[#e5e7eb] shadow-sm">
        <h3 className="text-lg font-bold text-[#111827] mb-6">All Recipes</h3>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead className="bg-[#f9fafb]">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-bold text-[#6b7280] uppercase tracking-wider">Recipe</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-[#6b7280] uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-[#6b7280] uppercase tracking-wider">Likes</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-[#6b7280] uppercase tracking-wider">Created</th>
                <th className="px-6 py-4 text-right text-xs font-bold text-[#6b7280] uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f3f4f6]">
              {loading ? (
                <tr className="group hover:bg-[#fafafa] transition-colors"><td colSpan="5" className="text-center p-[0.75rem_1rem] border-b border-[#f3f4f6] text-[#374151] text-[0.875rem] align-middle group-last:border-0">Loading...</td></tr>
              ) : recipes.length === 0 ? (
                <tr className="group hover:bg-[#fafafa] transition-colors"><td colSpan="5" className="text-center" style={{ color: '#9ca3af' }}>No recipes yet. Add your first recipe!</td></tr>
              ) : recipes.map((r) => (
                <tr key={r.id} className="group hover:bg-[#fafafa] transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <img
                        src={getImageUrl(r.imageUrl) || 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=36&h=36&fit=crop'}
                        alt={r.title}
                        className="w-10 h-10 rounded-lg object-cover flex-shrink-0"
                      />
                      <span className="text-sm font-bold text-[#111827]">{r.title}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${r.status === 'Approved' ? 'bg-green-100 text-green-700' : r.status === 'Pending' ? 'bg-orange-100 text-orange-700' : 'bg-red-100 text-red-700'}`}>
                      {r.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-[#6b7280]">0</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-[#6b7280]">{new Date(r.createdAt).toLocaleDateString()}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
                    <div className="flex items-center gap-2 justify-end">
                      <Link to={`/recipes/${r.id}`} className="p-2 text-[#6b7280] hover:text-[#ea580c] hover:bg-[#fff7ed] rounded-lg transition-all"><Eye size={18} /></Link>
                      <Link to={`/chef-edit-recipe/${r.id}`} className="p-2 text-[#6b7280] hover:text-[#ea580c] hover:bg-[#fff7ed] rounded-lg transition-all"><Pencil size={18} /></Link>
                      <button onClick={() => handleDelete(r.id)} className="p-2 text-[#6b7280] hover:text-[#ef4444] hover:bg-[#fef2f2] rounded-lg transition-all"><Trash2 size={18} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  </div>
  );
};

export default ChefMyRecipes;
