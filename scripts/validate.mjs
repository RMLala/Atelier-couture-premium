import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const html = readFileSync('index.html', 'utf8');
const androidHtml = readFileSync('app/src/main/assets/index.html', 'utf8');
assert.equal(html, androidHtml, 'Standalone HTML and Android WebView asset must be identical.');

const scripts = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)];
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
  'appforge-license-api.lalainaadclick.workers.dev',
  'function cloudSnapshotWithoutMedia(value)', 'function mergeLocalMedia(remote,local)',
  "backupType:'full-with-media'", 'function shareFullBackup()'
];
for (const marker of required) assert.ok(html.includes(marker), 'Missing required feature marker: ' + marker);

const mediaHelpers = html.slice(html.indexOf('function isInlineImage('), html.indexOf('function initAppForgeLicense()'));
assert.ok(mediaHelpers.includes('cloudSnapshotWithoutMedia') && mediaHelpers.includes('mergeLocalMedia'), 'Cloud media helpers are incomplete.');
const media = new Function(mediaHelpers + '; return {cloudSnapshotWithoutMedia, mergeLocalMedia};')();
const local = {clients:[{id:'c1',photo:'data:image/jpeg;base64,AAA',name:'Client'}],atelier:{logo:'data:image/png;base64,BBB'},orders:[{id:'o1',photo:'data:image/webp;base64,CCC',notes:'keep'}]};
const cloud = media.cloudSnapshotWithoutMedia(local);
assert.equal(cloud.clients[0].photo, '', 'Client photo must be excluded from Cloud snapshot.');
assert.equal(cloud.atelier.logo, '', 'Atelier logo must be excluded from Cloud snapshot.');
assert.equal(cloud.orders[0].photo, '', 'Order photo must be excluded from Cloud snapshot.');
assert.equal(cloud.orders[0].notes, 'keep', 'Text fields must remain in Cloud snapshot.');
const restored = media.mergeLocalMedia(cloud, local);
assert.equal(restored.clients[0].photo, local.clients[0].photo, 'Local client photo must survive a Cloud restore on the same device.');
assert.equal(restored.atelier.logo, local.atelier.logo, 'Local logo must survive a Cloud restore on the same device.');
assert.equal(restored.orders[0].photo, local.orders[0].photo, 'Local order photo must survive a Cloud restore on the same device.');
console.log('Cloud media tests passed: images excluded from Cloud payload, local images preserved on same-device restore.');

const mainActivity = readFileSync('app/src/main/java/mg/appforge/ateliercouturepremium/MainActivity.java', 'utf8');
assert.match(mainActivity, /ACTION_CREATE_DOCUMENT/, 'Android must provide a document-picker backup destination.');
assert.match(mainActivity, /BACKUP_CREATE_REQUEST_CODE/, 'Android backup save result must be handled.');
assert.match(mainActivity, /MAX_BACKUP_BYTES/, 'Android backup size must be bounded.');
assert.match(mainActivity, /file:\/\/\/android_asset\//, 'The JavaScript bridge must remain limited to the bundled local app origin.');
assert.ok(mainActivity.includes('if (scheme.equals("https") || scheme.equals("http") || isExternalAction(uri)) {\\n                    openExternal(uri);'), 'External web navigation must leave the WebView bridge origin.');
assert.ok(html.includes('window.AtelierBackup?.saveBase64'), 'HTML must call the Android backup bridge when available.');
assert.ok(html.includes('navigator.share'), 'HTML must retain Web Share fallback for browsers.');
const gradle = readFileSync('app/build.gradle', 'utf8');
assert.match(gradle, /targetSdk\s+29/, 'Android targetSdk must remain API 29.');
assert.match(gradle, /versionName\s+'3\.0\.0'/, 'Android versionName must be 3.0.0.');

console.log('QA static validation passed: HTML syntax, Android asset parity, profile modules, supplier receipt, credit notes, integrity checks, AppForge bridge and API29 target.');
