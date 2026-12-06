import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

import * as BridgeKit from '../demos/bridge-kit/index.mjs';

const BRIDGE_COMPONENTS = [
  'bridge-header',
  'bridge-hero',
  'bridge-compute',
  'bridge-channels',
  'bridge-execution',
  'bridge-milestones',
  'bridge-footer',
];

test('BridgeKit ESM exports all 7 mount/define APIs and motion primitives', () => {
  const expectedExports = [
    'clamp',
    'lerp',
    'easeInOutCubic',
    'escapeHtml',
    'validateWaitlistEmail',
    'computeTopSinkFrame',
    'computeSectionTwoStageState',
    'computeMilestoneCardTransform',
    'mountBridgeHeader',
    'defineBridgeHeaderElement',
    'mountBridgeHero',
    'defineBridgeHeroElement',
    'mountBridgeCompute',
    'defineBridgeComputeElement',
    'mountBridgeChannels',
    'defineBridgeChannelsElement',
    'mountBridgeExecution',
    'defineBridgeExecutionElement',
    'mountBridgeMilestones',
    'defineBridgeMilestonesElement',
    'mountBridgeFooter',
    'defineBridgeFooterElement',
    'defineAllBridgeElements',
  ];

  for (const key of expectedExports) {
    assert.equal(typeof BridgeKit[key], 'function', `expected BridgeKit.${key} to be a function`);
  }
});

test('safeHref blocks active-content URLs while allowing safe relative, fragment, http(s), and mailto links', () => {
  assert.equal(BridgeKit.safeHref('javascript:alert(1)'), '#');
  assert.equal(BridgeKit.safeHref('data:text/html,<script>alert(1)</script>'), '#');
  assert.equal(BridgeKit.safeHref('vbscript:msgbox(1)'), '#');
  assert.equal(BridgeKit.safeHref('#waitlist'), '#waitlist');
  assert.equal(BridgeKit.safeHref('../bridge-hero/index.html'), '../bridge-hero/index.html');
  assert.equal(BridgeKit.safeHref('https://bridge.surf/blog'), 'https://bridge.surf/blog');
  assert.equal(BridgeKit.safeHref('mailto:hello@bridge.surf'), 'mailto:hello@bridge.surf');
});

test('nextUid generates unique incrementing DOM IDs per component instance', () => {
  const a = BridgeKit.nextUid('test');
  const b = BridgeKit.nextUid('test');
  assert.notEqual(a, b);
  assert.match(a, /^test-\d+$/);
});

test('validateWaitlistEmail rejects empty/malformed emails and normalizes valid ones', () => {
  assert.deepEqual(BridgeKit.validateWaitlistEmail('   '), { valid: false, email: '', reason: 'empty' });
  assert.deepEqual(BridgeKit.validateWaitlistEmail('not-an-email'), { valid: false, email: 'not-an-email', reason: 'invalid' });
  assert.deepEqual(BridgeKit.validateWaitlistEmail('hello@domain'), { valid: false, email: 'hello@domain', reason: 'invalid' });
  assert.deepEqual(BridgeKit.validateWaitlistEmail('  alex@bridge.surf  '), {
    valid: true,
    email: 'alex@bridge.surf',
    reason: null,
  });
});

