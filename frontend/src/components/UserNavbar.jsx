import { Link, useLocation } from 'react-router-dom';
import { LogOut, Heart, User, Search } from 'lucide-react';
import logo from '../assets/logo.png';

import { useNavigate } from 'react-router-dom';

const UserNavbar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = (e) => {
    e.preventDefault();
    localStorage.removeItem('userRole');
    navigate('/login');
  };

  const isActive = (path) => {
    return location.pathname === path ? 'text-[#111827] after:absolute after:bottom-[12px] after:left-1/2 after:-translate-x-1/2 after:h-[2px] after:bg-[#ea580c] after:w-[60%]' : '';
  };

  return (
    <nav className="bg-white border-b border-[#e5e7eb] sticky top-0 z-[100]">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-[72px]">
        <div className="flex-1 flex items-center justify-start">
          <Link to="/user-home" className="flex items-center">
            <img src={logo} alt="RecipeNest Logo" className="h-[42px] max-w-[220px] object-contain" />
          </Link>
        </div>
        
        <div className="flex gap-8 h-full items-center justify-center">
          <Link to="/user-home" className={`text-[#6b7280] font-medium text-[0.95rem] flex items-center h-full relative transition-all duration-200 hover:text-[#111827] ${isActive('/user-home')}`}>Home</Link>
          <Link to="/chefs" className={`text-[#6b7280] font-medium text-[0.95rem] flex items-center h-full relative transition-all duration-200 hover:text-[#111827] ${isActive('/chefs')}`}>Chefs</Link>
          <Link to="/recipes" className={`text-[#6b7280] font-medium text-[0.95rem] flex items-center h-full relative transition-all duration-200 hover:text-[#111827] ${isActive('/recipes')}`}>Recipes</Link>
          <Link to="/categories" className={`text-[#6b7280] font-medium text-[0.95rem] flex items-center h-full relative transition-all duration-200 hover:text-[#111827] ${isActive('/categories')}`}>Categories</Link>
        </div>

        <div className="flex-1 flex items-center justify-end gap-6">
          <Link to="/user-favorites" className="text-[#6b7280] transition-colors duration-200 hover:text-[#ea580c]">
             <Heart size={20} />
          </Link>
          <div className="w-[38px] h-[38px] rounded-full bg-[#FEEAD1] text-[#ea580c] flex items-center justify-center">
            <User size={20} />
          </div>
          <a href="#" onClick={handleLogout} className="text-[#DC3545] font-medium text-[0.95rem] flex items-center h-full relative transition-all duration-200 hover:text-[#111827]">Logout</a>
        </div>
      </div>
    </nav>
  );
};

export default UserNavbar;
