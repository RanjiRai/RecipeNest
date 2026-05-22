import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Search, Heart, User, LogOut } from 'lucide-react';
import { logout } from '../services/authService';

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const userRole = localStorage.getItem('userRole');
  const userName = localStorage.getItem('userName') || '';
  const firstName = userName.split(' ')[0] || 'User';

  const handleLogout = (e) => {
    e.preventDefault();
    logout();
    navigate('/login');
  };

  const isActive = (path) => {
    return location.pathname === path ? 'text-[#111827] after:absolute after:bottom-[12px] after:left-1/2 after:-translate-x-1/2 after:h-[2px] after:bg-[#ea580c] after:w-[60%]' : '';
  };

  const getHomeLink = () => {
    if (userRole === 'user') return '/user-home';
    if (userRole === 'chef') return '/chef-home';
    if (userRole === 'admin') return '/admin-home';
    return '/';
  };

  return (
    <nav className="bg-white border-b border-[#e5e7eb] sticky top-0 z-[100] h-[80px]">
      <div className="max-w-7xl mx-auto px-8 flex items-center justify-between h-full">
        <div className="flex-1 flex items-center justify-start">
          <Link to={getHomeLink()} className="flex items-center">
            <img src="/Logo.png" alt="RecipeNest Logo" className="h-[50px] max-w-[220px] object-contain" />
          </Link>
        </div>
        
        <div className="flex gap-10 h-full items-center justify-center">
          <Link to={getHomeLink()} className={`text-[#6b7280] font-medium text-[1rem] flex items-center h-full relative transition-all duration-200 hover:text-[#111827] ${isActive(getHomeLink())}`}>Home</Link>
          <Link to="/chefs" className={`text-[#6b7280] font-medium text-[1rem] flex items-center h-full relative transition-all duration-200 hover:text-[#111827] ${isActive('/chefs')}`}>Chefs</Link>
          <Link to="/recipes" className={`text-[#6b7280] font-medium text-[1rem] flex items-center h-full relative transition-all duration-200 hover:text-[#111827] ${isActive('/recipes')}`}>Recipes</Link>
          <Link to="/categories" className={`text-[#6b7280] font-medium text-[1rem] flex items-center h-full relative transition-all duration-200 hover:text-[#111827] ${isActive('/categories')}`}>Categories</Link>
        </div>

        <div className="flex-1 flex items-center justify-end gap-6">
          {userRole === 'user' && (
            <>
              <Link to="/user-favorites" className="text-[#6b7280] transition-colors duration-200 hover:text-[#ea580c]">
                <Heart size={20} />
              </Link>
              <span className="font-medium text-[#111827] text-[1rem]">Hi, {firstName}</span>
              <Link to="/user-profile" className="w-[42px] h-[42px] rounded-full bg-[#fff7ed] text-[#ea580c] flex items-center justify-center">
                <User size={20} />
              </Link>
              <a href="#" onClick={handleLogout} className="text-[#DC3545] font-medium text-[1rem] flex items-center h-full relative transition-all duration-200 hover:text-[#111827]">Logout</a>
            </>
          )}

          {userRole === 'chef' && (
            <>
              <span className="font-medium text-[#111827] text-[1rem]">Hi, {firstName}</span>
              <Link to="/chef-edit-profile" className="w-[42px] h-[42px] rounded-full bg-[#fff7ed] text-[#ea580c] flex items-center justify-center">
                <User size={20} />
              </Link>
              <Link to="/chef-dashboard" className="inline-flex items-center justify-center gap-2 bg-[#ea580c] text-white px-5 py-2.5 rounded-xl text-[0.95rem] font-bold transition-all hover:bg-[#c2410c] hover:-translate-y-[2px] shadow-sm hover:shadow-[#ea580c]/20">Chef Portal</Link>
              <a href="#" onClick={handleLogout} className="text-[#DC3545] font-medium text-[1rem] flex items-center h-full relative transition-all duration-200 hover:text-[#111827]">Logout</a>
            </>
          )}

          {userRole === 'admin' && (
            <>
              <span className="font-medium text-[#111827] text-[1rem]">Hi, {firstName}</span>
              <Link to="/admin-profile" className="w-[42px] h-[42px] rounded-full bg-[#fff7ed] text-[#ea580c] flex items-center justify-center">
                <User size={20} />
              </Link>
              <Link to="/admin-dashboard" className="inline-flex items-center justify-center gap-2 bg-[#ea580c] text-white px-5 py-2.5 rounded-xl text-[0.95rem] font-bold transition-all hover:bg-[#c2410c] hover:-translate-y-[2px] shadow-sm hover:shadow-[#ea580c]/20">Admin Portal</Link>
              <a href="#" onClick={handleLogout} className="text-[#DC3545] font-medium text-[1rem] flex items-center h-full relative transition-all duration-200 hover:text-[#111827]">Logout</a>
            </>
          )}

          {!userRole && (
            <div className="flex items-center gap-6">
              <Link to="/login" className="text-[#111827] font-medium text-[1rem] transition-all duration-200 hover:text-[#ea580c]">Login</Link>
              <Link to="/register" className="bg-[#ea580c] text-white px-8 py-3 rounded-xl font-bold text-[1rem] transition-all hover:bg-[#c2410c] hover:-translate-y-[2px] shadow-md hover:shadow-[#ea580c]/20 flex items-center justify-center">Register</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
