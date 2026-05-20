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

  // Fix Navbar
  if (file.includes('Navbar.tsx')) {
    content = content.replace(/hover:text-black/g, 'hover:text-white');
    content = content.replace(/className="md:hidden text-black"/g, 'className="md:hidden text-white"');
    content = content.replace(/className="text-3xl font-gta text-black/g, 'className="text-3xl font-gta text-white');
  }

  // Fix Contact
  if (file.includes('Contact.tsx')) {
    content = content.replace(/bg-white\/50/g, 'bg-black/50');
    content = content.replace(/border-black\/10/g, 'border-white/10');
    content = content.replace(/text-black font-bold uppercase tracking-widest text-xs focus:border-yellow-400/g, 'text-white font-bold uppercase tracking-widest text-xs focus:border-yellow-400');
    content = content.replace(/text-xl font-black uppercase text-black/g, 'text-xl font-black uppercase text-white');
    content = content.replace(/hover:bg-black hover:scale/g, 'hover:bg-white hover:scale');
  }
  
  // Fix Footer
  if (file.includes('Footer.tsx')) {
    content = content.replace(/border-black\/10/g, 'border-white/10');
    content = content.replace(/text-gray-400 hover:bg-yellow-400 hover:text-black/g, 'text-gray-400 hover:bg-yellow-400 hover:text-black');
    content = content.replace(/bg-yellow-400 flex items-center justify-center text-black hover:bg-black/g, 'bg-yellow-400 flex items-center justify-center text-black hover:bg-white');
  }

  // Fix Hero
  if (file.includes('Hero.tsx')) {
    content = content.replace(/bg-white text-black/g, 'bg-white text-black');
    content = content.replace(/hover:bg-black hover:scale-105 active:scale-95 shadow-\[8px_8px_0px_rgba\(255,255,255,1\)\]/g, 'hover:bg-white hover:scale-105 active:scale-95 shadow-[8px_8px_0px_rgba(255,255,255,1)]');
    content = content.replace(/border-4 border-white text-black font-gta text-xl -skew-x-12 transition-all hover:bg-black hover:text-black/g, 'border-4 border-white text-white font-gta text-xl -skew-x-12 transition-all hover:bg-white hover:text-black');
  }
  
  // Fix LoadingScreen
  if (file.includes('LoadingScreen.tsx')) {
    content = content.replace(/hover:bg-black hover:scale-105/g, 'hover:bg-white hover:scale-105');
  }

  // Fix About
  if (file.includes('About.tsx')) {
    content = content.replace(/text-lg font-gta text-black/g, 'text-lg font-gta text-white');
    content = content.replace(/bg-white\/10 hover:bg-black hover:text-black transition-all font-bold uppercase tracking-widest text-xs border border-black\/20/g, 'bg-white/10 hover:bg-white hover:text-black transition-all font-bold uppercase tracking-widest text-xs border border-white/20');
  }
  
  // Fix Skills
  if (file.includes('Skills.tsx')) {
    content = content.replace(/bg-white\/5 border border-white\/10 text-black/g, 'bg-white/5 border border-white/10 text-white');
  }
  
  // Fix Projects
  if (file.includes('Projects.tsx')) {
    content = content.replace(/hover:text-black transition-colors/g, 'hover:text-white transition-colors');
  }
  
  // CustomCursor
  if (file.includes('CustomCursor.tsx')) {
    content = content.replace(/text-black font-gta text-\[10px\] uppercase tracking-widest/g, 'text-black font-gta text-[10px] uppercase tracking-widest');
  }
  
  // GtaLogo
  if (file.includes('GtaLogo.tsx')) {
    content = content.replace(/text-black lowercase/g, 'text-white lowercase');
  }

  // Education
  if (file.includes('Education.tsx')) {
    content = content.replace(/bg-yellow-400 text-black font-black uppercase/g, 'bg-yellow-400 text-black font-black uppercase'); 
    // it was already fine
  }

  fs.writeFileSync(file, content, 'utf8');
});
console.log("Done");
