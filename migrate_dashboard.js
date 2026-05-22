const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'frontend', 'src');

const classMap = {
  'dashboard-layout': 'flex min-h-screen bg-[#f5f5f5]',
  'dashboard-main': 'flex-1 p-[1.75rem_2.5rem] bg-[#f5f5f5] min-w-0',
  'dashboard-page-title': 'text-[1.875rem] font-bold tracking-[-0.025em] text-[#111827] m-0',
  'dashboard-panel': 'bg-white rounded-[10px] p-6 border border-[#e5e7eb] shadow-[0_1px_3px_0_rgba(0,0,0,0.05)]',
  'dashboard-panel-header': 'flex justify-between items-center mb-4',
  'form-group': 'mb-[1.125rem]',
  'form-control': 'w-full p-[0.5rem_0.75rem] border border-[#d1d5db] rounded-md text-[0.875rem] text-[#111827] bg-white transition-colors focus:outline-none focus:border-[#f97316] focus:ring-2 focus:ring-[#f97316]/10 placeholder:text-[#9ca3af]',
  'btn-primary': 'inline-flex items-center justify-center gap-[0.4rem] bg-[#ea580c] text-white p-[0.625rem_1.25rem] rounded-lg text-[0.875rem] font-semibold border-none cursor-pointer transition-all hover:bg-[#c2410c] no-underline',
  'btn-cancel': 'inline-flex items-center justify-center gap-[0.4rem] bg-white text-[#374151] p-[0.625rem_1.25rem] rounded-lg text-[0.875rem] font-medium border border-[#d1d5db] cursor-pointer transition-all hover:bg-[#f9fafb] no-underline',
  'search-bar-sm': 'flex items-center gap-[0.4rem] bg-white border border-[#e5e7eb] p-[0.375rem_0.75rem] rounded-lg',
  'admin-table-container': 'overflow-x-auto',
  'admin-table': 'w-full border-collapse text-left',
  'btn-icon approve': 'bg-transparent border-none cursor-pointer p-[0.3rem] rounded flex items-center justify-center transition-colors text-[#22c55e] hover:bg-[#dcfce7]',
  'btn-icon reject': 'bg-transparent border-none cursor-pointer p-[0.3rem] rounded flex items-center justify-center transition-colors text-[#ef4444] hover:bg-[#fef2f2]',
  'btn-icon edit': 'bg-transparent border-none cursor-pointer p-[0.3rem] rounded flex items-center justify-center transition-colors text-[#6b7280] hover:bg-[#f3f4f6]',
  'btn-icon view': 'bg-transparent border-none cursor-pointer p-[0.3rem] rounded flex items-center justify-center transition-colors text-[#6b7280] hover:bg-[#f3f4f6]',
  'btn-icon delete': 'bg-transparent border-none cursor-pointer p-[0.3rem] rounded flex items-center justify-center transition-colors text-[#ef4444] hover:bg-[#fef2f2]',
  'filter-tabs': 'flex border-b-2 border-[#e5e7eb] mb-5',
  'filter-tab active': 'p-[0.5rem_1rem] text-[0.875rem] font-medium cursor-pointer border-none bg-transparent flex items-center gap-[0.4rem] border-b-2 -mb-[2px] text-[#ea580c] border-[#ea580c]',
  'filter-tab': 'p-[0.5rem_1rem] text-[0.875rem] font-medium cursor-pointer border-none bg-transparent flex items-center gap-[0.4rem] border-b-2 border-transparent -mb-[2px] text-[#6b7280]',
  'tab-badge': 'bg-[#ea580c] text-white text-[0.65rem] font-bold p-[0.1rem_0.4rem] rounded-full',
  'badge badge-green': 'inline-block p-[0.2rem_0.65rem] rounded-full text-[0.75rem] font-medium bg-[#dcfce7] text-[#166534]',
  'badge badge-yellow': 'inline-block p-[0.2rem_0.65rem] rounded-full text-[0.75rem] font-medium bg-[#fef9c3] text-[#713f12]',
  'badge badge-red': 'inline-block p-[0.2rem_0.65rem] rounded-full text-[0.75rem] font-medium bg-[#fee2e2] text-[#991b1b]',
  'badge badge-orange': 'inline-block p-[0.2rem_0.65rem] rounded-full text-[0.75rem] font-semibold bg-[#fff7ed] text-[#ea580c]',
  'badge': 'inline-block p-[0.2rem_0.65rem] rounded-full text-[0.75rem] font-medium',
  'upload-box': 'border-[1.5px] border-dashed border-[#d1d5db] rounded-lg p-[2rem_1.5rem] flex flex-col items-center justify-center text-center bg-[#f9fafb] cursor-pointer relative transition-colors hover:border-[#f97316]',
  'upload-icon': 'text-[#f97316] mb-[0.5rem]',
  'avatar-row': 'flex items-center gap-[0.75rem]',
  'avatar-sm': 'w-[36px] h-[36px] rounded-full object-cover shrink-0',
  'recent-recipe-item': 'flex items-center gap-[0.75rem] py-[0.625rem] border-b border-[#f3f4f6] last:border-none',
  'recent-recipe-img': 'w-[40px] h-[40px] rounded-md object-cover shrink-0',
  'recent-recipe-info': 'flex-1',
  'info-banner': 'bg-[#eff6ff] border border-[#bfdbfe] rounded-lg p-[0.75rem_1rem] flex items-center gap-[0.5rem] text-[0.8125rem] text-[#1d4ed8] mb-[1.25rem]',
  'w-full': 'w-full',
  'flex': 'flex',
  'flex-col': 'flex-col',
  'items-center': 'items-center',
  'justify-between': 'justify-between',
  'gap-2': 'gap-2',
  'gap-3': 'gap-[0.75rem]',
  'gap-4': 'gap-4',
  'gap-6': 'gap-6',
  'mt-1': 'mt-1',
  'mt-2': 'mt-2',
  'mt-3': 'mt-3',
  'mt-4': 'mt-4',
  'mb-2': 'mb-2',
  'mb-4': 'mb-4',
  'mb-6': 'mb-6',
  'text-sm': 'text-sm',
  'text-xs': 'text-xs',
  'text-muted': 'text-[#6b7280]',
  'font-medium': 'font-medium',
  'font-semibold': 'font-semibold',
  'font-bold': 'font-bold',
  'text-primary': 'text-[#ea580c]',
  'grid-2col': 'grid grid-cols-2 gap-4',
  'stars-row': 'flex items-center gap-[0.15rem] text-[#f97316]'
};

function processFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  let originalContent = content;

  // Remove import
  content = content.replace(/import\s+['"]\.\/?Dashboard\.css['"];?\n?/g, '');
  content = content.replace(/import\s+['"]\.\.\/pages\/Dashboard\.css['"];?\n?/g, '');

  // Replace classNames
  Object.keys(classMap).sort((a, b) => b.length - a.length).forEach(cls => {
    // We only replace exact matches in className="..."
    const regex = new RegExp(`className=["']([^"']*)?\\b${cls}\\b([^"']*)?["']`, 'g');
    content = content.replace(regex, (match, before, after) => {
      // Avoid replacing if it's already a tailwind class (very naive check, but good enough since our tails don't match exactly)
      // Actually, replace the word `cls` with `classMap[cls]`
      let newClasses = `${before || ''}${classMap[cls]}${after || ''}`.trim().replace(/\s+/g, ' ');
      return `className="${newClasses}"`;
    });
  });

  // Specifically target SearchBar sm inputs
  content = content.replace(/<input([^>]*?)placeholder="Search([^"]*)"([^>]*?)\/>/g, (match, p1, p2, p3) => {
    if (match.includes('bg-transparent')) return match; // already handled
    return `<input${p1}placeholder="Search${p2}"${p3} className="bg-transparent border-none outline-none text-[0.8125rem] text-[#374151] w-[160px] placeholder:text-[#9ca3af]" />`;
  });

  // Table header TH replacement
  content = content.replace(/<th>/g, '<th className="p-[0.625rem_1rem] border-b border-[#e5e7eb] text-[#6b7280] font-medium text-[0.8125rem] bg-transparent">');
  content = content.replace(/<th style={{([^}]*)}}>/g, '<th style={{$1}} className="p-[0.625rem_1rem] border-b border-[#e5e7eb] text-[#6b7280] font-medium text-[0.8125rem] bg-transparent">');

  // Table data TD replacement
  content = content.replace(/<td>/g, '<td className="p-[0.75rem_1rem] border-b border-[#f3f4f6] text-[#374151] text-[0.875rem] align-middle group-last:border-0">');
  content = content.replace(/<td colSpan="([^"]*)">/g, '<td colSpan="$1" className="p-[0.75rem_1rem] border-b border-[#f3f4f6] text-[#374151] text-[0.875rem] align-middle group-last:border-0">');
  content = content.replace(/<td colSpan="([^"]*)" className="([^"]*)">/g, '<td colSpan="$1" className="$2 p-[0.75rem_1rem] border-b border-[#f3f4f6] text-[#374151] text-[0.875rem] align-middle group-last:border-0">');
  content = content.replace(/<td style={{([^}]*)}}>/g, '<td style={{$1}} className="p-[0.75rem_1rem] border-b border-[#f3f4f6] text-[#374151] text-[0.875rem] align-middle group-last:border-0">');
  content = content.replace(/<tr([^>]*)>/g, (match, p1) => {
    if(match.includes('className=')) return match;
    return `<tr${p1} className="group hover:bg-[#fafafa] transition-colors">`;
  });

  if (content !== originalContent) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Updated ${filePath}`);
  }
}

function traverse(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      traverse(fullPath);
    } else if (fullPath.endsWith('.jsx')) {
      processFile(fullPath);
    }
  }
}

traverse(srcDir);
