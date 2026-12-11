import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('/home/tair/.npm/_npx/9833c18b2d85bc59/node_modules/playwright');

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const SRC_DIR = path.join(ROOT, 'src');
const SHOTS_DIR = path.join(ROOT, 'docs/evidence/screenshots');
fs.mkdirSync(SHOTS_DIR, { recursive: true });

const REQUIRED_SECTIONS = ['intro', 'education', 'subjects', 'activities', 'projects', 'plans', 'contact', 'privacy'];

function startStaticServer(rootDir) {
  const mime = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml' };
  const server = http.createServer((req, res) => {
    const cleanUrl = decodeURIComponent((req.url || '/').split('?')[0]);
    let filePath = path.join(rootDir, cleanUrl === '/' ? 'index.html' : cleanUrl);
    if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) filePath = path.join(filePath, 'index.html');
    if (!fs.existsSync(filePath)) { res.writeHead(404); res.end('Not found'); return; }
    res.writeHead(200, { 'Content-Type': mime[path.extname(filePath)] || 'application/octet-stream' });
    fs.createReadStream(filePath).pipe(res);
  });
  return new Promise(resolve => server.listen(0, '127.0.0.1', () => resolve(server)));
}

async function measureContrast(page) {
  return page.evaluate(() => {
    function parseRgb(str) {
      const m = str.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
      return m ? [Number(m[1]), Number(m[2]), Number(m[3])] : [0, 0, 0];
    }
    function lum([r, g, b]) {
      const toLin = v => {
        const c = v / 255;
        return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
      };
      return 0.2126 * toLin(r) + 0.7152 * toLin(g) + 0.0722 * toLin(b);
    }
    function ratio(fg, bg) {
      const l1 = lum(fg), l2 = lum(bg);
      return Number(((Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05)).toFixed(2));
    }
    const bodyCs = getComputedStyle(document.body);
    const cardCs = getComputedStyle(document.querySelector('.card'));
    const h1Cs = getComputedStyle(document.querySelector('h1'));
    const mutedCs = getComputedStyle(document.querySelector('.lead'));
    const btnCs = getComputedStyle(document.querySelector('.btn.primary'));
    return {
      h1OnCard: ratio(parseRgb(h1Cs.color), parseRgb(cardCs.backgroundColor)),
      leadOnCard: ratio(parseRgb(mutedCs.color), parseRgb(cardCs.backgroundColor)),
      bodyOnBg: ratio(parseRgb(bodyCs.color), parseRgb(bodyCs.backgroundColor)),
      primaryBtn: ratio(parseRgb(btnCs.color), parseRgb(btnCs.backgroundColor))
    };
  });
}

