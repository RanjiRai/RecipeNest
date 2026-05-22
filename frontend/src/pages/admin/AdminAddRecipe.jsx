import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Upload, ChevronDown } from 'lucide-react';
import AdminSidebar from '../../components/AdminSidebar';
import { createRecipe } from '../../services/recipeService';
import { getCategories } from '../../services/categoryService';

const AdminAddRecipe = () => {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '', description: '', cookTimeMinutes: '', servings: '',
    ingredients: '', cookingSteps: '', categoryId: '', imageUrl: '',
    imageFile: null
  });
  const [imagePreview, setImagePreview] = useState(null);

  useEffect(() => { getCategories().then(data => setCategories(data || [])); }, []);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData({ ...formData, imageFile: file });
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async () => {
    if(!formData.title || !formData.categoryId) {
      alert("Title and category required"); return;
    }
    try {
      setLoading(true);
      const data = new FormData();
      data.append('title', formData.title);
      data.append('description', formData.description);
      data.append('imageUrl', formData.imageUrl);
      data.append('cookTimeMinutes', parseInt(formData.cookTimeMinutes) || 0);
      data.append('servings', parseInt(formData.servings) || 0);
      data.append('ingredients', formData.ingredients);
      data.append('cookingSteps', formData.cookingSteps);
      data.append('categoryId', parseInt(formData.categoryId));
      
      if (formData.imageFile) {
        data.append('imageFile', formData.imageFile);
      }

      await createRecipe(data);
      navigate('/admin-recipes');
    } catch(e) {
      alert("Failed to submit recipe: " + e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
  <div className="flex min-h-screen bg-[#f5f5f5]">
    <AdminSidebar />
    <main className="flex-1 p-[1.75rem_2.5rem] bg-[#f5f5f5] min-w-0">
      <div className="dashboard-header-row">
        <h1 className="text-[1.875rem] font-bold tracking-[-0.025em] text-[#111827] m-0">Add New Recipe</h1>
        <Link to="/admin-recipes" className="inline-flex items-center justify-center gap-[0.4rem] bg-white text-[#374151] p-[0.625rem_1.25rem] rounded-lg text-[0.875rem] font-medium border border-[#d1d5db] cursor-pointer transition-all hover:bg-[#f9fafb] no-underline">Cancel</Link>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: '1.5rem', alignItems: 'flex-start' }}>
        {/* Left Column: Recipe Details */}
        <div className="bg-white rounded-[10px] p-6 border border-[#e5e7eb] shadow-[0_1px_3px_0_rgba(0,0,0,0.05)]">
          <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1.5rem', color: '#111827' }}>Recipe Details</h2>
          
          <div className="mb-[1.125rem]">
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.5rem', color: '#374151' }}>Recipe Title</label>
            <input name="title" value={formData.title} onChange={handleChange} type="text" className="w-full p-[0.5rem_0.75rem] border border-[#d1d5db] rounded-md text-[0.875rem] text-[#111827] bg-white transition-colors focus:outline-none focus:border-[#f97316] focus:ring-2 focus:ring-[#f97316]/10 placeholder:text-[#9ca3af]" placeholder="e.g. Grandma's Apple Pie" />
          </div>

          <div className="mb-[1.125rem]">
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.5rem', color: '#374151' }}>Description</label>
            <textarea name="description" value={formData.description} onChange={handleChange} className="w-full p-[0.5rem_0.75rem] border border-[#d1d5db] rounded-md text-[0.875rem] text-[#111827] bg-white transition-colors focus:outline-none focus:border-[#f97316] focus:ring-2 focus:ring-[#f97316]/10 placeholder:text-[#9ca3af]" rows="3" placeholder="Briefly describe your recipe..." style={{ resize: 'none' }}></textarea>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
            <div className="mb-[1.125rem]" style={{ marginBottom: 0 }}>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.5rem', color: '#374151' }}>Cook Time (mins)</label>
              <input name="cookTimeMinutes" value={formData.cookTimeMinutes} onChange={handleChange} type="number" className="w-full p-[0.5rem_0.75rem] border border-[#d1d5db] rounded-md text-[0.875rem] text-[#111827] bg-white transition-colors focus:outline-none focus:border-[#f97316] focus:ring-2 focus:ring-[#f97316]/10 placeholder:text-[#9ca3af]" placeholder="45" />
            </div>
            <div className="mb-[1.125rem]" style={{ marginBottom: 0 }}>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.5rem', color: '#374151' }}>Servings</label>
              <input name="servings" value={formData.servings} onChange={handleChange} type="number" className="w-full p-[0.5rem_0.75rem] border border-[#d1d5db] rounded-md text-[0.875rem] text-[#111827] bg-white transition-colors focus:outline-none focus:border-[#f97316] focus:ring-2 focus:ring-[#f97316]/10 placeholder:text-[#9ca3af]" placeholder="4" />
            </div>
          </div>

          <div className="mb-[1.125rem]">
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.5rem', color: '#374151' }}>Ingredients (one per line)</label>
            <textarea name="ingredients" value={formData.ingredients} onChange={handleChange} className="w-full p-[0.5rem_0.75rem] border border-[#d1d5db] rounded-md text-[0.875rem] text-[#111827] bg-white transition-colors focus:outline-none focus:border-[#f97316] focus:ring-2 focus:ring-[#f97316]/10 placeholder:text-[#9ca3af]" rows="4" placeholder={"2 cups flour\n1 tsp salt\n..."} style={{ resize: 'none' }}></textarea>
          </div>

          <div className="mb-[1.125rem]">
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.5rem', color: '#374151' }}>Cooking Steps (one per line)</label>
            <textarea name="cookingSteps" value={formData.cookingSteps} onChange={handleChange} className="w-full p-[0.5rem_0.75rem] border border-[#d1d5db] rounded-md text-[0.875rem] text-[#111827] bg-white transition-colors focus:outline-none focus:border-[#f97316] focus:ring-2 focus:ring-[#f97316]/10 placeholder:text-[#9ca3af]" rows="4" placeholder={"1. Preheat oven...\n2. Mix ingredients...\n..."} style={{ resize: 'none' }}></textarea>
          </div>

          <div className="mb-[1.125rem]" style={{ marginBottom: 0 }}>
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.5rem', color: '#374151' }}>Category</label>
            <div style={{ position: 'relative' }}>
              <select name="categoryId" value={formData.categoryId} onChange={handleChange} className="w-full p-[0.5rem_0.75rem] border border-[#d1d5db] rounded-md text-[0.875rem] text-[#111827] bg-white transition-colors focus:outline-none focus:border-[#f97316] focus:ring-2 focus:ring-[#f97316]/10 placeholder:text-[#9ca3af]" style={{ appearance: 'none' }}>
                <option value="">Select a category</option>
                {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
              <ChevronDown size={18} style={{ position: 'absolute', right: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: '#6b7280', pointerEvents: 'none' }} />
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {/* Recipe Image Card */}
          <div className="bg-white rounded-[10px] p-6 border border-[#e5e7eb] shadow-[0_1px_3px_0_rgba(0,0,0,0.05)]">
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1.5rem', color: '#111827' }}>Recipe Image</h2>
            
            <div className="mb-4">
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.5rem', color: '#374151' }}>Image URL</label>
              <input name="imageUrl" value={formData.imageUrl} onChange={handleChange} type="text" className="w-full p-[0.5rem_0.75rem] border border-[#d1d5db] rounded-md text-[0.875rem] text-[#111827] bg-white transition-colors focus:outline-none focus:border-[#f97316] focus:ring-2 focus:ring-[#f97316]/10 placeholder:text-[#9ca3af]" placeholder="https://..." />
            </div>

            <div style={{ 
              border: '1px dashed #e5e7eb', 
              borderRadius: '0.5rem', 
              padding: '1.5rem 1rem', 
              textAlign: 'center',
              backgroundColor: '#f9fafb',
              cursor: 'pointer',
              position: 'relative'
            }} onClick={() => document.getElementById('admin-file-upload').click()}>
              <input 
                id="admin-file-upload"
                type="file" 
                accept="image/*" 
                onChange={handleFileChange} 
                style={{ display: 'none' }}
              />
              {imagePreview ? (
                <img src={imagePreview} alt="Preview" style={{ width: '100%', height: '150px', objectFit: 'cover', borderRadius: '0.5rem' }} />
              ) : (
                <>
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
                  <p style={{ fontSize: '0.875rem', fontWeight: 500, color: '#374151', marginBottom: '0.25rem' }}>Click to upload file</p>
                  <p style={{ fontSize: '0.75rem', color: '#9ca3af' }}>JPG, PNG, WebP supported</p>
                </>
              )}
            </div>
            <p style={{ fontSize: '0.75rem', color: '#9ca3af', marginTop: '1rem', textAlign: 'center' }}>Uploaded file overrides URL.</p>
          </div>

          {/* Publishing Card */}
          <div className="bg-white rounded-[10px] p-6 border border-[#e5e7eb] shadow-[0_1px_3px_0_rgba(0,0,0,0.05)]">
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1.5rem', color: '#111827' }}>Publishing</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <button onClick={handleSubmit} disabled={loading} className="inline-flex items-center justify-center gap-[0.4rem] bg-[#ea580c] text-white p-[0.625rem_1.25rem] rounded-lg text-[0.875rem] font-semibold border-none cursor-pointer transition-all hover:bg-[#c2410c] no-underline" style={{ width: '100%', padding: '0.75rem', justifyContent: 'center', opacity: loading ? 0.7 : 1 }}>
                {loading ? 'Publishing...' : 'Publish Recipe'}
              </button>
              <button className="inline-flex items-center justify-center gap-[0.4rem] bg-white text-[#374151] p-[0.625rem_1.25rem] rounded-lg text-[0.875rem] font-medium border border-[#d1d5db] cursor-pointer transition-all hover:bg-[#f9fafb] no-underline" style={{ width: '100%', padding: '0.75rem', justifyContent: 'center' }}>Save as Draft</button>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
  );
};

export default AdminAddRecipe;
