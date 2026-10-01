# Tests Directory

## Purpose
Automated test suites for accessibility, UI components, data schemas, and build integrity.

## Test Suites
- Accessibility: Validates WCAG 2.1 AA compliance across all key views using axe-core (`npm run test:a11y` or via `scripts/run-accessibility-audit.js`).
- Data Integrity: Verifies that no production builds deploy with unvetted placeholder data (`npm run check:placeholders`).
