export const dummyRecipes = [
  {
    id: '1',
    title: 'Classic Margherita Pizza',
    author: 'Chef Gordon',
    image: 'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?q=80&w=2070&auto=format&fit=crop',
    description: 'A simple yet delicious pizza with fresh basil, mozzarella, and tomato sauce.',
    category: 'Italian',
    tags: ['Italian', 'Vegetarian', 'Dinner'],
    time: '30m',
    servings: '2',
    calories: '800 kcal'
  },
  {
    id: '2',
    title: 'Creamy Mushroom Risotto',
    author: 'Chef Gordon',
    image: 'https://images.unsplash.com/photo-1476124369491-e7addf5db378?q=80&w=2070&auto=format&fit=crop',
    description: 'Rich and creamy Italian rice dish cooked with broth and mushrooms.',
    category: 'Italian',
    tags: ['Italian', 'Dinner', 'Comfort Food'],
    time: '45m',
    servings: '4',
    calories: '650 kcal'
  },
  {
    id: '3',
    title: 'Rustic Sourdough Bread',
    author: 'Baker Julia',
    image: 'https://images.unsplash.com/photo-1589367920969-19611eb0a5f2?q=80&w=2070&auto=format&fit=crop',
    description: 'Crispy crust and soft airy crumb, perfect for sandwiches or toast.',
    category: 'Baking',
    tags: ['Baking', 'Bread', 'Vegan'],
    time: '180m',
    servings: '12',
    calories: '200 kcal'
  },
  {
    id: '4',
    title: 'Avocado Toast with Poached Egg',
    author: 'Baker Julia',
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?q=80&w=2080&auto=format&fit=crop',
    description: 'A healthy and filling breakfast option.',
    category: 'Healthy',
    tags: ['Breakfast', 'Healthy', 'Quick'],
    time: '15m',
    servings: '1',
    calories: '350 kcal'
  }
];

export const dummyChefs = [
  {
    id: 'chef1',
    name: 'Chef Gordon',
    avatar: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?q=80&w=1968&auto=format&fit=crop',
    bio: 'Professional chef with 15 years of experience in French cuisine.',
  },
  {
    id: 'chef2',
    name: 'Baker Julia',
    avatar: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=80&w=1977&auto=format&fit=crop',
    bio: 'Pastry chef and sourdough enthusiast.',
  }
];

export const dummyCategories = [
  { name: 'Italian', count: 12, iconName: 'Pizza' },
  { name: 'Baking', count: 8, iconName: 'Croissant' },
  { name: 'Healthy', count: 15, iconName: 'Salad' },
  { name: 'Breakfast', count: 5, iconName: 'Coffee' },
  { name: 'Dinner', count: 20, iconName: 'Utensils' },
];
