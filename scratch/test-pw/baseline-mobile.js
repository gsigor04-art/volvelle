const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 402, height: 874 } });

  await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);

  await page.screenshot({ path: '/Users/igorsilva/.gemini/antigravity/brain/8dad1423-5a9d-4aa9-8f99-7cc9c006db32/mobile-before.png', fullPage: true });
  console.log('Baseline screenshot saved.');

  await browser.close();
})();
