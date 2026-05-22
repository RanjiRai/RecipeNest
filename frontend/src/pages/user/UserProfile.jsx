import { useState, useEffect, useRef } from 'react';
import { User } from 'lucide-react';
import { getUser, updateUser } from '../../services/userService';

const UserProfile = () => {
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

  if (loading) return <div className="max-w-[1200px] mx-auto px-6 w-full py-20 text-center">Loading...</div>;

  return (
    <div className="min-h-screen bg-[#f9fafb] py-12">
      <div className="max-w-[1200px] mx-auto px-6 w-full" style={{ maxWidth: '600px', marginTop: '2rem', marginBottom: '4rem' }}>
        <h1 className="text-[2.25rem] font-extrabold text-[#111827] text-center mb-8">My Profile</h1>
        
        <div className="bg-white p-10 rounded-xl shadow-md border border-[#e5e7eb]">
          <h3 className="text-[1.25rem] font-semibold mb-6 text-[#111827]">
            Personal Information
          </h3>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2rem' }}>
            <div style={{
              width: 80,
              height: 80,
              borderRadius: '50%',
              backgroundColor: '#FEEAD1',
              color: '#ea580c',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden'
            }}>
              {profileImage ? (
                <img src={profileImage} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                <User size={40} />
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
              className="border-2 border-[#ea580c] text-[#ea580c] bg-transparent hover:bg-[#ea580c] hover:text-white rounded-lg transition-colors font-medium" 
              style={{ fontSize: '0.875rem', padding: '0.5rem 1rem' }}
            >
              Change Photo
            </button>
          </div>

          <div style={{ marginBottom: '1.25rem' }}>
            <label className="block text-[0.875rem] font-medium mb-[0.5rem] text-[#111827]">
              Full Name
            </label>
            <input
              type="text"
              className="w-full p-[0.625rem_0.875rem] border border-[#d1d5db] rounded-lg text-[0.875rem] text-[#111827] bg-white outline-none transition-all focus:border-[#ea580c] focus:shadow-[0_0_0_3px_rgba(234,88,12,0.1)]"
              value={name}
              onChange={e => setName(e.target.value)}
            />
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <label className="block text-[0.875rem] font-medium mb-[0.5rem] text-[#111827]">
              Email Address
            </label>
            <input
              type="email"
              className="w-full p-[0.625rem_0.875rem] border border-[#d1d5db] rounded-lg text-[0.875rem] text-[#111827] bg-white outline-none transition-all focus:border-[#ea580c] focus:shadow-[0_0_0_3px_rgba(234,88,12,0.1)]"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
          </div>

          <button onClick={handleUpdate} disabled={updating} className="inline-flex items-center justify-center gap-[0.4rem] bg-[#ea580c] text-white p-[0.625rem_1.25rem] rounded-lg text-[0.875rem] font-semibold border-none cursor-pointer transition-all hover:bg-[#c2410c] no-underline w-full" style={{ padding: '0.75rem', fontSize: '1rem', justifyContent: 'center', opacity: updating ? 0.7 : 1 }}>
            {updating ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;