async function verifyTarget(browser, targetName, url, isLocal) {
  const prefix = isLocal ? 'local' : 'hosted';
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  const consoleErrors = [];
  const externalRequests = [];
  const targetOrigin = new URL(url).origin;

  page.on('console', msg => { if (msg.type() === 'error') consoleErrors.push(msg.text()); });
  page.on('pageerror', err => consoleErrors.push(err.message));
  page.on('request', req => {
    const reqUrl = req.url();
    if (!reqUrl.startsWith(targetOrigin) && !reqUrl.startsWith('data:')) {
      externalRequests.push(reqUrl);
    }
  });

  await page.goto(url, { waitUntil: 'networkidle', timeout: 30000 });

  // TC-01: 8 sections + skip link + img alt + HTTPS links + zero phone
  const domAudit = await page.evaluate((reqSections) => {
    const foundSections = Array.from(document.querySelectorAll('section[data-section]')).map(s => s.getAttribute('data-section'));
    const missingSections = reqSections.filter(s => !foundSections.includes(s));
    const hasSkip = !!document.querySelector('a.skip-link[href="#main"]') && !!document.getElementById('main');
    const imgsWithoutAlt = Array.from(document.querySelectorAll('img')).filter(i => !i.getAttribute('alt') || !i.getAttribute('alt').trim() || !i.complete || i.naturalWidth === 0).length;
    const insecureLinks = Array.from(document.querySelectorAll('a[href]')).map(a => a.getAttribute('href')).filter(h => h.startsWith('http://'));
    const bodyText = document.body.innerText;
    const phoneMatches = bodyText.match(/(?:\+7|8)[\s\-()]*(?:\d[\s\-()]*){9,10}/g) || [];
    return { foundCount: foundSections.length, missingSections, hasSkip, imgsWithoutAlt, insecureLinks, phoneMatches };
  }, REQUIRED_SECTIONS);

  // Dark contrast check
  const darkContrast = await measureContrast(page);

  // TC-02: Language switch kk -> ru -> en
  const langChecks = {};
  for (const code of ['kk', 'ru', 'en']) {
    await page.click(`[data-testid="lang-${code}"]`);
    await page.waitForTimeout(80);
    const htmlLang = await page.getAttribute('html', 'lang');
    const pressed = await page.getAttribute(`[data-testid="lang-${code}"]`, 'aria-pressed');
    const h1 = await page.innerText('h1');
    langChecks[code] = { htmlLang, pressed, h1 };
    if (code === 'kk' && isLocal) {
      await page.screenshot({ path: path.join(SHOTS_DIR, 'local_desktop_kk.png'), fullPage: true });
    }
    if (code === 'kk' && !isLocal) {
      await page.screenshot({ path: path.join(SHOTS_DIR, 'hosted_desktop_kk.png'), fullPage: true });
    }
    if (code === 'ru' && !isLocal) {
      await page.screenshot({ path: path.join(SHOTS_DIR, 'hosted_desktop_ru.png'), fullPage: true });
    }
  }

  // TC-03: Theme toggle & light contrast
  await page.click('[data-testid="theme-toggle"]');
  await page.waitForTimeout(80);
  const lightThemeAttr = await page.getAttribute('html', 'data-theme');
  const lightContrast = await measureContrast(page);
  await page.click('[data-testid="theme-toggle"]'); // restore dark

  // TC-04: Mobile 375x800 zero horizontal overflow
  await page.setViewportSize({ width: 375, height: 800 });
  const mobileOverflow = {};
  for (const code of ['kk', 'en']) {
    await page.click(`[data-testid="lang-${code}"]`);
    await page.waitForTimeout(80);
    const metrics = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth
    }));
    mobileOverflow[code] = { ...metrics, overflowPx: Math.max(0, metrics.scrollWidth - metrics.clientWidth) };
    if (isLocal && code === 'en') {
      await page.screenshot({ path: path.join(SHOTS_DIR, 'local_mobile_en.png'), fullPage: true });
    }
    if (!isLocal && code === 'en') {
      await page.screenshot({ path: path.join(SHOTS_DIR, 'hosted_mobile_en.png'), fullPage: true });
    }
    if (!isLocal && code === 'kk') {
      await page.screenshot({ path: path.join(SHOTS_DIR, 'hosted_mobile_kk.png'), fullPage: true });
    }
  }

  await page.close();

  const contrastMin = Math.min(
    ...Object.values(darkContrast),
    ...Object.values(lightContrast)
  );

  const pass =
    domAudit.missingSections.length === 0 &&
    domAudit.hasSkip &&
    domAudit.imgsWithoutAlt === 0 &&
    domAudit.insecureLinks.length === 0 &&
    domAudit.phoneMatches.length === 0 &&
    consoleErrors.length === 0 &&
    externalRequests.length === 0 &&
    contrastMin >= 4.5 &&
    langChecks.kk.htmlLang === 'kk' && langChecks.kk.pressed === 'true' &&
    langChecks.ru.htmlLang === 'ru' && langChecks.ru.pressed === 'true' &&
    langChecks.en.htmlLang === 'en' && langChecks.en.pressed === 'true' &&
    lightThemeAttr === 'light' &&
    mobileOverflow.kk.overflowPx === 0 &&
    mobileOverflow.en.overflowPx === 0;

  return {
    targetName,
    url,
    pass,
    domAudit,
    darkContrast,
    lightContrast,
    contrastMin,
    langChecks,
    lightThemeAttr,
    mobileOverflow,
    consoleErrors,
    externalRequests
  };
}

async function main() {
  const hostedUrl = process.argv[2] || '';
  const server = await startStaticServer(SRC_DIR);
  const localUrl = `http://127.0.0.1:${server.address().port}/index.html`;
  const browser = await chromium.launch({
    executablePath: '/usr/bin/chromium',
    args: ['--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage']
  });

  try {
    const localReport = await verifyTarget(browser, 'local', localUrl, true);
    const reports = { local: localReport };
    if (hostedUrl) {
      reports.hosted = await verifyTarget(browser, 'hosted', hostedUrl, false);
    }
    fs.writeFileSync(path.join(ROOT, 'docs/evidence/verification_results.json'), JSON.stringify(reports, null, 2));
    console.log(`TSIS #01 Verification -> local.pass=${localReport.pass} (contrastMin=${localReport.contrastMin})` + (reports.hosted ? `, hosted.pass=${reports.hosted.pass} (contrastMin=${reports.hosted.contrastMin})` : ''));
    if (!localReport.pass || (reports.hosted && !reports.hosted.pass)) {
      console.error(JSON.stringify(reports, null, 2));
      process.exit(1);
    }
  } finally {
    await browser.close();
    server.close();
  }
}

main().catch(err => { console.error(err); process.exit(1); });
