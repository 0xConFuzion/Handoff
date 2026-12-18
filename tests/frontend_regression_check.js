const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.goto('http://127.0.0.1:5173');
  await page.waitForSelector('app-shell');
  // check sidebar exists in shadow DOM
  const brand = await page.evaluate(() => {
    const find = (root, sel) => {
      const el = root.querySelector(sel);
      if(el) return el;
      for(const s of root.querySelectorAll('*')){
        if(s.shadowRoot){ const f = find(s.shadowRoot, sel); if(f) return f; }
      }
      return null;
    };
    const shell = find(document, 'app-shell');
    const b = shell && shell.shadowRoot.querySelector('.brand');
    return b ? b.innerText : null;
  });
  console.log('Brand:', brand);
  await browser.close();
})();
