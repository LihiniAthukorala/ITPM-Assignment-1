const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.goto('https://www.pixelssuite.com/chat-translator');
  
  // wait for the page to load
  await page.waitForTimeout(2000);
  
  // dump out text areas or inputs to find where to type Singlish
  const inputs = await page.$$eval('input, textarea', els => els.map(el => ({
    id: el.id, 
    placeholder: el.placeholder, 
    type: el.type,
    tagName: el.tagName
  })));
  
  console.log('Inputs found:', inputs);
  
  await browser.close();
})();
