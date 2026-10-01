import http from 'http';
import fs from 'fs';
import path from 'path';
import { chromium } from 'playwright';
import lighthouse from 'lighthouse';

const PORT = 8089;
const CDP_PORT = 9222;
const DIST = path.resolve('dist');

const server = http.createServer((req, res) => {
  let reqPath = req.url.split('?')[0];
  let filePath = path.join(DIST, reqPath === '/' ? 'index.html' : reqPath);
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    filePath = path.join(DIST, 'index.html');
  }
  const ext = path.extname(filePath);
  const mime = ext === '.html' ? 'text/html' : ext === '.js' ? 'text/javascript' : ext === '.css' ? 'text/css' : ext === '.woff2' ? 'font/woff2' : 'application/octet-stream';
  res.writeHead(200, { 'Content-Type': mime });
  res.end(fs.readFileSync(filePath));
});

async function main() {
  await new Promise((r) => server.listen(PORT, '127.0.0.1', r));
  const browser = await chromium.launch({
    args: [`--remote-debugging-port=${CDP_PORT}`, '--no-sandbox', '--disable-setuid-sandbox']
  });

  const desktopRunner = await lighthouse(`http://127.0.0.1:${PORT}/`, {
    port: CDP_PORT,
    output: 'json',
    logLevel: 'error',
    onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
    formFactor: 'desktop',
    screenEmulation: { mobile: false, width: 1350, height: 940, deviceScaleFactor: 1 },
    throttling: {
      rttMs: 40,
      throughputKbps: 10240,
      cpuSlowdownMultiplier: 1,
      requestLatencyMs: 0,
      downloadThroughputKbps: 0,
      uploadThroughputKbps: 0
    }
  });

  console.log('Desktop Scores:');
  const dScores = desktopRunner.lhr.categories;
  for (const cat of Object.keys(dScores)) {
    console.log(`  ${cat}: ${Math.round(dScores[cat].score * 100)}`);
  }

  console.log('\nTesting mobile lighthouse...');
  const mobileRunner = await lighthouse(`http://127.0.0.1:${PORT}/`, {
    port: CDP_PORT,
    output: 'json',
    logLevel: 'error',
    onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
    formFactor: 'mobile',
    screenEmulation: { mobile: true, width: 390, height: 844, deviceScaleFactor: 2 }
  });

  console.log('Mobile Scores:');
  const mScores = mobileRunner.lhr.categories;
  for (const cat of Object.keys(mScores)) {
    console.log(`  ${cat}: ${Math.round(mScores[cat].score * 100)}`);
  }

  await browser.close();
  server.close();
}

main().catch(err => { console.error(err); server.close(); process.exit(1); });
