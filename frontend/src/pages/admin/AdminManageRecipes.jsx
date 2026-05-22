import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, Eye, Trash2, Check, X } from 'lucide-react';
import AdminSidebar from '../../components/AdminSidebar';
import { approveRecipe, rejectRecipe, deleteRecipe } from '../../services/recipeService';
import { getAllAdminRecipes, toggleTrending } from '../../services/adminService';
import { Flame } from 'lucide-react';
import { getImageUrl } from '../../services/api';

const TABS = ['All Recipes', 'Pending Approval', 'Approved', 'Rejected'];

const AdminManageRecipes = () => {
  const [tab, setTab] = useState('All Recipes');
  const [allRecipes, setAllRecipes] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchRecipes = async () => {
    setLoading(true);
    try {
      const data = await getAllAdminRecipes();
      setAllRecipes(data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecipes();
  }, []);

  const handleApprove = async (id) => {
    try { await approveRecipe(id); fetchRecipes(); } catch(e) { alert('Failed to approve'); }
  };
  const handleReject = async (id) => {
    try { await rejectRecipe(id); fetchRecipes(); } catch(e) { alert('Failed to reject'); }
  };
  const handleDelete = async (id) => {
    if(window.confirm('Delete recipe?')) {
      try { await deleteRecipe(id); fetchRecipes(); } catch(e) { alert('Failed to delete'); }
    }
  };

  const handleToggleTrending = async (id) => {
    try { 
      await toggleTrending(id); 
      fetchRecipes(); 
    } catch(e) { 
      alert('Failed to toggle trending status'); 
    }
  };

  const pending = allRecipes.filter(r => r.status === 'Pending').length;

  const filtered = tab === 'All Recipes'       ? allRecipes
    : tab === 'Pending Approval'               ? allRecipes.filter(r => r.status === 'Pending')
    : tab === 'Approved'                       ? allRecipes.filter(r => r.status === 'Approved')
    : allRecipes.filter(r => r.status === 'Rejected');

  return (
    <div className="flex min-h-screen bg-[#f5f5f5]">
      <AdminSidebar />
    <main className="flex-1 p-10 bg-[#f9fafb] min-w-0">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-[#111827]">Manage Recipes</h1>
        <Link to="/admin-add-recipe" className="inline-flex items-center justify-center gap-2 bg-[#ea580c] text-white px-6 py-3 rounded-xl text-sm font-bold shadow-md hover:bg-[#c2410c] hover:-translate-y-1 transition-all no-underline">
          + Add Recipe
        </Link>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-8 border-b border-[#e5e7eb] mb-10 overflow-x-auto">
        {TABS.map(t => (
          <button 
            key={t} 
            className={`pb-4 px-2 text-sm font-bold transition-all relative whitespace-nowrap ${tab === t ? 'text-[#ea580c]' : 'text-[#6b7280] hover:text-[#111827]'}`} 
            onClick={() => setTab(t)}
          >
            {t}
            {t === 'Pending Approval' && pending > 0 && (
              <span className="ml-2 bg-[#ea580c] text-white text-[10px] font-bold px-2 py-0.5 rounded-full">{pending}</span>
            )}
            {tab === t && (
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#ea580c] rounded-full" />
            )}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-2xl p-8 border border-[#e5e7eb] shadow-sm">
        <div className="flex justify-between items-center mb-8">
          <h3 className="text-lg font-bold text-[#111827]">All Recipes</h3>
          <div className="flex items-center gap-2 bg-[#f9fafb] border border-[#e5e7eb] px-4 py-2 rounded-xl">
            <Search size={16} className="text-[#9ca3af]" />
            <input type="text" placeholder="Search recipes..." className="bg-transparent border-none outline-none text-sm text-[#374151] w-48 placeholder:text-[#9ca3af]" />
          </div>
        </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead className="bg-[#f9fafb]">
                <tr>
                  <th className="px-6 py-4 text-xs font-bold text-[#6b7280] uppercase tracking-wider">Recipe</th>
                  <th className="px-6 py-4 text-xs font-bold text-[#6b7280] uppercase tracking-wider">Chef</th>
                  <th className="px-6 py-4 text-xs font-bold text-[#6b7280] uppercase tracking-wider">Status</th>
                  <th className="px-6 py-4 text-xs font-bold text-[#6b7280] uppercase tracking-wider">Likes</th>
                  <th className="px-6 py-4 text-right text-xs font-bold text-[#6b7280] uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f3f4f6]">
                {loading ? (
                  <tr className="group hover:bg-[#fafafa] transition-colors"><td colSpan="5" className="text-center p-[0.75rem_1rem] border-b border-[#f3f4f6] text-[#374151] text-[0.875rem] align-middle group-last:border-0">Loading...</td></tr>
                ) : filtered.length === 0 ? (
                  <tr className="group hover:bg-[#fafafa] transition-colors"><td colSpan="5" className="text-center" style={{ color: '#9ca3af' }}>No recipes found.</td></tr>
                ) : filtered.map((r) => (
                  <tr key={r.id} className="hover:bg-[#fafafa] transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <img src={getImageUrl(r.imageUrl) || 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=36&h=36&fit=crop'} alt={r.title} className="w-10 h-10 rounded-lg object-cover flex-shrink-0" />
                        <span className="text-sm font-bold text-[#111827]">{r.title}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-[#6b7280] font-medium">{r.chefName}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${r.status === 'Approved' ? 'bg-green-100 text-green-700' : r.status === 'Pending' ? 'bg-orange-100 text-orange-700' : 'bg-red-100 text-red-700'}`}>
                        {r.status}
                      </span>
                      {r.isTrending && (
                        <span className="ml-2 px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-purple-100 text-purple-700">
                          Trending
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-[#6b7280]">0</td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
                      <div className="flex items-center gap-2 justify-end">
                        {r.status === 'Pending' && (
                          <>
                            <button onClick={() => handleApprove(r.id)} className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-all" title="Approve"><Check size={18} /></button>
                            <button onClick={() => handleReject(r.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-all" title="Reject"><X size={18} /></button>
                          </>
                        )}
                        <Link to={`/recipes/${r.id}`} className="p-2 text-[#6b7280] hover:text-[#ea580c] hover:bg-[#fff7ed] rounded-lg transition-all" title="View"><Eye size={18} /></Link>
                        <button onClick={() => handleDelete(r.id)} className="p-2 text-[#6b7280] hover:text-red-600 hover:bg-red-50 rounded-lg transition-all" title="Delete"><Trash2 size={18} /></button>
                        {r.status === 'Approved' && (
                          <button 
                            onClick={() => handleToggleTrending(r.id)} 
                            className={`p-2 rounded-lg transition-all ${r.isTrending ? 'text-purple-600 bg-purple-50 hover:bg-purple-100' : 'text-[#6b7280] hover:text-purple-600 hover:bg-purple-50'}`} 
                            title={r.isTrending ? "Remove from Trending" : "Mark as Trending"}
                          >
                            <Flame size={18} />
                          </button>
                        )}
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

export default AdminManageRecipes;
