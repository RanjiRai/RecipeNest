import { useState, useEffect } from 'react';
import { Search, Eye, Trash2, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import AdminSidebar from '../../components/AdminSidebar';
import { getAllReviews, deleteReview } from '../../services/reviewService';

const AdminManageReviews = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchReviews = () => {
    setLoading(true);
    getAllReviews()
      .then(data => setReviews(data || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Delete review?')) {
      try { await deleteReview(id); fetchReviews(); } catch(e) { alert('Failed to delete'); }
    }
  };

  const avgRating = reviews.length ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1) : '0';
  const fiveStar = reviews.filter(r => r.rating === 5).length;
  const lowRating = reviews.filter(r => r.rating <= 2).length;

const StarRating = ({ count }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: '0.1rem' }}>
    {[1,2,3,4,5].map(n => (
      <Star key={n} size={13} fill={n <= count ? '#f97316' : 'none'} color={n <= count ? '#f97316' : '#d1d5db'} />
    ))}
    <span style={{ marginLeft: '0.3rem', fontSize: '0.8rem', color: '#374151' }}>{count}</span>
  </div>
);

  return (
  <div className="flex min-h-screen bg-[#f5f5f5]">
    <AdminSidebar />
    <main className="flex-1 p-10 bg-[#f9fafb] min-w-0">
      <h1 className="text-3xl font-bold tracking-tight text-[#111827] mb-8">Manage Reviews</h1>

      {/* 4 Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl p-6 border border-[#e5e7eb] shadow-sm">
          <div className="text-sm font-medium text-[#6b7280] mb-2">Total Reviews</div>
          <div className="text-2xl font-bold text-[#111827]">{reviews.length}</div>
          <div className="text-xs text-[#9ca3af] mt-1">Across all recipes</div>
        </div>
        <div className="bg-white rounded-xl p-6 border border-[#e5e7eb] shadow-sm">
          <div className="text-sm font-medium text-[#6b7280] mb-2">Average Rating</div>
          <div className="text-2xl font-bold text-[#111827]">{avgRating}</div>
          <div className="text-xs text-[#f97316] mt-1">Out of 5 stars</div>
        </div>
        <div className="bg-white rounded-xl p-6 border border-[#e5e7eb] shadow-sm">
          <div className="text-sm font-medium text-[#6b7280] mb-2">5-Star Reviews</div>
          <div className="text-2xl font-bold text-[#111827]">{fiveStar}</div>
          <div className="text-xs text-[#22c55e] mt-1">{reviews.length ? Math.round(fiveStar/reviews.length*100) : 0}% of total</div>
        </div>
        <div className="bg-white rounded-xl p-6 border border-[#e5e7eb] shadow-sm">
          <div className="text-sm font-medium text-[#6b7280] mb-2">Low Ratings</div>
          <div className="text-2xl font-bold text-[#111827]">{lowRating}</div>
          <div className="text-xs text-[#ef4444] mt-1">2 stars or below</div>
        </div>
      </div>

      {/* Reviews Table Card */}
      <div className="bg-white rounded-2xl p-8 border border-[#e5e7eb] shadow-sm">
        <div className="flex justify-between items-center mb-8">
          <h3 className="text-lg font-bold text-[#111827]">All Reviews</h3>
          <div className="flex items-center gap-2 bg-[#f9fafb] border border-[#e5e7eb] px-4 py-2 rounded-xl">
            <Search size={16} className="text-[#9ca3af]" />
            <input type="text" placeholder="Search reviews..." className="bg-transparent border-none outline-none text-sm text-[#374151] w-48 placeholder:text-[#9ca3af]" />
          </div>
        </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead className="bg-[#f9fafb]">
                <tr>
                  <th className="px-6 py-4 text-xs font-bold text-[#6b7280] uppercase tracking-wider">Recipe</th>
                  <th className="px-6 py-4 text-xs font-bold text-[#6b7280] uppercase tracking-wider">Reviewer</th>
                  <th className="px-6 py-4 text-xs font-bold text-[#6b7280] uppercase tracking-wider">Rating</th>
                  <th className="px-6 py-4 text-xs font-bold text-[#6b7280] uppercase tracking-wider">Comment</th>
                  <th className="px-6 py-4 text-xs font-bold text-[#6b7280] uppercase tracking-wider">Date</th>
                  <th className="px-6 py-4 text-right text-xs font-bold text-[#6b7280] uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f3f4f6]">
                {loading ? <tr className="hover:bg-[#fafafa] transition-colors"><td colSpan="6" className="text-center px-6 py-4 text-sm text-[#374151]">Loading...</td></tr> : reviews.map((r) => (
                  <tr key={r.id} className="hover:bg-[#fafafa] transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <img src={'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=36&h=36&fit=crop'} alt={r.recipeTitle} className="w-8 h-8 rounded-lg object-cover flex-shrink-0" />
                        <span className="text-sm font-bold text-[#111827]">{r.recipeTitle}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-[#111827] font-medium">{r.userName}</td>
                    <td className="px-6 py-4 whitespace-nowrap"><StarRating count={r.rating} /></td>
                    <td className="px-6 py-4 max-w-[200px] truncate text-sm text-[#6b7280]">{r.comment}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-[#9ca3af] font-medium">{new Date(r.createdAt).toLocaleDateString()}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex items-center gap-2 justify-end">
                        <Link to={`/recipes/${r.recipeId}`} className="p-2 text-[#6b7280] hover:text-[#ea580c] hover:bg-[#fff7ed] rounded-lg transition-all" title="View"><Eye size={18} /></Link>
                        <button onClick={() => handleDelete(r.id)} className="p-2 text-[#6b7280] hover:text-red-600 hover:bg-red-50 rounded-lg transition-all" title="Delete"><Trash2 size={18} /></button>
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

export default AdminManageReviews;
