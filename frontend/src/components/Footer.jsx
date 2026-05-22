import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-[#1a1a1a] text-[#9ca3af] pt-24 pb-12 mt-0">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1">
            <h3 className="text-[1.75rem] font-black text-white mb-6 tracking-tight">RecipeNest</h3>
            <p className="text-[1rem] leading-relaxed text-[#9ca3af]">
              Your gateway to a world of culinary excellence. Discover, share,
              and savor recipes from top chefs and passionate foodies.
            </p>
          </div>
          
          <div className="flex flex-col gap-4 lg:justify-self-center">
            <h4 className="text-[1.1rem] font-bold text-white mb-6">Explore</h4>
            <Link to="/recipes" className="text-[#9ca3af] hover:text-white transition-colors">Recipes</Link>
            <Link to="/chefs" className="text-[#9ca3af] hover:text-white transition-colors">Chefs</Link>
            <Link to="/categories" className="text-[#9ca3af] hover:text-white transition-colors">Categories</Link>
          </div>
          
          <div className="flex flex-col gap-4 lg:justify-self-center">
            <h4 className="text-[1.1rem] font-bold text-white mb-6">Community</h4>
            <Link to="/login" className="text-[#9ca3af] hover:text-white transition-colors">Login</Link>
            <Link to="/register" className="text-[#9ca3af] hover:text-white transition-colors">Register</Link>
            <Link to="/chefs" className="text-[#9ca3af] hover:text-white transition-colors">Become a Chef</Link>
          </div>

          <div className="flex flex-col gap-4 lg:justify-self-end">
            <h4 className="text-[1.1rem] font-bold text-white mb-6">Contact</h4>
            <Link to="/contact" className="text-[#9ca3af] hover:text-white transition-colors">Support</Link>
            <Link to="/about" className="text-[#9ca3af] hover:text-white transition-colors">About Us</Link>
            <Link to="/privacy" className="text-[#9ca3af] hover:text-white transition-colors">Privacy</Link>
          </div>
        </div>
        
        <div className="border-t border-[#333333] pt-8 text-center text-[0.9rem] text-[#6b7280]">
          <p>&copy; 2026 RecipeNest. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
