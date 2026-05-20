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
      if (file.endsWith('.tsx') || file.endsWith('.ts')) {
        results.push(file);
      }
    }
  });
  return results;
};

const files = walk('./src');

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');

  // Hex / RGBA / Colors
  content = content.replace(/\[#E07BB2\]/g, 'yellow-400');
  content = content.replace(/rgba\(224,123,178/g, 'rgba(250,204,21');
  
  // Backgrounds
  content = content.replace(/bg-gray-50/g, 'bg-[#0a0a0a]');
  
  content = content.replace(/bg-white([^/a-zA-Z0-9_-])/g, 'TMP_BG_BLACK$1');
  content = content.replace(/bg-gray-900/g, 'bg-white');
  content = content.replace(/bg-black\/(5|10|20)/g, 'bg-white/$1');
  content = content.replace(/TMP_BG_BLACK/g, 'bg-black');

  // Texts
  content = content.replace(/text-gray-900/g, 'TMP_TEXT_WHITE');
  content = content.replace(/text-white/g, 'text-black');
  content = content.replace(/TMP_TEXT_WHITE/g, 'text-white');

  content = content.replace(/text-gray-700/g, 'text-gray-300');
  content = content.replace(/text-gray-600/g, 'text-gray-400');

  // Borders
  content = content.replace(/border-black/g, 'TMP_BORDER_WHITE');
  content = content.replace(/border-white/g, 'border-black');
  content = content.replace(/TMP_BORDER_WHITE/g, 'border-white');

  // Shadows
  // We need to restore drop shadows shadow-[10px_10px_0px_rgba(255,255,255,1)] which became rgba(0,0,0,1)
  content = content.replace(/rgba\(0,0,0/g, 'rgba(255,255,255');
  
  // Selection
  content = content.replace(/selection:text-white/g, 'selection:text-black');

  fs.writeFileSync(file, content, 'utf8');
});

console.log('Restoration for tsx complete');
