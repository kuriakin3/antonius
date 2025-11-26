const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  // English page
  await page.goto('file://' + __dirname + '/Tu-Proyecto/index.html');
  await page.screenshot({ path: 'screenshot-en.png' });

  // Spanish page
  await page.goto('file://' + __dirname + '/Tu-Proyecto/es/index.html');
  await page.screenshot({ path: 'screenshot-es.png' });

  await browser.close();
})();
