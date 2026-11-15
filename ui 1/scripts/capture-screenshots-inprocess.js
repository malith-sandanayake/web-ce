import http from 'http';
import fs from 'fs';
import path from 'path';
import { chromium } from 'playwright';

const PORT = 8089;
const DIST = path.resolve('dist');

const MIME_TYPES = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.png': 'image/png',
  '.json': 'application/json'
};

// 1. Create In-Process Static Server
const server = http.createServer((req, res) => {
  let reqPath = req.url.split('?')[0];
  let filePath = path.join(DIST, reqPath === '/' ? 'index.html' : reqPath);

  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    filePath = path.join(DIST, 'index.html');
  }

  const ext = path.extname(filePath);
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';

  try {
    const data = fs.readFileSync(filePath);
    res.writeHead(200, { 'Content-Type': contentType });
    res.end(data);
  } catch (err) {
    res.writeHead(404);
    res.end('Not found');
  }
});

async function run() {
  await new Promise((resolve) => server.listen(PORT, '127.0.0.1', resolve));
  console.log(`In-process static server listening on http://127.0.0.1:${PORT}`);

  const SCREENSHOT_DIR = path.resolve('docs/screenshots');
  if (!fs.existsSync(SCREENSHOT_DIR)) {
    fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
  }

  const browser = await chromium.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const routes = [
    { name: 'home', path: '/' },
    { name: 'projects-hub', path: '/projects' },
    { name: 'project-detail', path: '/project-detail' },
    { name: 'alumni-hub', path: '/alumni' },
    { name: 'design-preview', path: '/design-preview' }
  ];

  const viewports = [
    { name: '360px', width: 360, height: 800 },
    { name: '1280px', width: 1280, height: 900 }
  ];

  const themes = ['light', 'dark'];

  for (const vp of viewports) {
    for (const theme of themes) {
      const context = await browser.newContext({
        viewport: { width: vp.width, height: vp.height },
        colorScheme: theme
      });
      const page = await context.newPage();

      for (const route of routes) {
        console.log(`Capturing: ${route.name} | ${vp.name} | ${theme}...`);
        await page.goto(`http://127.0.0.1:${PORT}/`, { waitUntil: 'load' });
        await page.waitForTimeout(300);

        // Apply dark theme if requested
        if (theme === 'dark') {
          await page.evaluate(() => {
            document.documentElement.classList.add('dark');
            document.documentElement.setAttribute('data-theme', 'dark');
          });
          await page.waitForTimeout(100);
        } else {
          await page.evaluate(() => {
            document.documentElement.classList.remove('dark');
            document.documentElement.removeAttribute('data-theme');
          });
          await page.waitForTimeout(100);
        }

        // Navigate via UI buttons to exercise real client routing
        if (route.path === '/projects' || route.path === '/project-detail') {
          if (vp.width < 768) {
            await page.click('button[aria-label="Toggle Navigation Menu"]');
            await page.waitForTimeout(200);
            await page.click('div.md\\:hidden nav button:has-text("Projects")');
          } else {
            await page.click('nav[aria-label="Main Navigation"] button:has-text("Projects")');
          }
          await page.waitForTimeout(300);

          if (route.path === '/project-detail') {
            // Click the first project card
            const firstCard = page.locator('div.grid > div').first();
            await firstCard.click();
            await page.waitForTimeout(300);
          }
        } else if (route.path === '/alumni') {
          if (vp.width < 768) {
            await page.click('button[aria-label="Toggle Navigation Menu"]');
            await page.waitForTimeout(200);
            await page.click('div.md\\:hidden nav button:has-text("Alumni Hub")');
          } else {
            await page.click('nav[aria-label="Main Navigation"] button:has-text("Alumni Hub")');
          }
          await page.waitForTimeout(300);
        } else if (route.path === '/design-preview') {
          if (vp.width < 768) {
            await page.click('button[aria-label="Toggle Navigation Menu"]');
            await page.waitForTimeout(200);
            await page.click('div.md\\:hidden nav button:has-text("Design System")');
          } else {
            await page.click('nav[aria-label="Main Navigation"] button:has-text("Design System")');
          }
          await page.waitForTimeout(300);
        }

        const filename = `${route.name}-${vp.name}-${theme}.png`;
        const filepath = path.join(SCREENSHOT_DIR, filename);
        await page.screenshot({ path: filepath, fullPage: true });
        console.log(`Saved screenshot: ${filename}`);
      }

      await context.close();
    }
  }

  await browser.close();
  server.close();
  console.log('\nAll 16 screenshots captured successfully!');
}

run().catch((err) => {
  console.error(err);
  server.close();
  process.exit(1);
});
