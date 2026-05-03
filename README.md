# Assignment 1 - Transliteration Accuracy Testing

This project tests the Chat Sinhala transliteration function of the [PixelsSuite Chat Translator](https://www.pixelssuite.com/chat-translator) using Playwright.

## Prerequisites

- Node.js (v14 or higher)
- npm (Node Package Manager)

## Installation

1. Navigate to the root directory of this project or the `test_automation` directory.
2. Install the required dependencies:
   ```bash
   npm install
   ```
3. Install Playwright browsers:
   ```bash
   npx playwright install chromium
   ```

## Running the Tests

To execute the automated test scenarios and generate the Excel file containing the test results:

```bash
cd test_automation
node index.js
```

This will run the 50 identified negative test cases against the live application and output the results to `Assignment 1 - Test cases.xlsx` in the root folder.
