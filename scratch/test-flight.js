const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  
  const errors = [];
  page.on('console', msg => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
  
  const main = await page.$('main');
  const mainBox = await main.boundingBox();
  
  const hero = await page.$('section[data-section=\"hero\"]');
  const heroBox = await hero.boundingBox();
  
  const heroContainer = await hero.$('.mx-auto');
  const heroContainerBox = await heroContainer.boundingBox();
  
  console.log('MAIN BOX:', mainBox);
  console.log('HERO BOX:', heroBox);
  console.log('HERO CONTAINER BOX:', heroContainerBox);
  console.log('ERRORS:', JSON.stringify(errors, null, 2));
  
  await browser.close();
})();
