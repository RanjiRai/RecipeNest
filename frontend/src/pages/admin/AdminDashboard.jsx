import { useState, useEffect } from 'react';
import AdminSidebar from '../../components/AdminSidebar';
import { Users, ChefHat, BookOpen, AlertCircle, Star } from 'lucide-react';
import { getDashboardStats } from '../../services/adminService';
const getStats = (data) => [
  { label: 'Total Users',       value: data?.totalUsers?.toString() || '0',       trend: '+12% from last month', icon: Users },
  { label: 'Total Chefs',       value: data?.totalChefs?.toString() || '0',       trend: '+2 new applications',  icon: ChefHat },
  { label: 'Total Recipes',     value: data?.totalRecipes?.toString() || '0',     trend: '+8 this week',         icon: BookOpen },
  { label: 'Pending Approvals', value: data?.pendingApprovals?.toString() || '0', trend: 'Requires attention',   icon: AlertCircle },
  { label: 'Avg Rating',        value: data?.averageRating?.toString() || '0',    trend: 'Community feedback',   icon: Star },
];

const activity = [
  { text: 'New user registration:', name: 'John Doe',     time: '2 mins ago' },
  { text: 'Recipe updated:',        name: 'Spicy Noodles',time: '15 mins ago' },
  { text: 'New chef application:',  name: 'Sarah Smith',  time: '1 hour ago' },
];

const AdminDashboard = () => {
  const [statsData, setStatsData] = useState(null);
  
  useEffect(() => {
    getDashboardStats().then(setStatsData).catch(console.error);
  }, []);

  return (
  <div className="flex min-h-screen bg-[#f5f5f5]">
    <AdminSidebar />
    <main className="flex-1 p-10 bg-[#f9fafb] min-w-0">
      <h1 className="text-3xl font-bold tracking-tight text-[#111827] mb-8">Admin Dashboard</h1>

      {/* 5 Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mb-10">
        {getStats(statsData).map(s => {
          const Icon = s.icon;
          return (
            <div className="bg-white border border-[#e5e7eb] rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-300" key={s.label}>
              <div className="flex justify-between items-start mb-4">
                <span className="text-xs text-[#6b7280] font-bold uppercase tracking-wider">{s.label}</span>
                <span className="text-[#9ca3af]"><Icon size={20} /></span>
              </div>
              <div className="text-3xl font-extrabold text-[#111827] mb-2">{s.value}</div>
              <div className="text-xs text-[#6b7280] font-medium">{s.trend}</div>
            </div>
          );
        })}
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Activity */}
        <div className="bg-white rounded-2xl p-8 border border-[#e5e7eb] shadow-sm">
          <h3 className="text-lg font-bold text-[#111827] mb-6">Recent Activity</h3>
          <div className="space-y-4">
            {activity.map((a, i) => (
              <div key={i} className={`flex justify-between items-center py-4 ${i < activity.length - 1 ? 'border-b border-[#f3f4f6]' : ''}`}>
                <span className="text-sm text-[#374151]">
                  {a.text} <strong className="text-[#111827]">{a.name}</strong>
                </span>
                <span className="text-xs text-[#9ca3af] font-medium">
                  {a.time}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* System Status */}
        <div className="bg-white rounded-2xl p-8 border border-[#e5e7eb] shadow-sm">
          <h3 className="text-lg font-bold text-[#111827] mb-6">System Status</h3>
          <div className="space-y-4">
            {[
              { label: 'Server Uptime',  value: '99.9%',   color: 'text-[#ea580c]' },
              { label: 'Database Load',  value: 'Healthy',  color: 'text-[#22c55e]' },
              { label: 'Storage Usage',  value: '45%',      color: 'text-[#374151]' },
            ].map((row, i) => (
              <div key={row.label} className={`flex justify-between items-center py-4 ${i < 2 ? 'border-b border-[#f3f4f6]' : ''}`}>
                <span className="text-sm text-[#374151]">{row.label}</span>
                <span className={`text-sm font-bold ${row.color}`}>{row.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  </div>
  );
};

export default AdminDashboard;
