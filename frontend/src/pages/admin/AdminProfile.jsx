import { useState, useEffect, useRef } from 'react';
import AdminSidebar from '../../components/AdminSidebar';
import { getUser, updateUser } from '../../services/userService';

const AdminProfile = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [profileImage, setProfileImage] = useState('');
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const fileInputRef = useRef(null);
  const userId = localStorage.getItem('userId');

  useEffect(() => {
    if (!userId) return;
    getUser(userId).then(data => {
      if (data) {
        setName(data.fullName);
        setEmail(data.email);
        setProfileImage(data.profileImageUrl || '');
      }
    }).catch(console.error).finally(() => setLoading(false));
  }, [userId]);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUpdate = async () => {
    try {
      setUpdating(true);
      await updateUser(userId, { fullName: name, bio: '', profileImageUrl: profileImage });
      localStorage.setItem('userName', name);
      alert('Profile updated successfully!');
    } catch (err) {
      alert('Failed to update profile');
    } finally {
      setUpdating(false);
    }
  };

  if (loading) return <div className="flex min-h-screen bg-[#f5f5f5]"><AdminSidebar /><main className="flex-1 p-[1.75rem_2.5rem] bg-[#f5f5f5] min-w-0 text-center">Loading...</main></div>;

  return (
    <div className="flex min-h-screen bg-[#f5f5f5]">
      <AdminSidebar />
      <main className="flex-1 p-[1.75rem_2.5rem] bg-[#f5f5f5] min-w-0">
        <h1 style={{
          fontSize: '1.75rem',
          fontWeight: 700,
          color: '#111827',
          textAlign: 'center',
          marginBottom: '1.5rem',
        }}>
          Admin Profile
        </h1>

        <div className="bg-white rounded-[10px] p-6 border border-[#e5e7eb] shadow-[0_1px_3px_0_rgba(0,0,0,0.05)]" style={{ maxWidth: 600, margin: '0 auto' }}>
          <h3 style={{ marginBottom: '1.25rem' }}>Personal Information</h3>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', marginBottom: '1.5rem' }}>
            <div style={{
              width: 72,
              height: 72,
              borderRadius: '50%',
              backgroundColor: '#e5e7eb',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '2rem',
              color: '#6b7280',
              fontWeight: 600,
              overflow: 'hidden'
            }}>
              {profileImage ? (
                <img src={profileImage} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                name.charAt(0).toUpperCase()
              )}
            </div>
            <input
              type="file"
              ref={fileInputRef}
              style={{ display: 'none' }}
              accept="image/*"
              onChange={handleFileChange}
            />
            <button 
              onClick={() => fileInputRef.current.click()}
              className="inline-flex items-center justify-center gap-[0.4rem] bg-white text-[#374151] p-[0.625rem_1.25rem] rounded-lg text-[0.875rem] font-medium border border-[#d1d5db] cursor-pointer transition-all hover:bg-[#f9fafb] no-underline" 
              style={{ fontSize: '0.875rem', padding: '0.4rem 1rem' }}
            >
              Change Photo
            </button>
          </div>

          <div className="mb-[1.125rem]">
            <label>Name</label>
            <input
              type="text"
              className="w-full p-[0.5rem_0.75rem] border border-[#d1d5db] rounded-md text-[0.875rem] text-[#111827] bg-white transition-colors focus:outline-none focus:border-[#f97316] focus:ring-2 focus:ring-[#f97316]/10 placeholder:text-[#9ca3af]"
              value={name}
              onChange={e => setName(e.target.value)}
            />
          </div>

          <div className="mb-[1.125rem]">
            <label>Email Address</label>
            <input
              type="email"
              className="w-full p-[0.5rem_0.75rem] border border-[#d1d5db] rounded-md text-[0.875rem] text-[#111827] bg-white transition-colors focus:outline-none focus:border-[#f97316] focus:ring-2 focus:ring-[#f97316]/10 placeholder:text-[#9ca3af]"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
          </div>

          <button onClick={handleUpdate} disabled={updating} className="inline-flex items-center justify-center gap-[0.4rem] bg-[#ea580c] text-white p-[0.625rem_1.25rem] rounded-lg text-[0.875rem] font-semibold border-none cursor-pointer transition-all hover:bg-[#c2410c] no-underline" style={{ marginTop: '0.5rem', opacity: updating ? 0.7 : 1 }}>
            {updating ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </main>
    </div>
  );
};

export default AdminProfile;

