import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Home, LayoutDashboard, Users, ChefHat, BookOpen, Star, Tag, LogOut, User } from 'lucide-react';
import { logout } from '../services/authService';

const navItems = [
  { label: 'Home',      icon: Home,           to: '/admin-home' },
  { label: 'Dashboard', icon: LayoutDashboard, to: '/admin-dashboard' },
  { label: 'Users',     icon: Users,          to: '/admin-users' },
  { label: 'Chefs',     icon: ChefHat,        to: '/admin-chefs' },
  { label: 'Recipes',   icon: BookOpen,       to: '/admin-recipes' },
  { label: 'Reviews',   icon: Star,           to: '/admin-reviews' },
  { label: 'Categories',icon: Tag,            to: '/admin-categories' },
  { label: 'Profile',   icon: User,           to: '/admin-profile' },
];

const AdminSidebar = () => {
  const location = useLocation();
  const navigate  = useNavigate();

  const isActive = (to) => {
    if (to === '/admin-users'      && location.pathname === '/admin-add-user')  return true;
    if (to === '/admin-chefs'      && location.pathname === '/admin-add-chef')  return true;
    if (to === '/admin-recipes'    && location.pathname === '/admin-add-recipe') return true;
    return location.pathname === to;
  };

  const handleLogout = (e) => {
    e.preventDefault();
    logout();
    navigate('/login');
  };

  return (
    <aside className="w-[240px] min-w-[240px] bg-white border-r border-[#e5e7eb] flex flex-col py-8 px-4 sticky top-0 h-screen overflow-y-auto">
      <div className="text-[1.1rem] font-extrabold text-[#111827] px-3 mb-8 tracking-tight">Admin Portal</div>

      <nav className="flex flex-col gap-[0.15rem] flex-1">
        {navItems.map(({ label, icon: Icon, to }) => (
          <Link key={to} to={to} className={`flex items-center gap-3 py-3 px-4 rounded-xl text-sm font-bold transition-all duration-200 ${isActive(to) ? 'bg-[#fff7ed] text-[#ea580c] shadow-sm shadow-[#ea580c]/5' : 'text-[#6b7280] hover:bg-[#f9fafb] hover:text-[#111827]'}`}>
            <Icon size={18} />
            {label}
          </Link>
        ))}
      </nav>

      <div className="mt-auto pt-4 border-t border-[#f3f4f6]">
        <a href="#" onClick={handleLogout} className="flex items-center gap-[0.6rem] py-[0.55rem] px-[0.75rem] rounded-lg text-[0.875rem] font-medium transition-all duration-[0.15s] text-[#ef4444] hover:bg-[#fef2f2] hover:text-[#ef4444]">
          <LogOut size={17} /> Logout
        </a>
      </div>
    </aside>
  );
};

export default AdminSidebar;
