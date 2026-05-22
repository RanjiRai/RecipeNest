import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { register } from '../../services/authService';
import { User, ChefHat, Heart } from 'lucide-react';

const Register = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('user');
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const data = await register(fullName, email, password, activeTab === 'chef' ? 'Chef' : 'User');
      
      const role = data.role.toLowerCase();
      if (role === 'chef') {
        navigate('/chef-home');
      } else {
        navigate('/user-home');
      }
    } catch (err) {
      setError(err.message || 'Failed to register');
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
        <h1 className="text-[2rem] font-bold text-[#111827] mb-2">Create your account</h1>
        <p className="text-[#6b7280]">
          Already have an account? <Link to="/login" className="text-[#ea580c]">Sign in</Link>
        </p>
      </div>

      <div className="w-full max-w-[500px] bg-white rounded-2xl shadow-lg border border-[#e5e7eb] overflow-hidden">
        <div className="flex border-b border-[#e5e7eb] bg-[#f9fafb]">
          <button 
            className={`flex-1 py-6 px-4 font-bold border-b-[3px] transition-all duration-200 flex items-center justify-center gap-2 text-[1rem] ${activeTab === 'user' ? 'bg-white text-[#ea580c] border-[#ea580c]' : 'text-[#6b7280] border-transparent hover:bg-[#f3f4f6]'}`}
            onClick={() => setActiveTab('user')}
          >
            <Heart size={20} />
            <span>Food Lover</span>
          </button>
          <button 
            className={`flex-1 py-6 px-4 font-bold border-b-[3px] transition-all duration-200 flex items-center justify-center gap-2 text-[1rem] ${activeTab === 'chef' ? 'bg-white text-[#ea580c] border-[#ea580c]' : 'text-[#6b7280] border-transparent hover:bg-[#f3f4f6]'}`}
            onClick={() => setActiveTab('chef')}
          >
            <ChefHat size={20} />
            <span>Chef</span>
          </button>
        </div>

        <div className="p-8">
          <h2 className="text-[1.25rem] font-semibold mb-1">
            Register as {activeTab === 'user' ? 'Food Lover' : 'Chef'}
          </h2>
          <p className="text-[#6b7280] text-[0.9rem] mb-6">
            {activeTab === 'user' ? 'Browse and save recipes' : 'Share your culinary creations'}
          </p>
          <form onSubmit={handleRegister}>

            {error && <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm mb-6 border border-red-100">{error}</div>}
            <div className="mb-6">
              <label className="block text-[#374151] text-[0.875rem] font-medium mb-2">Full Name</label>
              <input type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Enter your full name" className="w-full p-3 border border-[#d1d5db] rounded-xl text-[1rem] text-[#111827] bg-white outline-none transition-all focus:border-[#ea580c] focus:shadow-[0_0_0_3px_rgba(234,88,12,0.1)]" required />
            </div>

            <div className="mb-6">
              <label className="block text-[#374151] text-[0.875rem] font-medium mb-2">Email address</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email" className="w-full p-3 border border-[#d1d5db] rounded-xl text-[1rem] text-[#111827] bg-white outline-none transition-all focus:border-[#ea580c] focus:shadow-[0_0_0_3px_rgba(234,88,12,0.1)]" required />
            </div>
            
            <div className="mb-8">
              <label className="block text-[#374151] text-[0.875rem] font-medium mb-2">Password</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Create a password" className="w-full p-3 border border-[#d1d5db] rounded-xl text-[1rem] text-[#111827] bg-white outline-none transition-all focus:border-[#ea580c] focus:shadow-[0_0_0_3px_rgba(234,88,12,0.1)]" required />
            </div>

            <button type="submit" disabled={loading} className="inline-flex items-center justify-center gap-2 bg-[#ea580c] text-white p-4 rounded-xl text-[1rem] font-bold border-none cursor-pointer transition-all hover:bg-[#c2410c] hover:-translate-y-1 shadow-md hover:shadow-[#ea580c]/20 no-underline w-full mt-2" style={{ opacity: loading ? 0.7 : 1 }}>
              {loading ? 'Creating Account...' : `Create Account as ${activeTab === 'user' ? 'Food Lover' : 'Chef'}`}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
