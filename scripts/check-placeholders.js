import fs from 'fs';
import path from 'path';
import ts from 'typescript';

const DATA_DIR = path.resolve('src/data');

function loadModule(filePath) {
  const code = fs.readFileSync(filePath, 'utf-8');
  const transpiled = ts.transpileModule(code, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020
    }
  }).outputText;

  const m = { exports: {} };
  const fn = new Function('module', 'exports', 'require', transpiled);
  fn(m, m.exports, (id) => {
    // Return empty mock for relative type imports if any
    return {};
  });
  return m.exports;
}

function findPlaceholdersInValue(val, filename, results = []) {
  if (!val) return results;

  if (Array.isArray(val)) {
    for (const item of val) {
      findPlaceholdersInValue(item, filename, results);
    }
  } else if (typeof val === 'object') {
    if (val.dataStatus === 'placeholder') {
      results.push({
        file: filename,
        id: val.id || val.slug || val.title || val.name || 'unnamed-item',
        title: val.title || val.name || val.label || '',
        sourceFile: val.sourceFile || val.sourceUrl || 'Pending source verification'
      });
    }
    // Traverse sub-properties
    for (const key of Object.keys(val)) {
      if (typeof val[key] === 'object' && val[key] !== null) {
        findPlaceholdersInValue(val[key], filename, results);
      }
    }
  }
  return results;
}

function run() {
  console.log('--- Checking Data Placeholders ---');
  const files = fs.readdirSync(DATA_DIR).filter((f) => f.endsWith('.ts') && !f.endsWith('.d.ts'));

  const allPlaceholders = [];

  for (const file of files) {
    const fullPath = path.join(DATA_DIR, file);
    try {
      const exported = loadModule(fullPath);
      for (const expKey of Object.keys(exported)) {
        findPlaceholdersInValue(exported[expKey], file, allPlaceholders);
      }
    } catch (err) {
      console.warn(`Warning: Could not dynamically inspect ${file}: ${err.message}`);
    }
  }

  const isProduction = process.env.NODE_ENV === 'production';
  const allowPlaceholders = !!process.env.ALLOW_PLACEHOLDERS;

  console.log(`Scan completed. Total placeholder items found: ${allPlaceholders.length}`);

  if (allPlaceholders.length > 0) {
    console.log('\nCatalog of Placeholder Items:');
    allPlaceholders.forEach((item, idx) => {
      console.log(`  ${idx + 1}. [${item.file}] ${item.id} ("${item.title}") -> ${item.sourceFile}`);
    });

    if (isProduction && !allowPlaceholders) {
      console.error('\n[FAIL] Production build failure: Placeholder items are present while NODE_ENV=production and ALLOW_PLACEHOLDERS is not set.');
      console.error('To allow placeholders in staging/prototype builds, set ALLOW_PLACEHOLDERS=1.');
      process.exit(1);
    } else {
      console.log('\n[INFO] Placeholders allowed in current environment.');
    }
  } else {
    console.log('\n[PASS] Clean data integrity: 0 placeholders found.');
  }
}

run();
