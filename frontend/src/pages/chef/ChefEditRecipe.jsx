import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Info } from 'lucide-react';
import ChefSidebar from '../../components/ChefSidebar';
import { getRecipe, updateRecipe } from '../../services/recipeService';
import { getCategories } from '../../services/categoryService';
import { getImageUrl } from '../../services/api';

const ChefEditRecipe = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    imageUrl: '',
    cookTimeMinutes: '',
    servings: '',
    ingredients: '',
    cookingSteps: '',
    categoryId: '',
    imageFile: null
  });
  const [imagePreview, setImagePreview] = useState(null);

  useEffect(() => {
    Promise.all([
      getRecipe(id),
      getCategories()
    ]).then(([recipe, cats]) => {
      if (recipe) {
        setFormData({
          title: recipe.title || '',
          description: recipe.description || '',
          imageUrl: recipe.imageUrl || '',
          cookTimeMinutes: recipe.cookTimeMinutes?.toString() || '',
          servings: recipe.servings?.toString() || '',
          ingredients: recipe.ingredients || '',
          cookingSteps: recipe.cookingSteps || '',
          categoryId: recipe.categoryId?.toString() || '',
          imageFile: null
        });
        setImagePreview(getImageUrl(recipe.imageUrl));
      }
      setCategories(cats || []);
    }).catch(console.error).finally(() => setLoading(false));
  }, [id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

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
    if (!formData.title || !formData.categoryId) {
      alert('Title and Category are required');
      return;
    }
    try {
      setSaving(true);
      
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

      await updateRecipe(id, data);
      navigate('/chef-my-recipes');
    } catch (err) {
      alert('Failed to update recipe: ' + err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen bg-[#f5f5f5]">
        <ChefSidebar />
        <main className="flex-1 p-[1.75rem_2.5rem] bg-[#f5f5f5] min-w-0 text-center">Loading...</main>
      </div>
    );
  }

  return (
  <div className="flex min-h-screen bg-[#f5f5f5]">
    <ChefSidebar />
    <main className="flex-1 p-[1.75rem_2.5rem] bg-[#f5f5f5] min-w-0">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-[1.875rem] font-bold tracking-[-0.025em] text-[#111827] m-0 m-0">Edit Recipe</h1>
      </div>

      <div className="bg-[#eff6ff] border border-[#bfdbfe] rounded-lg p-[0.75rem_1rem] flex items-center gap-[0.5rem] text-[0.8125rem] text-[#1d4ed8] mb-[1.25rem] mb-6">
        <Info size={18} style={{ color: '#2563eb' }} />
        <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>
          Editing a recipe will reset its status to Pending and require re-approval by an admin.
        </span>
      </div>

      <div className="bg-white rounded-[10px] p-6 border border-[#e5e7eb] shadow-[0_1px_3px_0_rgba(0,0,0,0.05)]" style={{ maxWidth: '800px' }}>
        <h3 style={{ marginBottom: '1.5rem', paddingBottom: '0.75rem', borderBottom: '1px solid var(--border-color)' }}>Recipe Details</h3>

        <div className="mb-[1.125rem]">
          <label>Recipe Title</label>
          <input name="title" value={formData.title} onChange={handleChange} type="text" className="w-full p-[0.5rem_0.75rem] border border-[#d1d5db] rounded-md text-[0.875rem] text-[#111827] bg-white transition-colors focus:outline-none focus:border-[#f97316] focus:ring-2 focus:ring-[#f97316]/10 placeholder:text-[#9ca3af]" placeholder="e.g. Grandma's Apple Pie" />
        </div>

        <div className="mb-[1.125rem]">
          <label>Description</label>
          <textarea name="description" value={formData.description} onChange={handleChange} className="w-full p-[0.5rem_0.75rem] border border-[#d1d5db] rounded-md text-[0.875rem] text-[#111827] bg-white transition-colors focus:outline-none focus:border-[#f97316] focus:ring-2 focus:ring-[#f97316]/10 placeholder:text-[#9ca3af]" rows="3" placeholder="Briefly describe your recipe..."></textarea>
        </div>

        <div className="mb-[1.125rem]">
          <label>Recipe Image URL</label>
          <input name="imageUrl" value={formData.imageUrl} onChange={handleChange} type="text" className="w-full p-[0.5rem_0.75rem] border border-[#d1d5db] rounded-md text-[0.875rem] text-[#111827] bg-white transition-colors focus:outline-none focus:border-[#f97316] focus:ring-2 focus:ring-[#f97316]/10 placeholder:text-[#9ca3af]" placeholder="https://example.com/image.jpg" />
        </div>

        <div className="mb-[1.125rem]">
          <label>OR Upload Recipe Image</label>
          <div className="flex items-center gap-4 mt-1">
            <input 
              type="file" 
              accept="image/*" 
              onChange={handleFileChange} 
              className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-[#ea580c]/10 file:text-[#ea580c] hover:file:bg-[#ea580c]/20"
            />
            {imagePreview && (
              <div className="w-16 h-16 rounded-md border border-gray-200 overflow-hidden flex-shrink-0">
                <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
              </div>
            )}
          </div>
          <p className="text-[0.75rem] text-gray-500 mt-1">Accepted types: jpg, jpeg, png, webp. Uploaded file overrides URL.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
          <div className="mb-[1.125rem]">
            <label>Cook Time (mins)</label>
            <input name="cookTimeMinutes" value={formData.cookTimeMinutes} onChange={handleChange} type="number" className="w-full p-[0.5rem_0.75rem] border border-[#d1d5db] rounded-md text-[0.875rem] text-[#111827] bg-white transition-colors focus:outline-none focus:border-[#f97316] focus:ring-2 focus:ring-[#f97316]/10 placeholder:text-[#9ca3af]" placeholder="45" />
          </div>
          <div className="mb-[1.125rem]">
            <label>Servings</label>
            <input name="servings" value={formData.servings} onChange={handleChange} type="number" className="w-full p-[0.5rem_0.75rem] border border-[#d1d5db] rounded-md text-[0.875rem] text-[#111827] bg-white transition-colors focus:outline-none focus:border-[#f97316] focus:ring-2 focus:ring-[#f97316]/10 placeholder:text-[#9ca3af]" placeholder="4" />
          </div>
        </div>

        <div className="mb-[1.125rem]">
          <label>Ingredients (one per line)</label>
          <textarea name="ingredients" value={formData.ingredients} onChange={handleChange} className="w-full p-[0.5rem_0.75rem] border border-[#d1d5db] rounded-md text-[0.875rem] text-[#111827] bg-white transition-colors focus:outline-none focus:border-[#f97316] focus:ring-2 focus:ring-[#f97316]/10 placeholder:text-[#9ca3af]" rows="4" placeholder={'2 cups flour\n1 tsp salt\n...'}></textarea>
        </div>

        <div className="mb-[1.125rem]">
          <label>Cooking Steps (one per line)</label>
          <textarea name="cookingSteps" value={formData.cookingSteps} onChange={handleChange} className="w-full p-[0.5rem_0.75rem] border border-[#d1d5db] rounded-md text-[0.875rem] text-[#111827] bg-white transition-colors focus:outline-none focus:border-[#f97316] focus:ring-2 focus:ring-[#f97316]/10 placeholder:text-[#9ca3af]" rows="4" placeholder={'1. Preheat oven...\n2. Mix ingredients...\n...'}></textarea>
        </div>

        <div className="mb-[1.125rem] mb-8">
          <label>Category</label>
          <select name="categoryId" value={formData.categoryId} onChange={handleChange} className="w-full p-[0.5rem_0.75rem] border border-[#d1d5db] rounded-md text-[0.875rem] text-[#111827] bg-white transition-colors focus:outline-none focus:border-[#f97316] focus:ring-2 focus:ring-[#f97316]/10 placeholder:text-[#9ca3af]">
            <option value="">Select a category</option>
            {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
          <button onClick={() => navigate('/chef-my-recipes')} className="btn-outline" style={{ padding: '0.625rem 1.5rem' }}>
            Cancel
          </button>
          <button onClick={handleSubmit} disabled={saving} className="inline-flex items-center justify-center gap-[0.4rem] bg-[#ea580c] text-white p-[0.625rem_1.25rem] rounded-lg text-[0.875rem] font-semibold border-none cursor-pointer transition-all hover:bg-[#c2410c] no-underline" style={{ padding: '0.625rem 1.5rem', opacity: saving ? 0.7 : 1 }}>
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </div>
    </main>
  </div>
  );
};

export default ChefEditRecipe;
