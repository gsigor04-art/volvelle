const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const pageDesk = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  
  await pageDesk.goto('http://localhost:3000');
  await pageDesk.waitForTimeout(1000);
  
  const isCurrentlyReadingVisible = await pageDesk.evaluate(() => {
    const el = Array.from(document.querySelectorAll('div')).find(el => el.textContent === 'Currently reading');
    if (!el) return 'Not found';
    let current = el;
    while(current && current !== document.body) {
      if (window.getComputedStyle(current).display === 'none') return false;
      current = current.parentElement;
    }
    return true;
  });
  
  console.log('IS CURRENTLY READING VISIBLE (1440px):', isCurrentlyReadingVisible);
  await browser.close();
})();
