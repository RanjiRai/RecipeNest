import { useState, useEffect, useRef } from 'react';
import ChefSidebar from '../../components/ChefSidebar';
import { getUser, updateUser } from '../../services/userService';

const ChefEditProfile = () => {
  const [name, setName] = useState('');
  const [bio, setBio] = useState('');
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
        setBio(data.bio || '');
        setProfileImage(data.profileImageUrl || 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=80&h=80&fit=crop&crop=face');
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
      await updateUser(userId, { fullName: name, bio: bio, profileImageUrl: profileImage });
      localStorage.setItem('userName', name);
      alert('Profile updated successfully!');
    } catch (err) {
      alert('Failed to update profile');
    } finally {
      setUpdating(false);
    }
  };

  if (loading) return <div className="flex min-h-screen bg-[#f5f5f5]"><ChefSidebar /><main className="flex-1 p-[1.75rem_2.5rem] bg-[#f5f5f5] min-w-0 text-center">Loading...</main></div>;

  return (
    <div className="flex min-h-screen bg-[#f5f5f5]">
      <ChefSidebar />
      <main className="flex-1 p-[1.75rem_2.5rem] bg-[#f5f5f5] min-w-0">
        <h1 style={{
          fontSize: '1.75rem',
          fontWeight: 700,
          color: '#111827',
          textAlign: 'center',
          marginBottom: '1.5rem',
        }}>
          Edit Profile
        </h1>

        <div className="bg-white rounded-[10px] p-6 border border-[#e5e7eb] shadow-[0_1px_3px_0_rgba(0,0,0,0.05)]" style={{ maxWidth: 600, margin: '0 auto' }}>
          <h3 style={{ marginBottom: '1.25rem' }}>Public Profile</h3>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', marginBottom: '1.5rem' }}>
            <img
              src={profileImage}
              alt="Chef Avatar"
              style={{
                width: 72,
                height: 72,
                borderRadius: '50%',
                objectFit: 'cover',
                border: '3px solid #e5e7eb',
                flexShrink: 0,
              }}
            />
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
              Change Avatar
            </button>
          </div>

          <div className="mb-[1.125rem]">
            <label>Display Name</label>
            <input
              type="text"
              className="w-full p-[0.5rem_0.75rem] border border-[#d1d5db] rounded-md text-[0.875rem] text-[#111827] bg-white transition-colors focus:outline-none focus:border-[#f97316] focus:ring-2 focus:ring-[#f97316]/10 placeholder:text-[#9ca3af]"
              value={name}
              onChange={e => setName(e.target.value)}
            />
          </div>

          <div className="mb-[1.125rem]">
            <label>Bio</label>
            <textarea
              className="w-full p-[0.5rem_0.75rem] border border-[#d1d5db] rounded-md text-[0.875rem] text-[#111827] bg-white transition-colors focus:outline-none focus:border-[#f97316] focus:ring-2 focus:ring-[#f97316]/10 placeholder:text-[#9ca3af]"
              rows="5"
              value={bio}
              onChange={e => setBio(e.target.value)}
            ></textarea>
          </div>

          <button onClick={handleUpdate} disabled={updating} className="inline-flex items-center justify-center gap-[0.4rem] bg-[#ea580c] text-white p-[0.625rem_1.25rem] rounded-lg text-[0.875rem] font-semibold border-none cursor-pointer transition-all hover:bg-[#c2410c] no-underline" style={{ marginTop: '0.5rem', opacity: updating ? 0.7 : 1 }}>
            {updating ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </main>
    </div>
  );
};

export default ChefEditProfile;

