const fs = require('fs');
const css = fs.readFileSync('.next/static/css/app/layout.css', 'utf8');
if (css.includes('mx-auto')) {
  console.log("mx-auto exists");
} else {
  console.log("mx-auto missing!");
}
