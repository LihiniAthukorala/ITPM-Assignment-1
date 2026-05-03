const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const ExcelJS = require('exceljs');

const testCasesFile = path.join(__dirname, 'testCases.json');
const testCases = JSON.parse(fs.readFileSync(testCasesFile, 'utf8'));

(async () => {
  console.log('Starting Playwright tests for Chat Translator...');
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  
  await page.goto('https://www.pixelssuite.com/chat-translator', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(2000);

  const results = [];

  const textareas = await page.$$('textarea');
  if (textareas.length < 2) {
    console.error('Could not find textareas!');
    process.exit(1);
  }

  const transBtn = await page.$('button:has-text("Transliterate")');

  for (let i = 0; i < testCases.length; i++) {
    const tc = testCases[i];
    console.log(`Running test ${i + 1}/${testCases.length}: ${tc.tc_id}`);
    
    // Fill replaces existing content
    await textareas[0].fill(tc.input);
    
    // Click Transliterate
    if (transBtn) {
       await transBtn.click();
    } else {
       await page.click('button:has-text("Transliterate")');
    }
    
    // wait for result to populate
    await page.waitForTimeout(600);
    
    const actualOutput = await textareas[1].inputValue();
    
    results.push({
      ...tc,
      actualOutput: actualOutput || '[No Output]'
    });
  }

  await browser.close();
  console.log('Finished testing. Generating Excel report...');

  const workbook = new ExcelJS.Workbook();
  const sheet = workbook.addWorksheet('Test Cases');
  
  sheet.columns = [
    { header: 'TC ID', key: 'tc_id', width: 15 },
    { header: 'Input length', key: 'lengthType', width: 15 },
    { header: 'type', key: 'typeHeader', width: 15 },
    { header: 'Input', key: 'input', width: 40 },
    { header: 'Expected output', key: 'expected', width: 40 },
    { header: 'Actual output', key: 'actualOutput', width: 40 },
    { header: 'Status', key: 'status', width: 10 },
    { header: 'Singlish input types covered', key: 'type', width: 35 },
    { header: 'Evidence or rationale for the input type covered', key: 'rationale', width: 50 }
  ];

  results.forEach(res => {
    const isFail = res.actualOutput !== res.expected;
    const status = isFail ? 'Fail' : 'Pass';

    sheet.addRow({
      tc_id: res.tc_id,
      lengthType: res.lengthType,
      typeHeader: res.typeHeader || '-', 
      input: res.input,
      expected: res.expected,
      actualOutput: res.actualOutput,
      status: status,
      type: res.type,
      rationale: res.rationale
    });
  });

  const excelPath = path.join(__dirname, '..', 'Assignment 1 - Test cases.xlsx');
  await workbook.xlsx.writeFile(excelPath);
  console.log(`Saved results to ${excelPath}`);

})();
