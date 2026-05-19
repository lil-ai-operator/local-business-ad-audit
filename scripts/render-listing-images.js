const { chromium } = require('/Users/aioperator/.hermes/hermes-agent/node_modules/playwright');
const path = 'file:///Users/aioperator/.openclaw/workspace/projects/local-business-ad-audit/assets/listing-images.html';
(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1600, height: 1200 }, deviceScaleFactor: 1 });
  await page.goto(path);
  for (const id of ['cover','preview','usecase']) {
    const el = await page.locator('#' + id);
    const out = `/Users/aioperator/.openclaw/workspace/projects/local-business-ad-audit/assets/local-business-ad-audit-${id}.png`;
    await el.screenshot({ path: out });
    console.log(out);
  }
  await browser.close();
})();
