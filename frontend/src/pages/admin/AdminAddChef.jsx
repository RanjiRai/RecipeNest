import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Upload } from 'lucide-react';
import AdminSidebar from '../../components/AdminSidebar';
import { register } from '../../services/authService';

const AdminAddChef = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ fullName: '', email: '', password: '', role: 'Chef', bio: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    try {
      setLoading(true);
      await register(formData);
      navigate('/admin-chefs');
    } catch (e) {
      alert('Failed to create chef');
    } finally {
      setLoading(false);
    }
  };

  return (
  <div className="flex min-h-screen bg-[#f5f5f5]">
    <AdminSidebar />
    <main className="flex-1 p-[1.75rem_2.5rem] bg-[#f5f5f5] min-w-0">
      <div className="dashboard-header-row">
        <h1 className="text-[1.875rem] font-bold tracking-[-0.025em] text-[#111827] m-0">Add New Chef</h1>
        <Link to="/admin-chefs" className="inline-flex items-center justify-center gap-[0.4rem] bg-white text-[#374151] p-[0.625rem_1.25rem] rounded-lg text-[0.875rem] font-medium border border-[#d1d5db] cursor-pointer transition-all hover:bg-[#f9fafb] no-underline">Cancel</Link>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: '1.5rem', alignItems: 'flex-start' }}>
        {/* Left Column: Chef Details */}
        <div className="bg-white rounded-[10px] p-6 border border-[#e5e7eb] shadow-[0_1px_3px_0_rgba(0,0,0,0.05)]">
          <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1.5rem', color: '#111827' }}>Chef Details</h2>
          
          <div className="mb-[1.125rem]">
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.5rem', color: '#374151' }}>Chef Name</label>
            <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} className="w-full p-[0.5rem_0.75rem] border border-[#d1d5db] rounded-md text-[0.875rem] text-[#111827] bg-white transition-colors focus:outline-none focus:border-[#f97316] focus:ring-2 focus:ring-[#f97316]/10 placeholder:text-[#9ca3af]" placeholder="Chef Gordon" />
          </div>

          <div className="mb-[1.125rem]">
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.5rem', color: '#374151' }}>Email Address</label>
            <input type="email" name="email" value={formData.email} onChange={handleChange} className="w-full p-[0.5rem_0.75rem] border border-[#d1d5db] rounded-md text-[0.875rem] text-[#111827] bg-white transition-colors focus:outline-none focus:border-[#f97316] focus:ring-2 focus:ring-[#f97316]/10 placeholder:text-[#9ca3af]" placeholder="chef@example.com" />
          </div>

          <div className="mb-[1.125rem]">
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.5rem', color: '#374151' }}>Temporary Password</label>
            <input type="password" name="password" value={formData.password} onChange={handleChange} className="w-full p-[0.5rem_0.75rem] border border-[#d1d5db] rounded-md text-[0.875rem] text-[#111827] bg-white transition-colors focus:outline-none focus:border-[#f97316] focus:ring-2 focus:ring-[#f97316]/10 placeholder:text-[#9ca3af]" placeholder="Enter temporary password" />
          </div>

          <div className="mb-[1.125rem]">
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.5rem', color: '#374151' }}>Specialties</label>
            <input type="text" className="w-full p-[0.5rem_0.75rem] border border-[#d1d5db] rounded-md text-[0.875rem] text-[#111827] bg-white transition-colors focus:outline-none focus:border-[#f97316] focus:ring-2 focus:ring-[#f97316]/10 placeholder:text-[#9ca3af]" placeholder="Italian, French, Pastry" />
          </div>

          <div className="mb-[1.125rem]">
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.5rem', color: '#374151' }}>Bio</label>
            <textarea name="bio" value={formData.bio} onChange={handleChange} className="w-full p-[0.5rem_0.75rem] border border-[#d1d5db] rounded-md text-[0.875rem] text-[#111827] bg-white transition-colors focus:outline-none focus:border-[#f97316] focus:ring-2 focus:ring-[#f97316]/10 placeholder:text-[#9ca3af]" rows="4" placeholder="Brief biography..." style={{ resize: 'none' }}></textarea>
          </div>
        </div>

        {/* Right Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {/* Profile Photo Card */}
          <div className="bg-white rounded-[10px] p-6 border border-[#e5e7eb] shadow-[0_1px_3px_0_rgba(0,0,0,0.05)]">
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1.5rem', color: '#111827' }}>Profile Photo</h2>
            <div style={{ 
              border: '1px dashed #e5e7eb', 
              borderRadius: '0.5rem', 
              padding: '2rem 1rem', 
              textAlign: 'center',
              backgroundColor: '#f9fafb'
            }}>
              <div style={{ 
                display: 'inline-flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                width: '3rem', 
                height: '3rem', 
                borderRadius: '50%', 
                backgroundColor: 'white',
                border: '1px solid #e5e7eb',
                marginBottom: '1rem',
                color: '#f97316'
              }}>
                <Upload size={20} />
              </div>
              <p style={{ fontSize: '0.875rem', fontWeight: 500, color: '#374151', marginBottom: '0.25rem' }}>Click to upload image</p>
              <p style={{ fontSize: '0.75rem', color: '#9ca3af' }}>SVG, PNG, JPG or GIF</p>
            </div>
            <p style={{ fontSize: '0.75rem', color: '#9ca3af', marginTop: '1rem', textAlign: 'center' }}>Upload a professional photo of the chef.</p>
          </div>

          {/* Actions Card */}
          <div className="bg-white rounded-[10px] p-6 border border-[#e5e7eb] shadow-[0_1px_3px_0_rgba(0,0,0,0.05)]">
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1.5rem', color: '#111827' }}>Actions</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <button onClick={handleSubmit} disabled={loading} className="inline-flex items-center justify-center gap-[0.4rem] bg-[#ea580c] text-white p-[0.625rem_1.25rem] rounded-lg text-[0.875rem] font-semibold border-none cursor-pointer transition-all hover:bg-[#c2410c] no-underline" style={{ width: '100%', padding: '0.75rem', justifyContent: 'center', opacity: loading ? 0.7 : 1 }}>
                {loading ? 'Creating...' : 'Create Chef'}
              </button>
              <Link to="/admin-chefs" className="inline-flex items-center justify-center gap-[0.4rem] bg-white text-[#374151] p-[0.625rem_1.25rem] rounded-lg text-[0.875rem] font-medium border border-[#d1d5db] cursor-pointer transition-all hover:bg-[#f9fafb] no-underline" style={{ width: '100%', textAlign: 'center', padding: '0.75rem' }}>Cancel</Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
  );
};

export default AdminAddChef;
