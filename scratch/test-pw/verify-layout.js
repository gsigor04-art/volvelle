const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  
  // Test 1440px (Desktop)
  const pageDesk = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = [];
  pageDesk.on('console', msg => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  
  await pageDesk.goto('http://localhost:3000');
  await pageDesk.waitForTimeout(2000); // Wait for fonts and hydration
  
  const isCurrentlyReadingVisible = await pageDesk.evaluate(() => {
    const el = Array.from(document.querySelectorAll('div')).find(el => el.textContent === 'Currently reading');
    if (!el) return false;
    let current = el;
    while(current && current !== document.body) {
      if (window.getComputedStyle(current).display === 'none') return false;
      current = current.parentElement;
    }
    return true;
  });
  
  console.log('DESKTOP CONSOLE ERRORS:', errors);
  console.log('IS CURRENTLY READING VISIBLE (1440px):', isCurrentlyReadingVisible);
  
  await pageDesk.screenshot({ path: '/Users/igorsilva/Documents/ai-agency/igor-build/scratch/test-pw/final-desktop-1440.png', fullPage: true });

  // Test 402px (Mobile)
  const pageMob = await browser.newPage({ viewport: { width: 402, height: 800 } });
  await pageMob.goto('http://localhost:3000');
  await pageMob.waitForTimeout(1000);
  
  const isSectionFrameMarginVisible = await pageMob.evaluate(() => {
    const leftMargin = document.querySelector('.hidden.lg\\:block');
    return leftMargin ? window.getComputedStyle(leftMargin).display !== 'none' : false;
  });

  console.log('IS SIDE MARGIN VISIBLE (402px):', isSectionFrameMarginVisible);
  
  await pageMob.screenshot({ path: '/Users/igorsilva/Documents/ai-agency/igor-build/scratch/test-pw/final-mobile-402.png', fullPage: true });

  await browser.close();
})();
