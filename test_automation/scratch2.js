const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.goto('https://www.pixelssuite.com/chat-translator', { waitUntil: 'networkidle' });
  
  await page.waitForTimeout(2000);
  
  const textareas = await page.$$('textarea');
  if (textareas.length >= 2) {
    // type using older API or locator
    await textareas[0].type('oyata kohomada?', { delay: 100 });
    await page.waitForTimeout(3000);
    const output = await textareas[1].inputValue();
    console.log('Output from type:', output);
  }
  
  const buttons = await page.$$eval('button', els => els.map(el => el.textContent.trim()));
  console.log('Buttons:', buttons);
  
  await browser.close();
})();
