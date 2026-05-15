const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: "new" });
  const page = await browser.newPage();
  
  // Capture console messages for Next.js errors
  page.on('console', msg => console.log('BROWSER LOG:', msg.text()));
  page.on('pageerror', err => console.log('BROWSER ERROR:', err.message));

  await page.setViewport({ width: 1440, height: 900 });
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle0' });

  const layoutInfo = await page.evaluate(() => {
    const main = document.querySelector('main');
    const heroSection = main.querySelector('section');
    const mxAutoDiv = heroSection.querySelector('div.mx-auto');
    
    return {
      bodyRect: document.body.getBoundingClientRect(),
      mainRect: main.getBoundingClientRect(),
      heroRect: heroSection.getBoundingClientRect(),
      mxAutoRect: mxAutoDiv.getBoundingClientRect(),
      mxAutoStyles: {
        marginLeft: window.getComputedStyle(mxAutoDiv).marginLeft,
        marginRight: window.getComputedStyle(mxAutoDiv).marginRight,
        width: window.getComputedStyle(mxAutoDiv).width,
        display: window.getComputedStyle(mxAutoDiv).display
      },
      mainStyles: {
        display: window.getComputedStyle(main).display,
        justifyContent: window.getComputedStyle(main).justifyContent,
        alignItems: window.getComputedStyle(main).alignItems
      }
    };
  });

  console.log("LAYOUT INFO:", JSON.stringify(layoutInfo, null, 2));

  await browser.close();
})();
