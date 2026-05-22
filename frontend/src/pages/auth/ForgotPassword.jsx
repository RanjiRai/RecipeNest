import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowLeft, KeyRound } from 'lucide-react';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate API call
    console.log('Reset password for:', email);
    setIsSubmitted(true);
  };

  return (
    <div className="flex flex-col items-center py-16 px-6 min-h-[calc(100vh-80px)]">
      <div className="w-full max-w-[450px]">
        <Link to="/login" className="flex items-center gap-2 text-[#6b7280] font-medium text-sm mb-6 hover:text-[#ea580c] transition-colors">
          <ArrowLeft size={16} /> Back to Login
        </Link>
        
        <div className="w-full bg-white rounded-2xl shadow-lg border border-[#e5e7eb] overflow-hidden">
          <div className="p-8 sm:p-12">
            {!isSubmitted ? (
              <form onSubmit={handleSubmit}>
                <div className="flex justify-center mb-6">
                  <div className="bg-[#fff7ed] p-4 rounded-full text-[#ea580c] flex items-center justify-center shadow-sm">
                    <KeyRound size={32} />
                  </div>
                </div>
                
                <h1 className="text-[1.75rem] font-bold mb-2 text-center text-[#111827]">Forgot Password?</h1>
                <p className="text-[#6b7280] text-[0.95rem] mb-10 text-center">
                  No worries, we'll send you reset instructions to your email.
                </p>

                <div className="mb-8">
                  <label className="block text-[#374151] text-[0.875rem] font-medium mb-2">Email Address</label>
                  <input
                    type="email"
                    className="w-full p-3 border border-[#d1d5db] rounded-xl text-[1rem] text-[#111827] bg-white outline-none transition-all focus:border-[#ea580c] focus:shadow-[0_0_0_3px_rgba(234,88,12,0.1)]"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <button type="submit" className="inline-flex items-center justify-center gap-2 bg-[#ea580c] text-white p-4 rounded-xl text-[1rem] font-bold border-none cursor-pointer transition-all hover:bg-[#c2410c] hover:-translate-y-1 shadow-md hover:shadow-[#ea580c]/20 no-underline w-full">
                  Send Reset Instructions
                </button>
                
                <div className="text-center mt-8">
                  <span className="text-[#6b7280] text-sm">Remember your password? </span>
                  <Link to="/login" className="text-[#ea580c] font-bold text-sm hover:underline">Sign in</Link>
                </div>
              </form>
            ) : (
              <div className="text-center py-4">
                <div className="flex justify-center mb-6">
                  <div className="bg-[#f0fdf4] text-[#16a34a] p-4 rounded-full flex items-center justify-center shadow-sm">
                    <Mail size={32} />
                  </div>
                </div>
                <h1 className="text-[1.75rem] font-bold mb-3 text-[#111827]">Check your email</h1>
                <p className="text-[#6b7280] text-[1rem] mb-10">
                  We've sent a password reset link to <br/><strong className="text-[#111827]">{email}</strong>.
                </p>
                <button 
                  onClick={() => setIsSubmitted(false)} 
                  className="inline-flex items-center justify-center gap-2 bg-[#ea580c] text-white p-4 rounded-xl text-[1rem] font-bold border-none cursor-pointer transition-all hover:bg-[#c2410c] hover:-translate-y-1 shadow-md hover:shadow-[#ea580c]/20 no-underline w-full mb-6"
                >
                  Didn't receive the email? Try again
                </button>
                <div className="mt-2">
                  <Link to="/login" className="text-[#ea580c] font-bold text-sm flex items-center justify-center gap-2 hover:underline transition-all">
                    <ArrowLeft size={16} /> Back to Login
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
        
        <div className="text-center mt-10">
          <p className="text-[#6b7280] text-sm">
            Need help? <Link to="/contact" className="text-[#ea580c] font-medium hover:underline">Contact Support</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
