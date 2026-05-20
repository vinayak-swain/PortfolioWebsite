const fs = require('fs');
const path = require('path');

const walk = (dir) => {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    file = path.join(dir, file);
    if (fs.statSync(file).isDirectory()) { 
      results = results.concat(walk(file));
    } else { 
      if (file.endsWith('.tsx') || file.endsWith('.ts') || file.endsWith('.css') || file.endsWith('.json')) {
        results.push(file);
      }
    }
  });
  return results;
};

const files = walk('./src');
if (fs.existsSync('./index.html')) files.push('./index.html');

files.forEach(file => {
  if(!fs.existsSync(file)) return;
  let content = fs.readFileSync(file, 'utf8');

  // Replace text colors
  content = content.replace(/text-yellow-400/g, 'text-[#E87DC0]');
  content = content.replace(/text-yellow-500/g, 'text-[#E87DC0]');
  content = content.replace(/text-yellow-600/g, 'text-[#E87DC0]');
  content = content.replace(/text-yellow-300/g, 'text-[#E87DC0]');
  
  // Replace backgrounds
  content = content.replace(/bg-yellow-400([^/])/g, 'bg-[#E87DC0]$1');
  content = content.replace(/bg-yellow-500([^/])/g, 'bg-[#E87DC0]$1');
  
  // Replace backgrounds with opacity (e.g., bg-yellow-400/10)
  content = content.replace(/bg-yellow-400\/(\d+)/g, 'bg-[#E87DC0]/$1');
  content = content.replace(/bg-yellow-500\/(\d+)/g, 'bg-[#E87DC0]/$1');
  
  // Replace borders
  content = content.replace(/border-yellow-400([^/])/g, 'border-[#E87DC0]$1');
  content = content.replace(/border-yellow-400\/(\d+)/g, 'border-[#E87DC0]/$1');
  content = content.replace(/border-yellow-500([^/])/g, 'border-[#E87DC0]$1');
  content = content.replace(/border-yellow-500\/(\d+)/g, 'border-[#E87DC0]/$1');
  content = content.replace(/border-t-yellow-400/g, 'border-t-[#E87DC0]');
  content = content.replace(/border-b-yellow-400/g, 'border-b-[#E87DC0]');
  content = content.replace(/border-l-yellow-400/g, 'border-l-[#E87DC0]');
  content = content.replace(/border-r-yellow-400/g, 'border-r-[#E87DC0]');
  
  // Replace gradients
  content = content.replace(/from-yellow-400([^/])/g, 'from-[#E87DC0]$1');
  content = content.replace(/from-yellow-400\/(\d+)/g, 'from-[#E87DC0]/$1');
  content = content.replace(/from-yellow-600([^/])/g, 'from-[#E87DC0]$1');
  content = content.replace(/to-yellow-400([^/])/g, 'to-[#E87DC0]$1');
  
  // Replace exact hex string
  content = content.replace(/#FFD700/gi, '#E87DC0');
  content = content.replace(/#FFFF00/gi, '#E87DC0');
  content = content.replace(/#FFC107/gi, '#E87DC0');
  content = content.replace(/#F59E0B/gi, '#E87DC0');
  content = content.replace(/#EAB308/gi, '#E87DC0');
  content = content.replace(/#FBBF24/gi, '#E87DC0');
  
  // Replace RGBA logic (handling spacing)
  content = content.replace(/rgba\(250,\s*204,\s*21/g, 'rgba(232, 125, 192');
  content = content.replace(/rgba\(250,204,21/g, 'rgba(232, 125, 192');
  
  // Special selections
  content = content.replace(/selection:bg-yellow-400/g, 'selection:bg-[#E87DC0]');
  content = content.replace(/selection:bg-yellow-500/g, 'selection:bg-[#E87DC0]');

  fs.writeFileSync(file, content, 'utf8');
});

console.log("Done pink replacement");
