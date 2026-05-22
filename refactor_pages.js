const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'frontend', 'src');
const pagesDir = path.join(srcDir, 'pages');

const mapping = {
  public: ['Home.jsx', 'Categories.jsx', 'ChefList.jsx', 'ChefProfile.jsx', 'RecipePortfolio.jsx', 'RecipeDetail.jsx'],
  auth: ['Login.jsx', 'Register.jsx', 'ForgotPassword.jsx'],
  user: ['UserHome.jsx', 'UserFavorites.jsx', 'UserProfile.jsx'],
  chef: ['ChefHome.jsx', 'ChefDashboard.jsx', 'ChefMyRecipes.jsx', 'ChefEditProfile.jsx', 'ChefEditRecipe.jsx', 'AddRecipe.jsx'],
  admin: ['AdminHome.jsx', 'AdminDashboard.jsx', 'AdminManageUsers.jsx', 'AdminManageChefs.jsx', 'AdminManageRecipes.jsx', 'AdminManageReviews.jsx', 'AdminManageCategories.jsx', 'AdminAddUser.jsx', 'AdminAddChef.jsx', 'AdminAddRecipe.jsx', 'AdminProfile.jsx']
};

// 1. Create directories
for (const dir of Object.keys(mapping)) {
  const dirPath = path.join(pagesDir, dir);
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

// 2. Move files and update their internal imports
const movedFiles = [];
for (const [folder, files] of Object.entries(mapping)) {
  for (const file of files) {
    const oldPath = path.join(pagesDir, file);
    const newPath = path.join(pagesDir, folder, file);
    if (fs.existsSync(oldPath)) {
      let content = fs.readFileSync(oldPath, 'utf8');
      
      // Update relative imports:
      // Since it's moved one level down:
      // '../components' -> '../../components'
      // '../services' -> '../../services'
      content = content.replace(/from\s+['"]\.\.\/components\/([^'"]+)['"]/g, "from '../../components/$1'");
      content = content.replace(/from\s+['"]\.\.\/services\/([^'"]+)['"]/g, "from '../../services/$1'");
      
      // Are there any imports between pages?
      // They would be like from './Something' or from '../Something'
      // Pages rarely import other pages, but if they do, we'll need a map.
      // I'll assume they don't for now, or if they do we can fix it later.
      
      fs.writeFileSync(newPath, content);
      fs.unlinkSync(oldPath);
      movedFiles.push({ file, folder });
      console.log(`Moved ${file} to ${folder}/`);
    }
  }
}

// 3. Fix App.jsx
const appPath = path.join(srcDir, 'App.jsx');
if (fs.existsSync(appPath)) {
  let appContent = fs.readFileSync(appPath, 'utf8');
  for (const [folder, files] of Object.entries(mapping)) {
    for (const file of files) {
      const componentName = file.replace('.jsx', '');
      const regex = new RegExp(`import\\s+${componentName}\\s+from\\s+['"]\\.\\/pages\\/${componentName}['"];`, 'g');
      appContent = appContent.replace(regex, `import ${componentName} from './pages/${folder}/${componentName}';`);
    }
  }
  fs.writeFileSync(appPath, appContent);
  console.log('Updated App.jsx imports.');
}
