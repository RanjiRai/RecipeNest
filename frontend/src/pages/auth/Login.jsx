import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { login } from '../../services/authService';
import { User, ChefHat, ShieldCheck, Eye, EyeOff } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('user');
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const data = await login(email, password, activeTab);
      
      const role = data.role.toLowerCase();
      if (role === 'chef') {
        navigate('/chef-home');
      } else if (role === 'admin') {
        navigate('/admin-home');
      } else {
        navigate('/user-home');
      }
    } catch (err) {
      setError(err.message || 'Failed to login');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center py-16 px-6 min-h-[calc(100vh-80px)]">
      <div className="w-full flex flex-col items-center justify-center text-center mb-10 mt-2">
        <div className="flex justify-center items-center w-full max-w-md mb-8">
          <img src="/Logo.png" alt="RecipeNest Logo" className="h-[60px] w-auto object-contain block mx-auto" />
        </div>
        <h1 className="text-[2rem] font-bold text-[#111827] mb-2">Sign in to your account</h1>
        <p className="text-[#6b7280]">
          Or <Link to="/register" className="text-[#ea580c]">create a new account</Link>
        </p>
      </div>

      <div className="w-full max-w-[500px] bg-white rounded-2xl shadow-lg border border-[#e5e7eb] overflow-hidden">
        <div className="flex border-b border-[#e5e7eb] bg-[#f9fafb]">
          <button 
            className={`flex-1 py-6 px-4 font-bold border-b-[3px] transition-all duration-200 flex items-center justify-center gap-2 text-[1rem] ${activeTab === 'user' ? 'bg-white text-[#ea580c] border-[#ea580c]' : 'text-[#6b7280] border-transparent hover:bg-[#f3f4f6]'}`}
            onClick={() => setActiveTab('user')}
          >
            <User size={20} />
            <span>User Login</span>
          </button>
          <button 
            className={`flex-1 py-6 px-4 font-bold border-b-[3px] transition-all duration-200 flex items-center justify-center gap-2 text-[1rem] ${activeTab === 'chef' ? 'bg-white text-[#ea580c] border-[#ea580c]' : 'text-[#6b7280] border-transparent hover:bg-[#f3f4f6]'}`}
            onClick={() => setActiveTab('chef')}
          >
            <ChefHat size={20} />
            <span>Chef Login</span>
          </button>
          <button 
            className={`flex-1 py-6 px-4 font-bold border-b-[3px] transition-all duration-200 flex items-center justify-center gap-2 text-[1rem] ${activeTab === 'admin' ? 'bg-white text-[#ea580c] border-[#ea580c]' : 'text-[#6b7280] border-transparent hover:bg-[#f3f4f6]'}`}
            onClick={() => setActiveTab('admin')}
          >
            <ShieldCheck size={20} />
            <span>Admin Login</span>
          </button>
        </div>

        <div className="p-8">
          <h2 className="text-[1.25rem] font-semibold mb-1">
            {activeTab === 'user' ? 'User Login' : activeTab === 'chef' ? 'Chef Login' : 'Admin Login'}
          </h2>
          <p className="text-[#6b7280] text-[0.9rem] mb-6">Login as a {activeTab === 'user' ? 'Food Lover' : activeTab === 'chef' ? 'Chef' : 'System Administrator'}</p>
          <form onSubmit={handleLogin}>

            {error && <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm mb-6 border border-red-100">{error}</div>}
            <div className="mb-6">
              <label className="block text-[#374151] text-[0.875rem] font-medium mb-2">Email address</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="user@example.com" className="w-full p-3 border border-[#d1d5db] rounded-xl text-[1rem] text-[#111827] bg-white outline-none transition-all focus:border-[#ea580c] focus:shadow-[0_0_0_3px_rgba(234,88,12,0.1)]" required />
            </div>
            
            <div className="mb-6">
              <label className="block text-[#374151] text-[0.875rem] font-medium mb-2">Password</label>
              <div className="relative">
                <input 
                  type={showPassword ? "text" : "password"} 
                  value={password} 
                  onChange={(e) => setPassword(e.target.value)} 
                  placeholder="password" 
                  className="w-full p-3 pr-12 border border-[#d1d5db] rounded-xl text-[1rem] text-[#111827] bg-white outline-none transition-all focus:border-[#ea580c] focus:shadow-[0_0_0_3px_rgba(234,88,12,0.1)]" 
                  required 
                />
                <button
                  type="button"
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#6b7280] hover:text-[#111827] transition-colors focus:outline-none"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <div className="text-right text-[0.85rem] mb-6 -mt-2">
              <Link to="/forgot-password" className="text-[#ea580c] text-sm font-medium">Forgot your password?</Link>
            </div>

            <button type="submit" disabled={loading} className="inline-flex items-center justify-center gap-2 bg-[#ea580c] text-white p-4 rounded-xl text-[1rem] font-bold border-none cursor-pointer transition-all hover:bg-[#c2410c] hover:-translate-y-1 shadow-md hover:shadow-[#ea580c]/20 no-underline w-full mt-2" style={{ opacity: loading ? 0.7 : 1 }}>
              {loading ? 'Signing in...' : `Sign in as ${activeTab === 'user' ? 'Food Lover' : activeTab === 'chef' ? 'Chef' : 'Admin'}`}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
