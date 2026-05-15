const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: "new" });
  const page = await browser.newPage();
  
  page.on('console', msg => {
    if (msg.type() === 'error' || msg.type() === 'warning') {
      console.log(`[${msg.type().toUpperCase()}] ${msg.text()}`);
    }
  });
  
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle0' });
  
  // Wait a bit for Next.js to show the dev overlay
  await new Promise(r => setTimeout(r, 2000));
  
  const text = await page.evaluate(() => {
    return document.body.innerText;
  });
  console.log("BODY TEXT:", text.substring(0, 500));
  
  await browser.close();
})();
