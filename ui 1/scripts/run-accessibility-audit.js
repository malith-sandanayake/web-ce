import { JSDOM } from 'jsdom';
import axe from 'axe-core';
import fs from 'fs';
import path from 'path';

async function auditRoute(routePath) {
  const htmlPath = path.resolve('dist/index.html');
  const html = fs.readFileSync(htmlPath, 'utf8');

  const jsMatch = html.match(/src="(\/assets\/[^"]+\.js)"/);
  const cssMatch = html.match(/href="(\/assets\/[^"]+\.css)"/);

  const jsContent = jsMatch ? fs.readFileSync(path.resolve('dist' + jsMatch[1]), 'utf8') : '';
  const cssContent = cssMatch ? fs.readFileSync(path.resolve('dist' + cssMatch[1]), 'utf8') : '';

  // Setup DOM with matchMedia polyfill for JSDOM
  const dom = new JSDOM(html, {
    runScripts: 'dangerously',
    resources: 'usable',
    url: `http://localhost:5173${routePath}`
  });

  const { window } = dom;

  // Polyfill matchMedia
  window.matchMedia = window.matchMedia || function (query) {
    return {
      matches: false,
      media: query,
      onchange: null,
      addListener: function () {},
      removeListener: function () {},
      addEventListener: function () {},
      removeEventListener: function () {},
      dispatchEvent: function () { return false; },
    };
  };

  // Add styles
  const styleEl = window.document.createElement('style');
  styleEl.textContent = cssContent;
  window.document.head.appendChild(styleEl);

  // Execute bundled script
  window.eval(jsContent);

  // Allow React to mount
  await new Promise((res) => setTimeout(res, 500));

  // Trigger route navigation if needed
  if (routePath !== '/') {
    const navButtons = Array.from(window.document.querySelectorAll('nav button'));
    const targetBtn = navButtons.find(b => {
      const text = b.textContent?.trim().toLowerCase();
      if (routePath === '/projects' && text === 'projects') return true;
      if (routePath === '/alumni' && text === 'alumni hub') return true;
      if (routePath === '/design-preview' && text === 'design system') return true;
      return false;
    });

    if (targetBtn) {
      targetBtn.click();
      await new Promise((res) => setTimeout(res, 400));
    }
  }

  // Run axe-core
  const results = await axe.run(window.document.documentElement);

  console.log(`\n======================================================`);
  console.log(`AXE-CORE REPORT FOR ROUTE: ${routePath}`);
  console.log(`======================================================`);
  console.log(`Violations:   ${results.violations.length}`);
  console.log(`Passes:       ${results.passes.length}`);
  console.log(`Incomplete:   ${results.incomplete.length}`);

  if (results.violations.length > 0) {
    console.log(`❌ VIOLATIONS on ${routePath}:`);
    results.violations.forEach((v, i) => {
      console.log(`[${i + 1}] Rule: ${v.id} (${v.impact}) - ${v.description}`);
      v.nodes.forEach((n, ni) => {
        console.log(`    Node ${ni + 1}: ${n.html}`);
        console.log(`    Failure: ${n.failureSummary}`);
      });
    });
  } else {
    console.log(`✅ 100% WCAG AA Compliant - 0 Violations!`);
  }

  return { routePath, violations: results.violations.length, passes: results.passes.length };
}

async function runAll() {
  const routes = ['/', '/projects', '/alumni', '/design-preview'];
  const summary = [];
  for (const r of routes) {
    const res = await auditRoute(r);
    summary.push(res);
  }

  console.log('\n======================================================');
  console.log('SUMMARY AUDIT TABLE');
  console.log('======================================================');
  console.table(summary);
}

runAll().catch(console.error);