test('computeTopSinkFrame returns neutral frame outside zone or under reduced motion, and warps smoothly near top', () => {
  const neutral = BridgeKit.computeTopSinkFrame({ top: 400, height: 120 });
  assert.equal(neutral.progress, 0);
  assert.equal(neutral.opacity, 1);
  assert.equal(neutral.transform, 'none');
  assert.equal(neutral.filter, 'none');

  const reduced = BridgeKit.computeTopSinkFrame({ top: 10, height: 100 }, { reducedMotion: true });
  assert.equal(reduced.progress, 0);
  assert.equal(reduced.transform, 'none');

  const warped = BridgeKit.computeTopSinkFrame({ top: -10, height: 100 }, { filterCeiling: 8, zoneTopPx: 50 });
  assert.ok(warped.progress > 0.5 && warped.progress <= 1, `expected progress > 0.5, got ${warped.progress}`);
  assert.ok(warped.opacity < 1, 'opacity should decrease while sinking');
  assert.match(warped.transform, /perspective\(960px\) rotateX\(/);
  assert.match(warped.filter, /^url\(#bridge-top-sink-filter-[1-8]\)$/);
});

test('computeSectionTwoStageState transitions browser -> phone -> desktop smoothly across [0, 1]', () => {
  const sBrowser = BridgeKit.computeSectionTwoStageState(0.1);
  assert.equal(sBrowser.activeKey, 'browser');
  assert.equal(sBrowser.weights.browser, 1);
  assert.equal(sBrowser.notchReady, false);

  const sPhone = BridgeKit.computeSectionTwoStageState(0.5);
  assert.equal(sPhone.activeKey, 'phone');
  assert.equal(sPhone.weights.phone, 1);

  const sDesktop = BridgeKit.computeSectionTwoStageState(0.95);
  assert.equal(sDesktop.activeKey, 'desktop');
  assert.equal(sDesktop.weights.desktop, 1);
  assert.equal(sDesktop.notchReady, true);
  assert.ok(sDesktop.wallpaperScale < sBrowser.wallpaperScale);
});

test('computeMilestoneCardTransform snaps active card cleanly and tilts enter/exit cards', () => {
  const motion = {
    perspective: 950,
    enter: { rotateX: 18, rotateY: -12, rotateZ: -7 },
    active: { rotateX: 0, rotateY: 0, rotateZ: -1 },
    exit: { rotateX: -16, rotateY: 10, rotateZ: 8 },
  };

  const active = BridgeKit.computeMilestoneCardTransform(0.004, motion);
  assert.equal(active.rotation.rotateX, 0);
  assert.equal(active.rotation.rotateZ, -1);

  const entering = BridgeKit.computeMilestoneCardTransform(0.8, motion);
  assert.equal(entering.phase, 'enter');
  assert.ok(entering.rotation.rotateX > 10);
  assert.ok(entering.affine.scaleX <= 1 && entering.affine.scaleX >= 0.84);

  const exiting = BridgeKit.computeMilestoneCardTransform(-0.8, motion);
  assert.equal(exiting.phase, 'exit');
  assert.ok(exiting.rotation.rotateX < -10);
});

test('all Bridge CSS files have balanced braces, reduced-motion support, and no root-relative URLs', async () => {
  const cssFiles = [
    new URL('../demos/bridge-kit/tokens.css', import.meta.url),
    ...BRIDGE_COMPONENTS.map((slug) => new URL(`../demos/${slug}/component.css`, import.meta.url)),
  ];

  for (const fileUrl of cssFiles) {
    const css = await readFile(fileUrl, 'utf8');
    const opens = (css.match(/\{/g) || []).length;
    const closes = (css.match(/\}/g) || []).length;
    assert.equal(opens, closes, `unbalanced braces in ${fileURLToPath(fileUrl)}`);
    assert.match(css, /prefers-reduced-motion:\s*reduce/, `missing reduced-motion rule in ${fileURLToPath(fileUrl)}`);
    assert.doesNotMatch(css, /url\(\s*['"]?\//, `root-relative URL found in ${fileURLToPath(fileUrl)}`);
  }
});

test('all 7 Bridge component demo pages exist, use relative assets, and are registered in projects.json', async () => {
  const projects = JSON.parse(await readFile(new URL('../data/projects.json', import.meta.url), 'utf8'));
  const byId = new Map(projects.map((p) => [p.id, p]));

  for (const slug of BRIDGE_COMPONENTS) {
    const entry = byId.get(slug);
    assert.ok(entry, `missing ${slug} in data/projects.json`);
    assert.equal(entry.url, `demos/${slug}/index.html`);

    const htmlUrl = new URL(`../demos/${slug}/index.html`, import.meta.url);
    const html = await readFile(htmlUrl, 'utf8');
    assert.match(html, /<html\b[^>]*lang="zh-CN"/i);
    assert.match(html, /<title>[^<]+<\/title>/i);

    for (const match of html.matchAll(/\b(?:href|src)\s*=\s*["']([^"']+)["']/gi)) {
      const target = match[1];
      if (/^(?:[a-z]+:|#|\/\/)/i.test(target)) continue;
      assert.ok(!target.startsWith('/'), `${slug}: ${target} must be relative`);
      const resolved = new URL(target, htmlUrl);
      resolved.search = '';
      resolved.hash = '';
      await access(fileURLToPath(resolved));
    }
  }
});

test('bridge-kit combined assembly page exists and resolves all local assets', async () => {
  const htmlUrl = new URL('../demos/bridge-kit/index.html', import.meta.url);
  const html = await readFile(htmlUrl, 'utf8');
  assert.match(html, /<html\b[^>]*lang="zh-CN"/i);
  for (const match of html.matchAll(/\b(?:href|src)\s*=\s*["']([^"']+)["']/gi)) {
    const target = match[1];
    if (/^(?:[a-z]+:|#|\/\/)/i.test(target)) continue;
    assert.ok(!target.startsWith('/'), `bridge-kit/index.html: ${target} must be relative`);
    const resolved = new URL(target, htmlUrl);
    resolved.search = '';
    resolved.hash = '';
    await access(fileURLToPath(resolved));
  }
});
