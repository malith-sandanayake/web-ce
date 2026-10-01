import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';

const SCREENSHOT_DIR = path.resolve('docs/screenshots');
fs.makedirs ? fs.makedirs(SCREENSHOT_DIR) : fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });

async function takeScreenshots() {
  const browser = await chromium.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const routes = [
    { name: 'home', path: '/' },
    { name: 'projects-hub', path: '/projects' },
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
        const url = `http://localhost:5174${route.path}`;
        console.log(`Capturing: ${route.name} | ${vp.name} | ${theme}...`);
        
        await page.goto('http://localhost:5174/', { waitUntil: 'networkidle' });

        // Navigate via UI buttons to exercise real client routing
        if (route.path === '/projects') {
          await page.click('nav button:has-text("Projects")');
        } else if (route.path === '/alumni') {
          await page.click('nav button:has-text("Alumni Hub")');
        } else if (route.path === '/design-preview') {
          await page.click('nav button:has-text("Design System")');
        }
        await page.waitForTimeout(400);

        // Apply dark theme if requested
        if (theme === 'dark') {
          await page.evaluate(() => {
            document.documentElement.classList.add('dark');
            document.documentElement.setAttribute('data-theme', 'dark');
          });
          await page.waitForTimeout(200);
        } else {
          await page.evaluate(() => {
            document.documentElement.classList.remove('dark');
            document.documentElement.removeAttribute('data-theme');
          });
          await page.waitForTimeout(200);
        }

        const filename = `${route.name}-${vp.name}-${theme}.png`;
        const filepath = path.join(SCREENSHOT_DIR, filename);
        await page.screenshot({ path: filepath, fullPage: true });
        console.log(`Saved: ${filepath}`);
      }

      await context.close();
    }
  }

  await browser.close();
  console.log('All screenshots captured successfully!');
}

takeScreenshots().catch(console.error);
