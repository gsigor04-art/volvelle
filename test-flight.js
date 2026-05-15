const http = require('http');
http.get('http://localhost:3000', (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    // Write data to out.html
    const fs = require('fs');
    fs.writeFileSync('out.html', data);
    console.log("Written out.html, length:", data.length);
  });
});
