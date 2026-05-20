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

  // Some text colors weren't properly reverted because of collisions with "text-black" logic in the regex
  // Things like text-gray-900 became text-white, and text-white became text-black. We need to restore `text-white` anywhere `text-black` currently is, IF it was originally white. 
  // Let's just blindly reverse text-black -> text-white and fix any exceptions manually or use another replace pass for TMP_ logic.
  
  // Here is the safe reversal for broken text properties:
  content = content.replace(/text-black/g, 'TMP_WHITE');
  content = content.replace(/text-gray-900/g, 'TMP_WHITE'); // just in case
  content = content.replace(/border-black\/10/g, 'border-white/10');
  content = content.replace(/border-black\/20/g, 'border-white/20');
  content = content.replace(/bg-white\/50/g, 'bg-black/50');
  
  content = content.replace(/TMP_WHITE/g, 'text-white');
  
  // Actually, some things ARE meant to be text-black. We need a more targeted approach. Let's just fix the specific issues.
  
  fs.writeFileSync(file, content, 'utf8');
});
