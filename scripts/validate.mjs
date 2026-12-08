import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const html = readFileSync('index.html', 'utf8');
const androidHtml = readFileSync('app/src/main/assets/index.html', 'utf8');
assert.equal(html, androidHtml, 'Standalone HTML and Android WebView asset must be identical.');

const scripts = [...html.matchAll(/<script\\b[^>]*>([\\s\\S]*?)<\\/script>/gi)];
assert.ok(scripts.length >= 1, 'At least one inline script is required.');
for (const [index, match] of scripts.entries()) {
  try { new Function(match[1]); }
  catch (error) { throw new Error('Inline JavaScript #' + (index + 1) + ' is invalid: ' + error.message); }
}

const required = [
  'function currentProfile()', 'function profileModule(which)',
  'function showSetupWizard()', 'function receivePurchaseOrder(i)',
  'function issueCreditNote(i)', 'function integrityReport()',
  'function addEmployee()', 'function employeePay(i)',
  'function addMaintenance(i)', 'function addProductionTask()',
  'function printCreditNote(i)', 'ATELIERCOUTUREPREMIUM',
  'appforge-license-api.lalainaadclick.workers.dev'
];
for (const marker of required) assert.ok(html.includes(marker), 'Missing required feature marker: ' + marker);

const gradle = readFileSync('app/build.gradle', 'utf8');
assert.match(gradle, /targetSdk\\s+29/, 'Android targetSdk must remain API 29.');
assert.match(gradle, /versionName\\s+'3\\.0\\.0'/, 'Android versionName must be 3.0.0.');

console.log('QA static validation passed: HTML syntax, Android asset parity, profile modules, supplier receipt, credit notes, integrity checks, AppForge bridge and API29 target.');
