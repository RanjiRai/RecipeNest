import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronLeft, Heart, Share2, Printer, Clock, Users, Flame, Tag, Star } from 'lucide-react';
import { getRecipe } from '../../services/recipeService';
import { getReviewsByRecipe, createReview } from '../../services/reviewService';
import { getImageUrl } from '../../services/api';

const RecipeDetail = () => {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newReview, setNewReview] = useState({ rating: 5, comment: '' });

  useEffect(() => {
    Promise.all([
      getRecipe(id),
      getReviewsByRecipe(id)
    ]).then(([recipeData, reviewsData]) => {
      if(recipeData) {
        setRecipe({
          ...recipeData,
          image: getImageUrl(recipeData.imageUrl) || 'https://images.unsplash.com/photo-1495195129352-aec3297a992e?q=80&w=2070&auto=format&fit=crop',
          tags: ['Recipe'],
          time: `${recipeData.cookTimeMinutes} min`,
          servings: `${recipeData.servings}`,
          calories: 'N/A'
        });
      }
      setReviews(reviewsData || []);
    }).catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  const handleReviewSubmit = async () => {
    try {
      await createReview({ recipeId: parseInt(id), rating: newReview.rating, comment: newReview.comment });
      const newReviews = await getReviewsByRecipe(id);
      setReviews(newReviews || []);
      setNewReview({ rating: 5, comment: '' });
    } catch (err) {
      alert('Failed to post review');
    }
  };

  const handleShare = async () => {
    const shareData = {
      title: recipe.title,
      text: recipe.description,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.error('Error sharing:', err);
      }
    } else {
      try {
        await navigator.clipboard.writeText(window.location.href);
        alert('Recipe link copied to clipboard!');
      } catch (err) {
        console.error('Error copying to clipboard:', err);
      }
    }
  };

  const handlePrint = () => {
    window.print();
  };

  if (loading) return <div className="max-w-7xl mx-auto px-6 w-full py-24 text-center">Loading...</div>;
  if (!recipe) return <div className="max-w-7xl mx-auto px-6 w-full py-24 text-center">Recipe not found</div>;

  const ingredientsList = (recipe.ingredients || '').split('\n').filter(i => i.trim());
  const stepsList = (recipe.cookingSteps || '').split('\n').filter(s => s.trim());

  return (
    <div className="pt-8 pb-24 px-6 max-w-7xl mx-auto">
      <Link to="/recipes" className="inline-flex items-center gap-1 text-[#6b7280] font-medium mb-6 transition-colors duration-200 hover:text-[#111827]">
        <ChevronLeft size={16} /> Back to Recipes
      </Link>

      <div className="relative h-[450px] rounded-2xl overflow-hidden -mb-[60px] z-[1] shadow-lg">
        <img src={recipe.image} alt={recipe.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.1),rgba(0,0,0,0.8))]"></div>
        <div className="absolute bottom-0 left-0 right-0 p-6 pb-20 md:p-12 md:pb-28 text-white">
          <div className="flex gap-2 mb-4">
            {recipe.tags.map((tag, i) => (
              <span key={i} className="bg-white/20 backdrop-blur-[4px] py-1 px-3 rounded-full text-[0.85rem] font-medium">{tag}</span>
            ))}
          </div>
          <h1 className="text-[2rem] lg:text-[3rem] font-bold mb-2">{recipe.title}</h1>
          <p className="text-[1.1rem] opacity-90">by <span className="text-[#ea580c]">{recipe.chefName}</span></p>
        </div>
      </div>

      <div className="relative z-[2] bg-white rounded-2xl shadow-xl mx-0 lg:mx-12 mb-16 border border-[#e5e7eb]">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center items-start p-6 lg:p-[1.5rem_2rem] border-b border-[#e5e7eb] flex-wrap gap-4">
          <div className="flex items-center gap-4">
            <Clock className="text-[#ea580c] bg-[#fff7ed] p-2 rounded-full w-[40px] h-[40px]" size={24} />
            <div>
              <div className="text-[0.75rem] text-[#6b7280] font-semibold tracking-[0.05em]">TIME</div>
              <div className="font-semibold text-[#111827]">{recipe.time}</div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Users className="text-[#ea580c] bg-[#fff7ed] p-2 rounded-full w-[40px] h-[40px]" size={24} />
            <div>
              <div className="text-[0.75rem] text-[#6b7280] font-semibold tracking-[0.05em]">SERVINGS</div>
              <div className="font-semibold text-[#111827]">{recipe.servings} pp</div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Flame className="text-[#ea580c] bg-[#fff7ed] p-2 rounded-full w-[40px] h-[40px]" size={24} />
            <div>
              <div className="text-[0.75rem] text-[#6b7280] font-semibold tracking-[0.05em]">CALORIES</div>
              <div className="font-semibold text-[#111827]">{recipe.calories}</div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Tag className="text-[#ea580c] bg-[#fff7ed] p-2 rounded-full w-[40px] h-[40px]" size={24} />
            <div>
              <div className="text-[0.75rem] text-[#6b7280] font-semibold tracking-[0.05em]">CATEGORY</div>
              <div className="font-semibold text-[#111827]">{recipe.categoryName}</div>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="w-[40px] h-[40px] rounded-lg border border-[#e5e7eb] flex items-center justify-center text-[#6b7280] transition-all duration-200 hover:text-[#111827] hover:bg-[#f3f4f6]"><Heart size={20} /></button>
            <button onClick={handleShare} className="w-[40px] h-[40px] rounded-lg border border-[#e5e7eb] flex items-center justify-center text-[#6b7280] transition-all duration-200 hover:text-[#111827] hover:bg-[#f3f4f6]"><Share2 size={20} /></button>
            <button onClick={handlePrint} className="w-[40px] h-[40px] rounded-lg border border-[#e5e7eb] flex items-center justify-center text-[#6b7280] transition-all duration-200 hover:text-[#111827] hover:bg-[#f3f4f6]"><Printer size={20} /></button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-12 p-6 lg:p-12">
          <div>
            <h2 className="text-[1.5rem] mb-6 text-[#111827] font-bold">Ingredients</h2>
            <ul className="list-none m-0 p-0">
              {ingredientsList.map((ing, i) => (
                <li key={i} className="p-4 bg-[#f9fafb] mb-2 rounded-lg flex items-center gap-4">
                  <span className="w-[8px] h-[8px] bg-[#ea580c] rounded-full shrink-0"></span> {ing}
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h2 className="text-[1.5rem] mb-6 text-[#111827] font-bold">Instructions</h2>
            <ol className="list-none m-0 p-0">
              {stepsList.map((step, i) => (
                <li key={i} className="flex gap-6 mb-6">
                  <span className="w-[32px] h-[32px] bg-[#fff7ed] text-[#ea580c] font-semibold rounded-full flex items-center justify-center shrink-0">{i + 1}</span>
                  <p className="pt-1 leading-[1.6]">{step}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>

    <div className="mx-0 lg:mx-12">
        <h2 className="text-2xl mb-10 font-bold text-[#111827]">Reviews & Ratings <span className="text-[#6b7280] font-normal text-lg ml-2">({reviews.length})</span></h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-12">
          <div className="bg-[#f9fafb] p-8 rounded-2xl border border-[#e5e7eb] h-fit sticky top-24">
            <h3 className="mb-6 text-[1.25rem] font-semibold">Leave a Review</h3>
            <div className="mb-4">
              <span className="text-[#374151] font-medium text-[0.9rem] block mb-1">Rating</span>
              <div className="flex gap-1 mt-2">
                {[1, 2, 3, 4, 5].map(star => (
                  <Star 
                    key={star} 
                    size={28} 
                    className={`${star <= newReview.rating ? 'text-[#f59e0b]' : 'text-[#d1d5db]'} cursor-pointer transition-all hover:scale-110`} 
                    fill={star <= newReview.rating ? "currentColor" : "none"} 
                    onClick={() => setNewReview({...newReview, rating: star})}
                  />
                ))}
              </div>
            </div>
            <div className="mb-6 mt-2">
              <span className="text-[#374151] font-bold text-sm block mb-2">Comment</span>
              <textarea 
                value={newReview.comment}
                onChange={e => setNewReview({...newReview, comment: e.target.value})}
                placeholder="Share your thoughts about this recipe..." 
                className="w-full p-4 border border-[#e5e7eb] rounded-xl text-base transition-all focus:outline-none focus:border-[#ea580c] focus:ring-4 focus:ring-[#ea580c]/5" 
                rows="5"
              ></textarea>
            </div>
            <button onClick={handleReviewSubmit} className="inline-flex items-center justify-center gap-2 bg-[#ea580c] text-white p-4 rounded-xl text-base font-bold border-none cursor-pointer transition-all hover:bg-[#c2410c] hover:-translate-y-1 shadow-lg hover:shadow-[#ea580c]/20 w-full mt-2">Post Review</button>
          </div>
          
          <div>
            {reviews.map(review => (
              <div key={review.id} className="bg-white p-6 rounded-[10px] border border-[#e5e7eb] mb-4">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex gap-4 items-center">
                    <div className="w-[40px] h-[40px] bg-[#e5e7eb] rounded-full flex items-center justify-center font-semibold text-[#6b7280] shrink-0">{review.userName.charAt(0)}</div>
                    <div>
                      <h4 className="font-semibold text-[0.95rem]">{review.userName}</h4>
                      <span className="text-[0.8rem] text-[#6b7280]">{new Date(review.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map(star => (
                      <Star key={star} size={16} className={`${star <= review.rating ? 'text-[#f59e0b]' : 'text-[#d1d5db]'}`} fill={star <= review.rating ? "currentColor" : "none"} />
                    ))}
                  </div>
                </div>
                <p className="text-[#6b7280] leading-[1.6]">{review.comment}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipeDetail;
