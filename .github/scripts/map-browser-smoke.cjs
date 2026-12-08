const { chromium, webkit } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  const pageErrors = [];
  const boundaryResponses = [];
  page.on('pageerror', error => pageErrors.push(error.message));
  page.on('response', response => {
    if (response.url().includes('/FeatureServer/')) {
      boundaryResponses.push({ url: response.url(), status: response.status() });
    }
  });

  try {
    await page.goto('http://127.0.0.1:8765/prototype/oct-dec-2026-fatality-ledger-regional-pins-v1.html', {
      waitUntil: 'domcontentloaded',
      timeout: 30000
    });

    await page.waitForFunction(() =>
      document.querySelectorAll('g[aria-label="OCHA administrative boundaries"] path').length >= 28,
      null,
      { timeout: 90000 }
    );

    const boundaryPaths = await page.locator('g[aria-label="OCHA administrative boundaries"] path').count();
    if (boundaryPaths < 28) throw new Error(`Expected at least 28 OCHA boundary paths, found ${boundaryPaths}`);
    if (boundaryResponses.length !== 2 || boundaryResponses.some(item => item.status !== 200)) {
      throw new Error('OCHA FeatureServer requests did not both return HTTP 200: ' + JSON.stringify(boundaryResponses));
    }

    await page.locator('input[name="mapLayer"][value="fatalities"]').check();
    await page.waitForFunction(() => document.querySelectorAll('.fatality-pin').length === 489);
    const pin = page.locator('.fatality-hit').last();
    await pin.click();
    await page.waitForFunction(() => document.getElementById('detailPanel').hidden === false);
    const fatalityDetail = await page.locator('#detail').innerText();
    const sourceLinks = await page.locator('#detail a[href]').count();
    if (!fatalityDetail.includes('Incident ') || sourceLinks < 1) {
      throw new Error('Fatality pin click did not show incident identity and a source link');
    }

    await page.locator('#slider').evaluate(el => {
      el.value = '66';
      el.dispatchEvent(new Event('input', { bubbles: true }));
    });
    await page.waitForFunction(() => document.querySelectorAll('.fatality-pin').length === 485);
    await page.locator('#slider').evaluate(el => {
      el.value = '67';
      el.dispatchEvent(new Event('input', { bubbles: true }));
    });
    await page.waitForFunction(() => document.querySelectorAll('.fatality-pin').length === 489);

    await page.locator('input[name="mapLayer"][value="infrastructure"]').check();
    await page.waitForFunction(() => document.querySelectorAll('.mark').length > 0);
    await page.locator('.mark-hit').last().click();
    await page.waitForFunction(() => document.getElementById('detailPanel').hidden === false);
    const infrastructureDetail = await page.locator('#detail').innerText();
    const infrastructureLinks = await page.locator('#detail a[href]').count();
    const chronologyLinks = await page.locator('#detail a[href*="critical-infrastructure-damage.html"]').count();
    if (!infrastructureDetail.includes('obs-') ||
        !infrastructureDetail.includes('Evidence:') ||
        !infrastructureDetail.includes('Attribution:') ||
        infrastructureLinks < 2 ||
        chronologyLinks < 1) {
      throw new Error('Infrastructure evidence panel is missing observation details, source links or chronology link');
    }

    await page.setViewportSize({ width: 390, height: 844 });
    await page.locator('input[name="mapLayer"][value="fatalities"]').check();
    await page.locator('.fatality-hit').last().click();
    const panelBox = await page.locator('#detailPanel').boundingBox();
    const mapBox = await page.locator('#mapbox').boundingBox();
    if (!panelBox || !mapBox || panelBox.width > 390 || panelBox.height < 80) {
      throw new Error('Mobile evidence panel is not visible or does not fit the viewport');
    }

    await page.screenshot({ path: 'map-browser-smoke-mobile.png', fullPage: true });
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.screenshot({ path: 'map-browser-smoke-desktop.png', fullPage: true });

    if (pageErrors.length) throw new Error('Browser JavaScript errors: ' + pageErrors.join(' | '));
    const webkitBrowser = await webkit.launch({ headless: true });
    const webkitPage = await webkitBrowser.newPage({
      viewport: { width: 414, height: 896 },
      deviceScaleFactor: 2,
      isMobile: true,
      hasTouch: true
    });
    const webkitErrors = [];
    webkitPage.on('pageerror', error => webkitErrors.push(error.message));
    await webkitPage.goto('http://127.0.0.1:8765/prototype/oct-dec-2026-fatality-ledger-regional-pins-v1.html', {
      waitUntil: 'domcontentloaded',
      timeout: 30000
    });
    await webkitPage.waitForFunction(() =>
      document.querySelectorAll('g[aria-label="OCHA administrative boundaries"] path').length >= 28,
      null,
      { timeout: 90000 }
    );
    await webkitPage.locator('input[name="mapLayer"][value="fatalities"]').check();
    await webkitPage.waitForFunction(() => document.querySelectorAll('.fatality-pin').length === 489);
    await webkitPage.locator('.fatality-hit').last().click();
    await webkitPage.waitForFunction(() => document.getElementById('detailPanel').hidden === false);
    const webkitPanel = await webkitPage.locator('#detailPanel').boundingBox();
    if (!webkitPanel || webkitPanel.width > 414 || webkitPanel.height < 80) {
      throw new Error('WebKit mobile evidence panel is not visible or does not fit the viewport');
    }
    if (webkitErrors.length) throw new Error('WebKit JavaScript errors: ' + webkitErrors.join(' | '));
    await webkitPage.screenshot({ path: 'map-browser-smoke-webkit-mobile.png', fullPage: true });
    await webkitBrowser.close();

    console.log(JSON.stringify({
      result: 'PASS',
      boundaryPaths,
      boundaryResponses,
      fatalityPinsAt7Dec: 489,
      fatalityPinsAt6Dec: 485,
      fatalityPinClick: 'passed',
      infrastructureMarkClick: 'passed',
      sliderFiltering: 'passed',
      chromiumMobilePanel: 'passed',
      webkitMobilePanel: 'passed',
      pageErrors,
      webkitErrors
    }, null, 2));
  } finally {
    await browser.close();
  }
})().catch(error => {
  console.error(error);
  process.exit(1);
});
