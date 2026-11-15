import http from 'http';
import fs from 'fs';
import path from 'path';
import { chromium } from 'playwright';
import axe from 'axe-core';

const PORT = 8089;
const DIST = path.resolve('dist');
const SCREENSHOT_DIR = path.resolve('docs/screenshots');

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

const server = http.createServer((req, res) => {
  let reqPath = req.url.split('?')[0];
  let filePath = path.join(DIST, reqPath === '/' ? 'index.html' : reqPath);
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    filePath = path.join(DIST, 'index.html');
  }
  const ext = path.extname(filePath);
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';
  res.writeHead(200, { 'Content-Type': contentType });
  res.end(fs.readFileSync(filePath));
});

async function run() {
  await new Promise((r) => server.listen(PORT, '127.0.0.1', r));
  console.log(`Server listening on http://127.0.0.1:${PORT}`);

  if (!fs.existsSync(SCREENSHOT_DIR)) {
    fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
  }

  const browser = await chromium.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const viewports = [
    { name: '360px', width: 360, height: 800 },
    { name: '768px', width: 768, height: 1024 },
    { name: '1280px', width: 1280, height: 900 },
    { name: '1920px', width: 1920, height: 1080 }
  ];

  const themes = ['light', 'dark'];

  for (const vp of viewports) {
    for (const theme of themes) {
      const context = await browser.newContext({
        viewport: { width: vp.width, height: vp.height },
        colorScheme: theme
      });
      const page = await context.newPage();

      console.log(`Capturing: Home | ${vp.name} | ${theme}...`);
      await page.goto(`http://127.0.0.1:${PORT}/`, { waitUntil: 'load' });
      await page.waitForTimeout(300);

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

      // Save as both home-after and standard home screenshot
      const afterFilename = `home-after-${vp.name}-${theme}.png`;
      await page.screenshot({ path: path.join(SCREENSHOT_DIR, afterFilename), fullPage: true });
      console.log(`Saved: ${afterFilename}`);

      if (vp.name === '360px' || vp.name === '1280px') {
        const stdFilename = `home-${vp.name}-${theme}.png`;
        await page.screenshot({ path: path.join(SCREENSHOT_DIR, stdFilename), fullPage: true });
        console.log(`Updated: ${stdFilename}`);
      }

      // Run real axe-core audit on 1280px and 360px light mode
      if ((vp.name === '1280px' || vp.name === '360px') && theme === 'light') {
        console.log(`Running axe-core audit on Home (${vp.name})...`);
        await page.evaluate(axe.source);
        const results = await page.evaluate(async () => {
          return await window.axe.run(document, {
            runOnly: {
              type: 'tag',
              values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']
            }
          });
        });

        console.log(`Axe Results for Home (${vp.name}):`);
        console.log(`  Violations: ${results.violations.length}`);
        console.log(`  Passes: ${results.passes.length}`);
        console.log(`  Inapplicable: ${results.inapplicable.length}`);

        if (results.violations.length > 0) {
          console.error('VIOLATIONS DETECTED:');
          results.violations.forEach((v) => {
            console.error(`- [${v.id}] ${v.help} (${v.nodes.length} node(s))`);
            v.nodes.forEach((n) => console.error(`    Node: ${n.target.join(' ')}`));
          });
        }
      }

      await context.close();
    }
  }

  await browser.close();
  server.close();
  console.log('\nAll homepage captures and audits completed!');
}

run().catch((err) => {
  console.error(err);
  server.close();
  process.exit(1);
});
