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
  "backupType:'full-with-media'", 'function shareFullBackup()', 'function addOrderPhoto(o)', 'function orderPhotoGallery(o)', 'function atelierHeader(a)', 'function installInteractions()', 'function iconSvg(name,size=20)', 'function decorateActionButtons()', 'function buttonIconName(b)'
];
for (const marker of required) assert.ok(html.includes(marker), 'Missing required feature marker: ' + marker);

assert.ok(html.includes('@media(max-width:760px)'), 'Phone layout breakpoint is required.');
assert.ok(html.includes('@media(min-width:761px) and (max-width:1100px)'), 'Tablet navigation breakpoint is required.');
assert.ok(html.includes('mobile-more-grid') && html.includes('data-more-toggle'), 'Mobile overflow navigation must expose the remaining modules.');
assert.ok(html.includes('function installInteractions()') && html.includes("document.addEventListener('click'"), 'Delegated click handling must support controls inserted after render.');
assert.ok(html.includes('const iconPaths=') && html.includes('function iconSvg('), 'Navigation and actions must use the internal SVG icon set.');
assert.ok(html.includes("$('#mbody').querySelectorAll('button').forEach(b=>b.type='button')"), 'Modal action buttons must not accidentally submit the enclosing form.');

const actionBlock = html.slice(html.indexOf('function action(a,i){'), html.indexOf("$('#lang').onclick"));
const staticActions = [...new Set([...html.matchAll(/data-a="([^"]+)"/g)].map(match => match[1]).filter(name => !name.includes("'+")))];
for (const actionName of staticActions) assert.ok(actionBlock.includes("a==='" + actionName + "'"), 'No dispatcher found for button action: ' + actionName);
const interactionSource = html.slice(html.indexOf('function installInteractions()'), html.indexOf('function action(a,i){'));
const clickHandlers = {};
const mobileMore = { hidden: true, closest: () => null };
const mockDocument = { addEventListener: (name, handler) => { clickHandlers[name] = handler; } };
const mockWindow = {};
const mockDollar = selector => selector === '#mobileMore' ? mobileMore : null;
const dispatched = [];
const install = new Function('
const mediaHelpers = html.slice(html.indexOf('function isInlineImage('), html.indexOf('function initAppForgeLicense()'));
assert.ok(mediaHelpers.includes('cloudSnapshotWithoutMedia') && mediaHelpers.includes('mergeLocalMedia'), 'Cloud media helpers are incomplete.');
const media = new Function(mediaHelpers + '; return {cloudSnapshotWithoutMedia, mergeLocalMedia};')();
const local = {clients:[{id:'c1',name:'Client'}],atelier:{logo:'data:image/png;base64,BBB'},orders:[{id:'o1',photos:[{id:'p1',image:'data:image/webp;base64,CCC',caption:'Essayage'}],notes:'keep'}]};
const cloud = media.cloudSnapshotWithoutMedia(local);
assert.equal(cloud.atelier.logo, '', 'Atelier logo must be excluded from Cloud snapshot.');
assert.equal(cloud.orders[0].photos[0].image, '', 'Order photo must be excluded from Cloud snapshot.');
assert.equal(cloud.orders[0].notes, 'keep', 'Text fields must remain in Cloud snapshot.');
const restored = media.mergeLocalMedia(cloud, local);
assert.equal(restored.atelier.logo, local.atelier.logo, 'Local logo must survive a Cloud restore on the same device.');
assert.equal(restored.orders[0].photos[0].image, local.orders[0].photos[0].image, 'Local order photo must survive a Cloud restore on the same device.');
assert.doesNotMatch(html, /Photo client \(compression automatique\)|Photo vêtement \(compression automatique\)/, 'Only order photos and atelier logo may be uploaded.');
assert.match(html, /Logo de l’atelier/, 'Atelier logo upload must remain available.');
console.log('Cloud media tests passed: order photos and atelier logo excluded from Cloud payload, preserved locally on same-device restore; client/fitting photo uploads absent.');

const mainActivity = readFileSync('app/src/main/java/mg/appforge/ateliercouturepremium/MainActivity.java', 'utf8');
assert.match(mainActivity, /ACTION_CREATE_DOCUMENT/, 'Android must provide a document-picker backup destination.');
assert.match(mainActivity, /BACKUP_CREATE_REQUEST_CODE/, 'Android backup save result must be handled.');
assert.match(mainActivity, /MAX_BACKUP_BYTES/, 'Android backup size must be bounded.');
assert.match(mainActivity, /file:\/\/\/android_asset\//, 'The JavaScript bridge must remain limited to the bundled local app origin.');
assert.match(mainActivity, /if \(scheme\.equals\("https"\)[\s\S]{0,180}openExternal\(uri\);/, 'External web navigation must leave the WebView bridge origin.');
assert.ok(html.includes('window.AtelierBackup?.saveBase64'), 'HTML must call the Android backup bridge when available.');
assert.ok(html.includes('navigator.share'), 'HTML must retain Web Share fallback for browsers.');
assert.match(mainActivity, /settings\.setUseWideViewPort\(true\)/, 'Android WebView must use responsive viewport sizing.');
assert.match(mainActivity, /settings\.setLoadWithOverviewMode\(false\)/, 'Android WebView must not force desktop overview scaling.');
assert.match(mainActivity, /settings\.setTextZoom\(100\)/, 'Android WebView text zoom must preserve CSS sizing.');
const manifest = readFileSync('app/src/main/AndroidManifest.xml', 'utf8');
assert.ok(manifest.includes('android:icon="@drawable/ic_launcher"'), 'Android launcher icon must be configured in the manifest.');
assert.ok(html.includes('function atelierHeader(a)') && html.includes('alt="Logo de l’atelier"'), 'Atelier logo must be rendered in printed documents.');
const gradle = readFileSync('app/build.gradle', 'utf8');
assert.match(gradle, /targetSdk\s+29/, 'Android targetSdk must remain API 29.');
assert.match(gradle, /versionName\s+'3\.0\.1'/, 'Android versionName must be 3.0.1.');

console.log('QA static validation passed: HTML syntax, Android asset parity, profile modules, supplier receipt, credit notes, integrity checks, AppForge bridge and API29 target.');
, 'window', 'document', 'MutationObserver', 'decorateActionButtons', 'action', 'toast', interactionSource + '; return installInteractions;');
install(mockDollar, mockWindow, mockDocument, undefined, () => {}, (name, id) => dispatched.push({name, id}), () => {})();
const modalActionButton = { dataset: { a: 'client-detail', id: 'qa-client' }, disabled: false };
clickHandlers.click({ target: { closest: selector => selector === '[data-a]' ? modalActionButton : null }, preventDefault() {} });
assert.deepEqual(dispatched, [{name:'client-detail', id:'qa-client'}], 'Delegated clicks must dispatch actions for dynamically inserted modal buttons.');
const moreButton = { setAttribute() {} };
clickHandlers.click({ target: { closest: selector => selector === '[data-more-toggle]' ? moreButton : null }, preventDefault() {} });
assert.equal(mobileMore.hidden, false, 'Mobile More menu must open.');
clickHandlers.click({ target: mobileMore, preventDefault() {} });
assert.equal(mobileMore.hidden, true, 'Mobile More menu must close from its backdrop.');

const mediaHelpers = html.slice(html.indexOf('function isInlineImage('), html.indexOf('function initAppForgeLicense()'));
assert.ok(mediaHelpers.includes('cloudSnapshotWithoutMedia') && mediaHelpers.includes('mergeLocalMedia'), 'Cloud media helpers are incomplete.');
const media = new Function(mediaHelpers + '; return {cloudSnapshotWithoutMedia, mergeLocalMedia};')();
const local = {clients:[{id:'c1',name:'Client'}],atelier:{logo:'data:image/png;base64,BBB'},orders:[{id:'o1',photos:[{id:'p1',image:'data:image/webp;base64,CCC',caption:'Essayage'}],notes:'keep'}]};
const cloud = media.cloudSnapshotWithoutMedia(local);
assert.equal(cloud.atelier.logo, '', 'Atelier logo must be excluded from Cloud snapshot.');
assert.equal(cloud.orders[0].photos[0].image, '', 'Order photo must be excluded from Cloud snapshot.');
assert.equal(cloud.orders[0].notes, 'keep', 'Text fields must remain in Cloud snapshot.');
const restored = media.mergeLocalMedia(cloud, local);
assert.equal(restored.atelier.logo, local.atelier.logo, 'Local logo must survive a Cloud restore on the same device.');
assert.equal(restored.orders[0].photos[0].image, local.orders[0].photos[0].image, 'Local order photo must survive a Cloud restore on the same device.');
assert.doesNotMatch(html, /Photo client \(compression automatique\)|Photo vêtement \(compression automatique\)/, 'Only order photos and atelier logo may be uploaded.');
assert.match(html, /Logo de l’atelier/, 'Atelier logo upload must remain available.');
console.log('Cloud media tests passed: order photos and atelier logo excluded from Cloud payload, preserved locally on same-device restore; client/fitting photo uploads absent.');

const mainActivity = readFileSync('app/src/main/java/mg/appforge/ateliercouturepremium/MainActivity.java', 'utf8');
assert.match(mainActivity, /ACTION_CREATE_DOCUMENT/, 'Android must provide a document-picker backup destination.');
assert.match(mainActivity, /BACKUP_CREATE_REQUEST_CODE/, 'Android backup save result must be handled.');
assert.match(mainActivity, /MAX_BACKUP_BYTES/, 'Android backup size must be bounded.');
assert.match(mainActivity, /file:\/\/\/android_asset\//, 'The JavaScript bridge must remain limited to the bundled local app origin.');
assert.match(mainActivity, /if \(scheme\.equals\("https"\)[\s\S]{0,180}openExternal\(uri\);/, 'External web navigation must leave the WebView bridge origin.');
assert.ok(html.includes('window.AtelierBackup?.saveBase64'), 'HTML must call the Android backup bridge when available.');
assert.ok(html.includes('navigator.share'), 'HTML must retain Web Share fallback for browsers.');
assert.match(mainActivity, /settings\.setUseWideViewPort\(true\)/, 'Android WebView must use responsive viewport sizing.');
assert.match(mainActivity, /settings\.setLoadWithOverviewMode\(false\)/, 'Android WebView must not force desktop overview scaling.');
assert.match(mainActivity, /settings\.setTextZoom\(100\)/, 'Android WebView text zoom must preserve CSS sizing.');
const manifest = readFileSync('app/src/main/AndroidManifest.xml', 'utf8');
assert.ok(manifest.includes('android:icon="@drawable/ic_launcher"'), 'Android launcher icon must be configured in the manifest.');
assert.ok(html.includes('function atelierHeader(a)') && html.includes('alt="Logo de l’atelier"'), 'Atelier logo must be rendered in printed documents.');
const gradle = readFileSync('app/build.gradle', 'utf8');
assert.match(gradle, /targetSdk\s+29/, 'Android targetSdk must remain API 29.');
assert.match(gradle, /versionName\s+'3\.0\.1'/, 'Android versionName must be 3.0.1.');

console.log('QA static validation passed: HTML syntax, Android asset parity, profile modules, supplier receipt, credit notes, integrity checks, AppForge bridge and API29 target.');
