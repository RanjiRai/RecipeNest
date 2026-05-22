import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, Trash2 } from 'lucide-react';
import AdminSidebar from '../../components/AdminSidebar';
import { getUsers, deleteUser } from '../../services/userService';

const AdminManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = () => {
    setLoading(true);
    getUsers()
      .then(data => setUsers((data || []).filter(u => u.role === 'User')))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Delete user?')) {
      try { await deleteUser(id); fetchUsers(); } catch(e) { alert('Failed to delete'); }
    }
  };

  return (
  <div className="flex min-h-screen bg-[#f5f5f5]">
    <AdminSidebar />
    <main className="flex-1 p-10 bg-[#f9fafb] min-w-0">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-[#111827]">Manage Users</h1>
        <Link to="/admin-add-user" className="inline-flex items-center justify-center gap-2 bg-[#ea580c] text-white px-6 py-3 rounded-xl text-sm font-bold shadow-md hover:bg-[#c2410c] hover:-translate-y-1 transition-all no-underline">
          + Add User
        </Link>
      </div>

      <div className="bg-white rounded-2xl p-8 border border-[#e5e7eb] shadow-sm">
        <div className="flex justify-between items-center mb-8">
          <h3 className="text-lg font-bold text-[#111827]">All Users</h3>
          <div className="flex items-center gap-2 bg-[#f9fafb] border border-[#e5e7eb] px-4 py-2 rounded-xl">
            <Search size={16} className="text-[#9ca3af]" />
            <input type="text" placeholder="Search users..." className="bg-transparent border-none outline-none text-sm text-[#374151] w-48 placeholder:text-[#9ca3af]" />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="group hover:bg-[#fafafa] transition-colors">
                <th className="p-[0.625rem_1rem] border-b border-[#e5e7eb] text-[#6b7280] font-medium text-[0.8125rem] bg-transparent">User</th>
                <th className="p-[0.625rem_1rem] border-b border-[#e5e7eb] text-[#6b7280] font-medium text-[0.8125rem] bg-transparent">Email</th>
                <th className="p-[0.625rem_1rem] border-b border-[#e5e7eb] text-[#6b7280] font-medium text-[0.8125rem] bg-transparent">Status</th>
                <th style={{ textAlign: 'right' }} className="p-[0.625rem_1rem] border-b border-[#e5e7eb] text-[#6b7280] font-medium text-[0.8125rem] bg-transparent">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr className="group hover:bg-[#fafafa] transition-colors"><td colSpan="4" className="text-center p-[0.75rem_1rem] border-b border-[#f3f4f6] text-[#374151] text-[0.875rem] align-middle group-last:border-0">Loading...</td></tr>
              ) : users.length === 0 ? (
                <tr className="group hover:bg-[#fafafa] transition-colors"><td colSpan="4" className="text-center" style={{ color: '#9ca3af' }}>No users found.</td></tr>
              ) : users.map((u) => (
                  <tr key={u.id} className="hover:bg-[#fafafa] transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <img src={u.profileImageUrl || 'https://i.pravatar.cc/36?img=8'} alt={u.fullName} className="w-8 h-8 rounded-full object-cover" />
                        <span className="text-sm font-bold text-[#111827]">{u.fullName}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-[#6b7280] font-medium">{u.email}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-green-100 text-green-700">
                        Active
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
                      <div className="flex items-center gap-2 justify-end">
                        <button onClick={() => handleDelete(u.id)} className="p-2 text-[#6b7280] hover:text-red-600 hover:bg-red-50 rounded-lg transition-all" title="Delete"><Trash2 size={18} /></button>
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

export default AdminManageUsers;
