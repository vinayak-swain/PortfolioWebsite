const https = require('https');

https.get('https://www.1820productions.com/work/haggar-hidden-seams', (res) => {
  let data = '';
  res.on('data', (chunk) => data += chunk);
  res.on('end', () => {
    const cssLinks = data.match(/href="([^"]+\.css[^"]*)"/g);
    console.log(cssLinks);
  });
});
