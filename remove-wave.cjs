const fs = require('fs');

const fixFile = (path) => {
  if (fs.existsSync(path)) {
    let content = fs.readFileSync(path, 'utf8');
    content = content.replace(/cursorText="WAVE"/g, '');
    content = content.replace(/cursorText="VIEW"/g, '');
    content = content.replace(/data-cursor-text="VIEW"/g, '');
    content = content.replace(/data-cursor-text="WAVE"/g, '');
    fs.writeFileSync(path, content, 'utf8');
  }
}

fixFile('./src/components/About.tsx');
fixFile('./src/components/Hero.tsx');
fixFile('./src/components/WaterImage.tsx');
fixFile('./src/components/Projects.tsx');
console.log("Wave text references removed");
