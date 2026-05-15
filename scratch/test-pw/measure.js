const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

  const errors = [];
  page.on('console', msg => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  page.on('pageerror', err => errors.push(`PAGEERROR: ${err.message}`));

  await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);

  const measurements = await page.evaluate(() => {
    const viewport = { width: window.innerWidth, height: window.innerHeight };

    const main = document.querySelector('main');
    const hero = document.querySelector('section[data-section="hero"]');
    const heroInner = hero?.querySelector('.mx-auto, [class*="max-w"]');
    const headline = hero?.querySelector('h1');

    const rect = (el) => {
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return {
        left: Math.round(r.left),
        right: Math.round(r.right),
        width: Math.round(r.width),
        leftMargin: Math.round(r.left),
        rightMargin: Math.round(window.innerWidth - r.right),
        offsetCenter: Math.round((r.left + r.right) / 2 - window.innerWidth / 2),
      };
    };

    return {
      viewport,
      main: rect(main),
      hero: rect(hero),
      heroInner: rect(heroInner),
      headline: rect(headline),
      mainStyles: main ? {
        display: getComputedStyle(main).display,
        marginLeft: getComputedStyle(main).marginLeft,
        marginRight: getComputedStyle(main).marginRight,
        position: getComputedStyle(main).position,
        left: getComputedStyle(main).left,
        transform: getComputedStyle(main).transform,
      } : null,
    };
  });

  console.log('VIEWPORT:', JSON.stringify(measurements.viewport));
  console.log('MAIN:', JSON.stringify(measurements.main, null, 2));
  console.log('MAIN STYLES:', JSON.stringify(measurements.mainStyles, null, 2));
  console.log('HERO:', JSON.stringify(measurements.hero, null, 2));
  console.log('HERO INNER:', JSON.stringify(measurements.heroInner, null, 2));
  console.log('HEADLINE:', JSON.stringify(measurements.headline, null, 2));
  console.log('CONSOLE ERRORS:', JSON.stringify(errors, null, 2));

  await page.screenshot({ path: 'desktop-1440.png', fullPage: true });
  console.log('Screenshot saved: desktop-1440.png');

  await browser.close();
})();
