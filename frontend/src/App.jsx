import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Home from './pages/public/Home';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import ForgotPassword from './pages/auth/ForgotPassword';
import ChefList from './pages/public/ChefList';
import ChefProfile from './pages/public/ChefProfile';
import RecipePortfolio from './pages/public/RecipePortfolio';
import RecipeDetail from './pages/public/RecipeDetail';
import Categories from './pages/public/Categories';
import UserHome from './pages/user/UserHome';
import UserFavorites from './pages/user/UserFavorites';
import UserProfile from './pages/user/UserProfile';
import ChefHome from './pages/chef/ChefHome';
import ChefDashboard from './pages/chef/ChefDashboard';
import ChefMyRecipes from './pages/chef/ChefMyRecipes';
import ChefEditProfile from './pages/chef/ChefEditProfile';
import AddRecipe from './pages/chef/AddRecipe';
import ChefEditRecipe from './pages/chef/ChefEditRecipe';
import AdminHome from './pages/admin/AdminHome';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminManageUsers from './pages/admin/AdminManageUsers';
import AdminManageChefs from './pages/admin/AdminManageChefs';
import AdminManageRecipes from './pages/admin/AdminManageRecipes';
import AdminManageReviews from './pages/admin/AdminManageReviews';
import AdminManageCategories from './pages/admin/AdminManageCategories';
import AdminAddUser from './pages/admin/AdminAddUser';
import AdminAddChef from './pages/admin/AdminAddChef';
import AdminAddRecipe from './pages/admin/AdminAddRecipe';
import AdminProfile from './pages/admin/AdminProfile';

/* Routes that use sidebar layouts — no public navbar/footer */
import { useEffect } from 'react';

const DASHBOARD_PREFIXES = ['/admin-', '/chef-', '/add-recipe'];
const LOGGED_IN_HOME_PAGES = ['/user-home', '/chef-home', '/admin-home'];

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return null;
};

const AppContent = () => {
  const location = useLocation();
  const path = location.pathname;
  const userRole = localStorage.getItem('userRole');

  // isDashboard is true if it's a dashboard page BUT NOT a logged-in home page
  const isDashboard = DASHBOARD_PREFIXES.some(p => path.startsWith(p)) && !LOGGED_IN_HOME_PAGES.includes(path);

  return (
    <>
      <ScrollToTop />
      {!isDashboard && <Navbar />}

      <Routes>
        {/* Public */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/chefs" element={<ChefList />} />
        <Route path="/chefs/:id" element={<ChefProfile />} />
        <Route path="/recipes" element={<RecipePortfolio />} />
        <Route path="/recipes/:id" element={<RecipeDetail />} />
        <Route path="/categories" element={<Categories />} />

        {/* User */}
        <Route path="/user-home" element={<UserHome />} />
        <Route path="/user-favorites" element={<UserFavorites />} />
        <Route path="/user-profile" element={<UserProfile />} />

        {/* Chef */}
        <Route path="/chef-home" element={<ChefHome />} />
        <Route path="/chef-dashboard" element={<ChefDashboard />} />
        <Route path="/chef-my-recipes" element={<ChefMyRecipes />} />
        <Route path="/chef-edit-profile" element={<ChefEditProfile />} />
        <Route path="/add-recipe" element={<AddRecipe />} />
        <Route path="/chef-edit-recipe/:id" element={<ChefEditRecipe />} />

        {/* Admin */}
        <Route path="/admin-home" element={<AdminHome />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/admin-users" element={<AdminManageUsers />} />
        <Route path="/admin-chefs" element={<AdminManageChefs />} />
        <Route path="/admin-recipes" element={<AdminManageRecipes />} />
        <Route path="/admin-reviews" element={<AdminManageReviews />} />
        <Route path="/admin-categories" element={<AdminManageCategories />} />
        <Route path="/admin-add-user" element={<AdminAddUser />} />
        <Route path="/admin-add-chef" element={<AdminAddChef />} />
        <Route path="/admin-add-recipe" element={<AdminAddRecipe />} />
        <Route path="/admin-profile" element={<AdminProfile />} />
      </Routes>

      {!isDashboard && <Footer />}
    </>
  );
};

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
