const fs = require('fs');
const path = require('path');

const walk = (dir) => {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) { 
      results = results.concat(walk(file));
    } else { 
      if (file.endsWith('.tsx') || file.endsWith('.ts') || file.endsWith('.css')) {
        results.push(file);
      }
    }
  });
  return results;
};

const files = walk('./src');

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');

  // Replace colors taking care of the swaps
  // yellow-400 -> [#E07BB2]
  content = content.replace(/yellow-400/g, '[#E07BB2]');
  content = content.replace(/yellow-600/g, '[#E07BB2]');
  content = content.replace(/rgba\(250,\s*204,\s*21/g, 'rgba(224,123,178');
  content = content.replace(/rgba\(250,204,21/g, 'rgba(224,123,178');
  
  // bg-black -> bg-white
  content = content.replace(/bg-black/g, 'TMP_BG_WHITE');
  // bg-white -> bg-gray-900 (for elements that were white on dark background)
  content = content.replace(/bg-white([^/a-zA-Z0-9_-])/g, 'bg-gray-900$1');
  content = content.replace(/bg-white\/(5|10|20)/g, 'bg-black/$1');
  content = content.replace(/TMP_BG_WHITE/g, 'bg-white');

  // bg-[#0a0a0a] -> bg-gray-50
  content = content.replace(/bg-\[#0a0a0a\]/g, 'bg-gray-50');

  // text-white -> text-gray-900
  content = content.replace(/text-white/g, 'TMP_TEXT_GRAY_900');
  content = content.replace(/text-black/g, 'text-white');
  content = content.replace(/TMP_TEXT_GRAY_900/g, 'text-gray-900');

  // borders
  content = content.replace(/border-white/g, 'TMP_BORDER_BLACK');
  content = content.replace(/border-black/g, 'border-white');
  content = content.replace(/TMP_BORDER_BLACK/g, 'border-black');

  // text-gray-300, 400 -> text-gray-700, 600
  content = content.replace(/text-gray-300/g, 'text-gray-700');
  content = content.replace(/text-gray-400/g, 'text-gray-600');

  // Shadows: rgba(255,255,255,1) -> rgba(0,0,0,1)
  content = content.replace(/rgba\(255,255,255/g, 'rgba(0,0,0');
  // text-shadow-white class in css -> text-shadow-black
  content = content.replace(/text-shadow-white/g, 'text-shadow-black');

  // selection:bg-yellow-400 / selection:text-black -> selection:text-white
  content = content.replace(/selection:text-black/g, 'selection:text-white');

  fs.writeFileSync(file, content, 'utf8');
});

console.log('Done replacement');
