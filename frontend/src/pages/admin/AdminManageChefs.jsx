import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, Trash2 } from 'lucide-react';
import AdminSidebar from '../../components/AdminSidebar';
import { getChefs } from '../../services/chefService';
import { deleteUser } from '../../services/userService';

const AdminManageChefs = () => {
  const [chefs, setChefs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchChefs = () => {
    setLoading(true);
    getChefs()
      .then(data => setChefs(data || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchChefs();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Delete chef?')) {
      try { await deleteUser(id); fetchChefs(); } catch(e) { alert('Failed to delete'); }
    }
  };

  const filteredChefs = chefs.filter(chef => {
    if (!searchTerm) return true;
    const term = searchTerm.toLowerCase();
    return (
      (chef.fullName && chef.fullName.toLowerCase().includes(term)) ||
      (chef.email && chef.email.toLowerCase().includes(term)) ||
      (chef.bio && chef.bio.toLowerCase().includes(term))
    );
  });

  return (
  <div className="flex min-h-screen bg-[#f5f5f5]">
    <AdminSidebar />
    <main className="flex-1 p-10 bg-[#f9fafb] min-w-0">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-[#111827]">Manage Chefs</h1>
        <Link to="/admin-add-chef" className="inline-flex items-center justify-center gap-2 bg-[#ea580c] text-white px-6 py-3 rounded-xl text-sm font-bold shadow-md hover:bg-[#c2410c] hover:-translate-y-1 transition-all no-underline">
          + Add Chef
        </Link>
      </div>

      <div className="bg-white rounded-[10px] p-6 border border-[#e5e7eb] shadow-[0_1px_3px_0_rgba(0,0,0,0.05)]">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
          <h3>Registered Chefs</h3>
          <div className="flex items-center gap-[0.4rem] bg-white border border-[#e5e7eb] p-[0.375rem_0.75rem] rounded-lg">
            <Search size={13} style={{ color: '#9ca3af' }} />
            <input 
              type="text" 
              placeholder="Search chefs..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="group hover:bg-[#fafafa] transition-colors">
                <th className="p-[0.625rem_1rem] border-b border-[#e5e7eb] text-[#6b7280] font-medium text-[0.8125rem] bg-transparent">Chef</th>
                <th className="p-[0.625rem_1rem] border-b border-[#e5e7eb] text-[#6b7280] font-medium text-[0.8125rem] bg-transparent">Email</th>
                <th className="p-[0.625rem_1rem] border-b border-[#e5e7eb] text-[#6b7280] font-medium text-[0.8125rem] bg-transparent">Status</th>
                <th style={{ textAlign: 'right' }} className="p-[0.625rem_1rem] border-b border-[#e5e7eb] text-[#6b7280] font-medium text-[0.8125rem] bg-transparent">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr className="group hover:bg-[#fafafa] transition-colors"><td colSpan="4" className="text-center p-[0.75rem_1rem] border-b border-[#f3f4f6] text-[#374151] text-[0.875rem] align-middle group-last:border-0">Loading...</td></tr>
              ) : filteredChefs.length === 0 ? (
                <tr className="group hover:bg-[#fafafa] transition-colors"><td colSpan="4" className="text-center" style={{ color: '#9ca3af' }}>No chefs found.</td></tr>
              ) : filteredChefs.map((c) => (
                <tr key={c.id} className="group hover:bg-[#fafafa] transition-colors">
                  <td className="p-[0.75rem_1rem] border-b border-[#f3f4f6] text-[#374151] text-[0.875rem] align-middle group-last:border-0">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
                      <img src={c.profileImageUrl || 'https://i.pravatar.cc/36?img=12'} alt={c.fullName} style={{ width: 32, height: 32, borderRadius: '50%', objectFit: 'cover' }} />
                      <span style={{ fontWeight: 500 }}>{c.fullName}</span>
                    </div>
                  </td>
                  <td className="p-[0.75rem_1rem] border-b border-[#f3f4f6] text-[#374151] text-[0.875rem] align-middle group-last:border-0">{c.email}</td>
                  <td className="p-[0.75rem_1rem] border-b border-[#f3f4f6] text-[#374151] text-[0.875rem] align-middle group-last:border-0"><span className="inline-block p-[0.2rem_0.65rem] rounded-full text-[0.75rem] font-medium bg-[#dcfce7] text-[#166534]">Verified</span></td>
                  <td className="p-[0.75rem_1rem] border-b border-[#f3f4f6] text-[#374151] text-[0.875rem] align-middle group-last:border-0">
                    <div style={{ display: 'flex', gap: '0.375rem', justifyContent: 'flex-end' }}>
                      <button onClick={() => handleDelete(c.id)} className="bg-transparent border-none cursor-pointer p-[0.3rem] rounded flex items-center justify-center transition-colors text-[#ef4444] hover:bg-[#fef2f2]" title="Delete"><Trash2 size={14} /></button>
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

export default AdminManageChefs;
