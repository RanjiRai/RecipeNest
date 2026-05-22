import { useState, useEffect } from 'react';
import { Search, Pencil, Trash2, PlusCircle, Check, X } from 'lucide-react';
import AdminSidebar from '../../components/AdminSidebar';
import { getCategories, createCategory, updateCategory, deleteCategory } from '../../services/categoryService';

const AdminManageCategories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editingName, setEditingName] = useState('');

  const fetchCategories = () => {
    setLoading(true);
    getCategories()
      .then(data => setCategories(data || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleAddCategory = async () => {
    if (!newCategoryName.trim()) return;
    try {
      await createCategory({ name: newCategoryName.trim() });
      setNewCategoryName('');
      fetchCategories();
    } catch (e) {
      alert('Failed to add category');
    }
  };

  const handleStartEdit = (cat) => {
    setEditingId(cat.id);
    setEditingName(cat.name);
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditingName('');
  };

  const handleSaveEdit = async (id) => {
    if (!editingName.trim()) return;
    try {
      await updateCategory(id, { name: editingName.trim() });
      setEditingId(null);
      setEditingName('');
      fetchCategories();
    } catch (e) {
      alert('Failed to update category');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete category?')) {
      try {
        await deleteCategory(id);
        fetchCategories();
      } catch (e) {
        alert('Failed to delete category. It may have recipes assigned to it.');
      }
    }
  };

  return (
    <div className="flex min-h-screen bg-[#f5f5f5]">
      <AdminSidebar />
    <main className="flex-1 p-10 bg-[#f9fafb] min-w-0">
      <h1 className="text-3xl font-bold tracking-tight text-[#111827] mb-8">Manage Categories</h1>

      <div className="grid grid-cols-1 xl:grid-cols-[300px_1fr] gap-8 items-start">

        {/* Left: Add New Category */}
        <div className="bg-white rounded-2xl p-8 border border-[#e5e7eb] shadow-sm">
          <h3 className="text-lg font-bold text-[#111827] mb-6">Add New Category</h3>
          <div className="mb-6">
            <label className="block text-sm font-bold text-[#374151] mb-2">Category Name</label>
            <input
              type="text"
              value={newCategoryName}
              onChange={(e) => setNewCategoryName(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAddCategory()}
              className="w-full p-3 border border-[#d1d5db] rounded-xl text-sm text-[#111827] bg-white transition-all focus:border-[#ea580c] outline-none"
              placeholder="e.g. Vegan"
            />
          </div>
          <button onClick={handleAddCategory} className="w-full inline-flex items-center justify-center gap-2 bg-[#ea580c] text-white p-4 rounded-xl text-sm font-bold shadow-md hover:bg-[#c2410c] hover:-translate-y-1 transition-all">
            <PlusCircle size={18} /> Add Category
          </button>
        </div>

        {/* Right: All Categories */}
        <div className="bg-white rounded-2xl p-8 border border-[#e5e7eb] shadow-sm">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-lg font-bold text-[#111827]">All Categories</h3>
            <div className="flex items-center gap-2 bg-[#f9fafb] border border-[#e5e7eb] px-4 py-2 rounded-xl">
              <Search size={16} className="text-[#9ca3af]" />
              <input type="text" placeholder="Search categories..." className="bg-transparent border-none outline-none text-sm text-[#374151] w-48 placeholder:text-[#9ca3af]" />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead className="bg-[#f9fafb]">
                <tr>
                  <th className="px-6 py-4 text-xs font-bold text-[#6b7280] uppercase tracking-wider">Name</th>
                  <th className="px-6 py-4 text-xs font-bold text-[#6b7280] uppercase tracking-wider">Slug</th>
                  <th className="px-6 py-4 text-xs font-bold text-[#6b7280] uppercase tracking-wider">Recipes</th>
                  <th className="px-6 py-4 text-right text-xs font-bold text-[#6b7280] uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f3f4f6]">
                  {loading ? (
                    <tr className="group hover:bg-[#fafafa] transition-colors"><td colSpan="4" className="text-center p-[0.75rem_1rem] border-b border-[#f3f4f6] text-[#374151] text-[0.875rem] align-middle group-last:border-0">Loading...</td></tr>
                  ) : categories.length === 0 ? (
                    <tr className="group hover:bg-[#fafafa] transition-colors"><td colSpan="4" className="text-center" style={{ color: '#9ca3af' }}>No categories yet.</td></tr>
                  ) : categories.map((c) => (
                  <tr key={c.id} className="hover:bg-[#fafafa] transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-[#111827]">
                      {editingId === c.id ? (
                        <input
                          type="text"
                          value={editingName}
                          onChange={(e) => setEditingName(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') handleSaveEdit(c.id);
                            if (e.key === 'Escape') handleCancelEdit();
                          }}
                          className="w-full p-2 border border-[#ea580c] rounded-lg text-sm text-[#111827] outline-none shadow-[0_0_0_3px_rgba(234,88,12,0.1)]"
                          autoFocus
                        />
                      ) : c.name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-[#9ca3af] font-medium">{editingId === c.id ? editingName.toLowerCase().replace(/ /g, '-') : c.slug}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-3 py-1 bg-orange-100 text-[#ea580c] rounded-full text-xs font-bold border border-orange-200">
                        {c.recipeCount || 0}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
                      <div className="flex items-center gap-2 justify-end">
                        {editingId === c.id ? (
                          <>
                            <button onClick={() => handleSaveEdit(c.id)} className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-all" title="Save"><Check size={18} /></button>
                            <button onClick={handleCancelEdit} className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-all" title="Cancel"><X size={18} /></button>
                          </>
                        ) : (
                          <>
                            <button onClick={() => handleStartEdit(c)} className="p-2 text-[#6b7280] hover:text-[#ea580c] hover:bg-[#fff7ed] rounded-lg transition-all" title="Edit"><Pencil size={18} /></button>
                            <button onClick={() => handleDelete(c.id)} className="p-2 text-[#6b7280] hover:text-red-600 hover:bg-red-50 rounded-lg transition-all" title="Delete"><Trash2 size={18} /></button>
                          </>
                        )}
                      </div>
                    </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default AdminManageCategories;
