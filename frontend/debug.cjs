const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  await page.goto('http://localhost:5173', { waitUntil: 'networkidle0' });
  
  // Get the HTML content
  const html = await page.content();
  console.log("HTML length:", html.length);
  
  // Print some of the body
  const bodyContent = await page.evaluate(() => document.body.innerHTML);
  console.log("BODY START:\n" + bodyContent.substring(0, 2000));
  
  // Check for React errors in console
  page.on('console', msg => console.log('PAGE LOG:', msg.text()));
  
  await browser.close();
})();
